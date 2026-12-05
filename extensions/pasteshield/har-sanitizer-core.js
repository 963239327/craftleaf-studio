(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.PasteShieldHarSanitizer = factory();
  }
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  var DEFAULT_SENSITIVE_HEADERS = {
    'authorization': true,
    'proxy-authorization': true,
    'cookie': true,
    'set-cookie': true,
    'x-api-key': true,
    'api-key': true,
    'apikey': true,
    'x-auth-token': true,
    'x-access-token': true,
    'x-refresh-token': true,
    'x-csrf-token': true,
    'x-xsrf-token': true,
    'x-session-token': true,
    'x-session-id': true,
    'x-amz-security-token': true,
    'x-goog-api-key': true,
    'ocp-apim-subscription-key': true,
    'x-stripe-client-secret': true,
    'x-webhook-secret': true
  };

  var DEFAULT_SENSITIVE_KEYS = {
    'access_token': true,
    'accesstoken': true,
    'refresh_token': true,
    'refreshtoken': true,
    'id_token': true,
    'idtoken': true,
    'token': true,
    'api_key': true,
    'apikey': true,
    'key': true,
    'sig': true,
    'signature': true,
    'secret': true,
    'client_secret': true,
    'clientsecret': true,
    'password': true,
    'passwd': true,
    'pwd': true,
    'auth': true,
    'authorization': true,
    'session': true,
    'session_id': true,
    'sessionid': true,
    'jwt': true,
    'csrf': true,
    'csrf_token': true,
    'xsrf_token': true,
    'private_key': true,
    'x-amz-signature': true,
    'x-amz-credential': true,
    'x-amz-security-token': true,
    'code': true
  };

  var STATIC_MIME_PREFIXES = [
    'image/', 'font/', 'audio/', 'video/', 'text/css'
  ];
  var STATIC_MIME_EXACT = {
    'application/javascript': true,
    'text/javascript': true,
    'application/x-javascript': true,
    'application/font-woff': true,
    'application/font-woff2': true,
    'application/vnd.ms-fontobject': true,
    'application/x-font-ttf': true
  };
  var STATIC_EXT_RE = /\.(?:png|jpe?g|gif|webp|ico|svg|woff2?|ttf|eot|otf|css|js|mjs|map|mp4|webm|mp3|wav)(?:$|\?)/i;

  var INLINE_SECRET_REGEXES = [
    { name: 'jwt', re: /\beyJ[A-Za-z0-9_-]{8,}\.[A-Za-z0-9_-]{8,}\.[A-Za-z0-9_-]{6,}\b/g },
    { name: 'stripe_key', re: /\b(?:sk|rk|pk)_(?:live|test)_[A-Za-z0-9_]{12,}\b/g },
    { name: 'aws_key', re: /\b(?:AKIA|ASIA)[0-9A-Z]{16}\b/g },
    { name: 'github_tok', re: /\b(?:ghp|gho|ghu|ghs|ghr)_[A-Za-z0-9]{20,}\b/g },
    { name: 'bearer_inline', re: /\bBearer\s+([A-Za-z0-9._~+/=-]{12,})\b/g }
  ];

  function toLookupSet(listOrCsv, baseMap) {
    var out = {};
    var k;
    if (baseMap) {
      for (k in baseMap) {
        if (Object.prototype.hasOwnProperty.call(baseMap, k)) out[k] = true;
      }
    }
    var items = Array.isArray(listOrCsv)
      ? listOrCsv
      : String(listOrCsv || '').split(/[,\n;]+/);
    for (var i = 0; i < items.length; i++) {
      var s = String(items[i] || '').trim().toLowerCase();
      if (s) out[s] = true;
    }
    return out;
  }

  function pad2(n) { return n < 10 ? ('0' + n) : String(n); }

  function isStaticEntry(entry, keepErrors) {
    var status = (entry && entry.response && typeof entry.response.status === 'number') ? entry.response.status : 0;
    if (keepErrors !== false && status >= 400) return false;
    var mime = String((entry && entry.response && entry.response.content && entry.response.content.mimeType) || '').toLowerCase().split(';')[0].trim();
    if (mime) {
      if (STATIC_MIME_EXACT[mime]) return true;
      for (var i = 0; i < STATIC_MIME_PREFIXES.length; i++) {
        if (mime.indexOf(STATIC_MIME_PREFIXES[i]) === 0) return true;
      }
    }
    var url = String((entry && entry.request && entry.request.url) || '');
    if (STATIC_EXT_RE.test(url)) return true;
    return false;
  }

  function scrubUrlQuery(urlStr, sensitiveKeys, tokenFn, recordFn) {
    var qIdx = urlStr.indexOf('?');
    if (qIdx < 0) return urlStr;
    var hashIdx = urlStr.indexOf('#', qIdx);
    var base = urlStr.slice(0, qIdx);
    var query = hashIdx >= 0 ? urlStr.slice(qIdx + 1, hashIdx) : urlStr.slice(qIdx + 1);
    var hash = hashIdx >= 0 ? urlStr.slice(hashIdx) : '';
    if (!query) return urlStr;

    var parts = query.split('&');
    var rebuilt = [];
    for (var i = 0; i < parts.length; i++) {
      var seg = parts[i];
      var eq = seg.indexOf('=');
      if (eq < 0) {
        rebuilt.push(seg);
        continue;
      }
      var rawKey = seg.slice(0, eq);
      var rawVal = seg.slice(eq + 1);
      var decKey = rawKey;
      var decVal = rawVal;
      try { decKey = decodeURIComponent(rawKey.replace(/\+/g, ' ')); } catch (_e) {}
      try { decVal = decodeURIComponent(rawVal.replace(/\+/g, ' ')); } catch (_e2) {}
      if (sensitiveKeys[decKey.toLowerCase()] && decVal) {
        var tok = tokenFn(decVal);
        recordFn('query', decKey, tok);
        rebuilt.push(rawKey + '=' + tok);
      } else {
        rebuilt.push(seg);
      }
    }
    return base + '?' + rebuilt.join('&') + hash;
  }

  function scrubInlineText(text, tokenFn, recordFn, loc) {
    var out = String(text == null ? '' : text);
    for (var i = 0; i < INLINE_SECRET_REGEXES.length; i++) {
      var spec = INLINE_SECRET_REGEXES[i];
      spec.re.lastIndex = 0;
      out = out.replace(spec.re, function (full, grp1) {
        if (spec.name === 'bearer_inline' && grp1) {
          if (grp1.indexOf('HAR_TOK_') === 0) return full;
          var t1 = tokenFn(grp1);
          recordFn(loc, 'inline_bearer', t1);
          return 'Bearer ' + t1;
        }
        if (full.indexOf('HAR_TOK_') === 0) return full;
        var t2 = tokenFn(full);
        recordFn(loc, 'inline_' + spec.name, t2);
        return t2;
      });
    }
    return out;
  }

  function scrubJsonNode(node, path, sensitiveKeys, tokenFn, recordFn, loc) {
    if (node === null || node === undefined) return node;
    if (Array.isArray(node)) {
      return node.map(function (item, idx) {
        return scrubJsonNode(item, path + '[' + idx + ']', sensitiveKeys, tokenFn, recordFn, loc);
      });
    }
    if (typeof node === 'object') {
      var copy = {};
      var keys = Object.keys(node);
      for (var i = 0; i < keys.length; i++) {
        var k = keys[i];
        var v = node[k];
        var subPath = path ? (path + '.' + k) : k;
        if (sensitiveKeys[k.toLowerCase()] && typeof v === 'string' && v.trim() !== '') {
          var tok = tokenFn(v);
          recordFn(loc, subPath, tok);
          copy[k] = tok;
        } else {
          copy[k] = scrubJsonNode(v, subPath, sensitiveKeys, tokenFn, recordFn, loc);
        }
      }
      return copy;
    }
    if (typeof node === 'string') {
      return scrubInlineText(node, tokenFn, recordFn, loc);
    }
    return node;
  }

  function scrubBodyText(text, mimeType, sensitiveKeys, tokenFn, recordFn, loc, maxBodyBytes) {
    if (text == null || text === '') return text;
    var s = String(text);
    var mime = String(mimeType || '').toLowerCase();
    var trimmed = s.trim();
    if (mime.indexOf('json') >= 0 || trimmed.charAt(0) === '{' || trimmed.charAt(0) === '[') {
      try {
        var parsed = JSON.parse(s);
        var scrubbed = scrubJsonNode(parsed, '', sensitiveKeys, tokenFn, recordFn, loc);
        var serialized = JSON.stringify(scrubbed);
        if (maxBodyBytes > 0 && serialized.length > maxBodyBytes) {
          return serialized.slice(0, maxBodyBytes) + ' /* [TRUNCATED_BY_PASTESHIELD: original ' + serialized.length + ' chars] */';
        }
        return serialized;
      } catch (_e) {
        // Fallback to inline regex scrubbing
      }
    }
    if (mime.indexOf('x-www-form-urlencoded') >= 0) {
      var pairs = s.split('&');
      var outPairs = pairs.map(function (seg) {
        var eq = seg.indexOf('=');
        if (eq < 0) return seg;
        var rk = seg.slice(0, eq);
        var rv = seg.slice(eq + 1);
        var dk = rk;
        var dv = rv;
        try { dk = decodeURIComponent(rk.replace(/\+/g, ' ')); } catch (_e1) {}
        try { dv = decodeURIComponent(rv.replace(/\+/g, ' ')); } catch (_e2) {}
        if (sensitiveKeys[dk.toLowerCase()] && dv) {
          var tok = tokenFn(dv);
          recordFn(loc, dk, tok);
          return rk + '=' + tok;
        }
        return seg;
      });
      s = outPairs.join('&');
    } else {
      s = scrubInlineText(s, tokenFn, recordFn, loc);
    }
    if (maxBodyBytes > 0 && s.length > maxBodyBytes) {
      return s.slice(0, maxBodyBytes) + ' [TRUNCATED_BY_PASTESHIELD: original ' + s.length + ' chars]';
    }
    return s;
  }

  function sanitizeAndSlimHar(harInput, options) {
    var opts = options || {};
    var stripStatic = opts.stripStaticAssets !== false;
    var keepErrors = opts.keepErrors !== false;
    var maxBodyBytes = typeof opts.maxBodyBytes === 'number' ? opts.maxBodyBytes : 32768;

    var rawStr = typeof harInput === 'string' ? harInput : JSON.stringify(harInput);
    var parsed;
    try {
      parsed = typeof harInput === 'string' ? JSON.parse(harInput) : JSON.parse(JSON.stringify(harInput));
    } catch (e) {
      return { ok: false, error: 'Invalid HAR JSON: ' + String(e && e.message ? e.message : e) };
    }
    if (!parsed || !parsed.log || !Array.isArray(parsed.log.entries)) {
      return { ok: false, error: 'Missing required HAR 1.2 structure: expected { "log": { "entries": [...] } }.' };
    }

    var denyHeaders = toLookupSet(opts.customDenyHeaders, DEFAULT_SENSITIVE_HEADERS);
    var allowHeaders = toLookupSet(opts.allowHeaders, null);
    var denyKeys = toLookupSet(opts.customDenyParams, DEFAULT_SENSITIVE_KEYS);

    var valToToken = {};
    var tokenToVal = {};
    var tokenSeq = 0;

    function getToken(secretVal) {
      var s = String(secretVal);
      if (Object.prototype.hasOwnProperty.call(valToToken, s)) {
        return valToToken[s];
      }
      tokenSeq += 1;
      var tok = 'HAR_TOK_' + pad2(tokenSeq);
      valToToken[s] = tok;
      tokenToVal[tok] = s;
      return tok;
    }

    var manifest = [];
    var origEntries = parsed.log.entries;
    var keptEntries = [];
    var prunedStaticCount = 0;
    var digestItems = [];

    for (var i = 0; i < origEntries.length; i++) {
      var entry = origEntries[i];
      if (stripStatic && isStaticEntry(entry, keepErrors)) {
        prunedStaticCount += 1;
        continue;
      }

      var eUrl = String((entry.request && entry.request.url) || '');
      var entryIdx = i;
      var recordRedaction = function (location, field, token) {
        manifest.push({
          entryIndex: entryIdx,
          method: String((entry.request && entry.request.method) || 'GET'),
          location: location,
          field: field,
          token: token
        });
      };

      // 1. Scrub request URL query string
      if (entry.request && typeof entry.request.url === 'string') {
        entry.request.url = scrubUrlQuery(entry.request.url, denyKeys, getToken, recordRedaction);
      }

      // 2. Scrub request.queryString[]
      if (entry.request && Array.isArray(entry.request.queryString)) {
        for (var q = 0; q < entry.request.queryString.length; q++) {
          var qp = entry.request.queryString[q];
          if (qp && qp.name && denyKeys[String(qp.name).toLowerCase()] && qp.value) {
            var qTok = getToken(qp.value);
            qp.value = qTok;
            recordRedaction('queryString', qp.name, qTok);
          }
        }
      }

      // 3. Scrub request & response headers
      var headerLists = [
        { list: entry.request && entry.request.headers, loc: 'request.headers' },
        { list: entry.response && entry.response.headers, loc: 'response.headers' }
      ];
      for (var hl = 0; hl < headerLists.length; hl++) {
        var arr = headerLists[hl].list;
        var hLoc = headerLists[hl].loc;
        if (!Array.isArray(arr)) continue;
        for (var h = 0; h < arr.length; h++) {
          var hdr = arr[h];
          if (!hdr || !hdr.name) continue;
          var hLow = String(hdr.name).toLowerCase();
          if (allowHeaders[hLow]) continue;
          if (denyHeaders[hLow] && hdr.value) {
            var vStr = String(hdr.value);
            var schemeMatch = /^(Bearer|Basic|Token)\s+(.+)$/i.exec(vStr);
            if (schemeMatch) {
              var sTok = getToken(schemeMatch[2]);
              hdr.value = schemeMatch[1] + ' ' + sTok;
              recordRedaction(hLoc, hdr.name, sTok);
            } else {
              var hTok = getToken(vStr);
              hdr.value = hTok;
              recordRedaction(hLoc, hdr.name, hTok);
            }
          }
        }
      }

      // 4. Scrub request & response cookies[]
      var cookieLists = [
        { list: entry.request && entry.request.cookies, loc: 'request.cookies' },
        { list: entry.response && entry.response.cookies, loc: 'response.cookies' }
      ];
      for (var cl = 0; cl < cookieLists.length; cl++) {
        var cArr = cookieLists[cl].list;
        var cLoc = cookieLists[cl].loc;
        if (!Array.isArray(cArr)) continue;
        for (var c = 0; c < cArr.length; c++) {
          var ck = cArr[c];
          if (ck && ck.value) {
            var cTok = getToken(ck.value);
            ck.value = cTok;
            recordRedaction(cLoc, ck.name || 'cookie', cTok);
          }
        }
      }

      // 5. Scrub request.postData
      if (entry.request && entry.request.postData) {
        var pd = entry.request.postData;
        if (typeof pd.text === 'string' && pd.text) {
          pd.text = scrubBodyText(pd.text, pd.mimeType, denyKeys, getToken, recordRedaction, 'request.postData', maxBodyBytes);
        }
        if (Array.isArray(pd.params)) {
          for (var p = 0; p < pd.params.length; p++) {
            var prm = pd.params[p];
            if (prm && prm.name && denyKeys[String(prm.name).toLowerCase()] && prm.value) {
              var pTok = getToken(prm.value);
              prm.value = pTok;
              recordRedaction('request.postData.params', prm.name, pTok);
            }
          }
        }
      }

      // 6. Scrub & slim response.content
      if (entry.response && entry.response.content) {
        var rc = entry.response.content;
        if (rc.encoding === 'base64' && rc.text) {
          var origLen = rc.text.length;
          rc.text = '[PRUNED_BASE64_PAYLOAD: ' + origLen + ' chars]';
          delete rc.encoding;
        } else if (typeof rc.text === 'string' && rc.text) {
          rc.text = scrubBodyText(rc.text, rc.mimeType, denyKeys, getToken, recordRedaction, 'response.content', maxBodyBytes);
        }
      }

      keptEntries.push(entry);

      // Build compact LLM digest row
      digestItems.push({
        index: entryIdx,
        method: String((entry.request && entry.request.method) || 'GET'),
        url: String((entry.request && entry.request.url) || eUrl),
        status: (entry.response && entry.response.status) || 0,
        statusText: String((entry.response && entry.response.statusText) || ''),
        timeMs: Math.round(entry.time || 0),
        mimeType: String((entry.response && entry.response.content && entry.response.content.mimeType) || ''),
        requestBody: (entry.request && entry.request.postData && entry.request.postData.text)
          ? String(entry.request.postData.text).slice(0, 600)
          : '',
        responseBody: (entry.response && entry.response.content && entry.response.content.text)
          ? String(entry.response.content.text).slice(0, 800)
          : ''
      });
    }

    parsed.log.entries = keptEntries;
    var sanitizedHarText = JSON.stringify(parsed, null, 2);

    var mdLines = [
      '# Sanitized API Trace Digest (PasteShield HAR Slimmer)',
      '',
      '- **Kept API Entries:** ' + keptEntries.length + ' / ' + origEntries.length + ' (' + prunedStaticCount + ' static asset entries pruned)',
      '- **Redactions Applied:** ' + manifest.length + ' (' + tokenSeq + ' unique consistent tokens)',
      '- **Security Note:** Automated HAR scrubbing is a workflow hygiene aid — rotate any exposed credentials separately.',
      ''
    ];
    for (var d = 0; d < digestItems.length; d++) {
      var it = digestItems[d];
      mdLines.push('## ' + (d + 1) + '. `' + it.method + ' ' + it.url + '` → **' + it.status + ' ' + it.statusText + '** (' + it.timeMs + ' ms)');
      if (it.requestBody) {
        mdLines.push('**Request Body:**');
        mdLines.push('```json');
        mdLines.push(it.requestBody);
        mdLines.push('```');
      }
      if (it.responseBody) {
        mdLines.push('**Response Body:**');
        mdLines.push('```json');
        mdLines.push(it.responseBody);
        mdLines.push('```');
      }
      mdLines.push('');
    }
    var llmDigestMarkdown = mdLines.join('\n');

    var origBytes = rawStr.length;
    var harBytes = sanitizedHarText.length;
    var reductionPct = origBytes > 0 ? Math.max(0, ((1 - (harBytes / origBytes)) * 100)).toFixed(1) : '0.0';

    return {
      ok: true,
      sanitizedHar: parsed,
      sanitizedHarText: sanitizedHarText,
      llmDigestMarkdown: llmDigestMarkdown,
      llmDigestJson: JSON.stringify(digestItems, null, 2),
      manifest: manifest,
      keyKeepApart: {
        warning: 'LOCAL ONLY — NEVER UPLOAD THIS FILE TO AI OR VENDOR SUPPORT.',
        tokenCount: tokenSeq,
        tokens: tokenToVal
      },
      stats: {
        originalBytes: origBytes,
        sanitizedHarBytes: harBytes,
        digestBytes: llmDigestMarkdown.length,
        harReductionPct: reductionPct,
        originalEntries: origEntries.length,
        keptEntries: keptEntries.length,
        prunedStaticEntries: prunedStaticCount,
        totalRedactions: manifest.length,
        uniqueTokens: tokenSeq
      }
    };
  }

  // Simulates Chrome DevTools' built-in "Export HAR (sanitized)" which only strips
  // Cookie, Set-Cookie, and Authorization headers — exposing custom headers, query tokens,
  // JSON bodies, and keeping all base64 static assets.
  function simulateChromeDefaultSanitizedHar(harInput) {
    var clone = typeof harInput === 'string' ? JSON.parse(harInput) : JSON.parse(JSON.stringify(harInput));
    var entries = (clone && clone.log && clone.log.entries) || [];
    for (var i = 0; i < entries.length; i++) {
      var e = entries[i];
      if (e.request && Array.isArray(e.request.headers)) {
        e.request.headers = e.request.headers.filter(function (h) {
          var n = String(h.name || '').toLowerCase();
          return n !== 'cookie' && n !== 'authorization';
        });
      }
      if (e.response && Array.isArray(e.response.headers)) {
        e.response.headers = e.response.headers.filter(function (h) {
          return String(h.name || '').toLowerCase() !== 'set-cookie';
        });
      }
      if (e.request) e.request.cookies = [];
      if (e.response) e.response.cookies = [];
    }
    var txt = JSON.stringify(clone);
    var leaked = [];
    if (txt.indexOf('sk_live_demo_') >= 0) leaked.push('X-API-Key header (sk_live_demo_...)');
    if (txt.indexOf('access_token=eyJ') >= 0) leaked.push('URL query ?access_token=eyJ...');
    if (txt.indexOf('rt_live_demo_') >= 0) leaked.push('JSON body refresh_token (rt_live_demo_...)');
    return {
      bytes: txt.length,
      entries: entries.length,
      leakedFindings: leaked
    };
  }

  function buildSampleAuthHar8Entries() {
    var fakeBase64Img = new Array(8000).join('A');
    var fakeBase64Font = new Array(7000).join('B');
    var fakeJsBundle = '/* vendor.bundle.js */ ' + new Array(6000).join('x');
    var fakeCssBundle = '/* app.bundle.css */ ' + new Array(3000).join('y');
    var fakeSvg = '<svg>' + new Array(1500).join('z') + '</svg>';
    var sampleJwt = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJ1c3JfNDQyMSIsInJvbGUiOiJhZG1pbiJ9.demoSig99887766';
    var sampleRefresh = 'rt_live_demo_778899aabbccdd';
    var sampleApiKey = 'sk_live_demo_9f8a7b6c5d4e3f2a1b';

    return {
      log: {
        version: '1.2',
        creator: { name: 'Fictional DevTools Sample', version: '1.0' },
        entries: [
          {
            startedDateTime: '2026-12-05T10:00:00.000Z',
            time: 142,
            request: {
              method: 'POST',
              url: 'https://api.example.com/v1/auth/login',
              headers: [
                { name: 'Content-Type', value: 'application/json' },
                { name: 'X-API-Key', value: sampleApiKey },
                { name: 'X-CSRF-Token', value: 'csrf_demo_44556677' }
              ],
              queryString: [],
              cookies: [{ name: 'sid', value: 'sess_demo_991122' }],
              postData: {
                mimeType: 'application/json',
                text: JSON.stringify({ email: 'dev@example.com', password: 'SuperSecretPassword!2026' })
              }
            },
            response: {
              status: 200,
              statusText: 'OK',
              headers: [
                { name: 'Content-Type', value: 'application/json' },
                { name: 'Set-Cookie', value: 'sid=sess_demo_991122; HttpOnly; Secure' }
              ],
              cookies: [{ name: 'sid', value: 'sess_demo_991122' }],
              content: {
                mimeType: 'application/json',
                text: JSON.stringify({ ok: true, access_token: sampleJwt, refresh_token: sampleRefresh, expires_in: 3600 })
              }
            }
          },
          {
            startedDateTime: '2026-12-05T10:00:01.000Z',
            time: 88,
            request: {
              method: 'GET',
              url: 'https://api.example.com/v1/orders?limit=20&access_token=' + sampleJwt,
              headers: [
                { name: 'Authorization', value: 'Bearer ' + sampleJwt },
                { name: 'X-API-Key', value: sampleApiKey },
                { name: 'Cookie', value: 'sid=sess_demo_991122' }
              ],
              queryString: [
                { name: 'limit', value: '20' },
                { name: 'access_token', value: sampleJwt }
              ],
              cookies: [{ name: 'sid', value: 'sess_demo_991122' }]
            },
            response: {
              status: 200,
              statusText: 'OK',
              headers: [{ name: 'Content-Type', value: 'application/json' }],
              cookies: [],
              content: {
                mimeType: 'application/json',
                text: JSON.stringify({ count: 2, orders: [{ id: 'ORD-101', total: 49.00 }, { id: 'ORD-102', total: 19.00 }] })
              }
            }
          },
          {
            startedDateTime: '2026-12-05T10:00:02.000Z',
            time: 64,
            request: {
              method: 'POST',
              url: 'https://api.example.com/v1/auth/refresh',
              headers: [
                { name: 'Content-Type', value: 'application/json' },
                { name: 'X-API-Key', value: sampleApiKey }
              ],
              queryString: [],
              cookies: [],
              postData: {
                mimeType: 'application/json',
                text: JSON.stringify({ refresh_token: sampleRefresh })
              }
            },
            response: {
              status: 401,
              statusText: 'Unauthorized',
              headers: [
                { name: 'Content-Type', value: 'application/json' },
                { name: 'Access-Control-Allow-Origin', value: 'https://app.example.com' }
              ],
              cookies: [],
              content: {
                mimeType: 'application/json',
                text: JSON.stringify({ error: 'token_rotation_mismatch', hint: 'CORS preflight dropped cookie' })
              }
            }
          },
          {
            startedDateTime: '2026-12-05T10:00:02.100Z',
            time: 12,
            request: { method: 'GET', url: 'https://cdn.example.com/assets/hero-banner.png', headers: [], queryString: [], cookies: [] },
            response: { status: 200, statusText: 'OK', headers: [], cookies: [], content: { mimeType: 'image/png', encoding: 'base64', text: fakeBase64Img } }
          },
          {
            startedDateTime: '2026-12-05T10:00:02.200Z',
            time: 15,
            request: { method: 'GET', url: 'https://cdn.example.com/fonts/inter-var.woff2', headers: [], queryString: [], cookies: [] },
            response: { status: 200, statusText: 'OK', headers: [], cookies: [], content: { mimeType: 'font/woff2', encoding: 'base64', text: fakeBase64Font } }
          },
          {
            startedDateTime: '2026-12-05T10:00:02.300Z',
            time: 18,
            request: { method: 'GET', url: 'https://cdn.example.com/static/vendor.bundle.js', headers: [], queryString: [], cookies: [] },
            response: { status: 200, statusText: 'OK', headers: [], cookies: [], content: { mimeType: 'application/javascript', text: fakeJsBundle } }
          },
          {
            startedDateTime: '2026-12-05T10:00:02.400Z',
            time: 9,
            request: { method: 'GET', url: 'https://cdn.example.com/static/app.bundle.css', headers: [], queryString: [], cookies: [] },
            response: { status: 200, statusText: 'OK', headers: [], cookies: [], content: { mimeType: 'text/css', text: fakeCssBundle } }
          },
          {
            startedDateTime: '2026-12-05T10:00:02.500Z',
            time: 6,
            request: { method: 'GET', url: 'https://cdn.example.com/icons/logo.svg', headers: [], queryString: [], cookies: [] },
            response: { status: 200, statusText: 'OK', headers: [], cookies: [], content: { mimeType: 'image/svg+xml', text: fakeSvg } }
          }
        ]
      }
    };
  }

  return {
    sanitizeAndSlimHar: sanitizeAndSlimHar,
    simulateChromeDefaultSanitizedHar: simulateChromeDefaultSanitizedHar,
    buildSampleAuthHar8Entries: buildSampleAuthHar8Entries
  };
});
