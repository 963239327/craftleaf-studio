(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.PasteShieldMultiCsv = factory();
  }
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  function parseCsv(text) {
    var src = String(text == null ? '' : text);
    if (src.charCodeAt(0) === 0xFEFF) src = src.slice(1);
    var rows = [];
    var row = [];
    var cell = '';
    var inQuotes = false;
    var i = 0;
    var len = src.length;
    while (i < len) {
      var ch = src[i];
      if (inQuotes) {
        if (ch === '"') {
          if (i + 1 < len && src[i + 1] === '"') {
            cell += '"';
            i += 2;
            continue;
          }
          inQuotes = false;
          i += 1;
          continue;
        }
        cell += ch;
        i += 1;
        continue;
      }
      if (ch === '"') {
        inQuotes = true;
        i += 1;
        continue;
      }
      if (ch === ',') {
        row.push(cell);
        cell = '';
        i += 1;
        continue;
      }
      if (ch === '\r' || ch === '\n') {
        row.push(cell);
        cell = '';
        rows.push(row);
        row = [];
        if (ch === '\r' && i + 1 < len && src[i + 1] === '\n') i += 2;
        else i += 1;
        continue;
      }
      cell += ch;
      i += 1;
    }
    if (cell.length > 0 || row.length > 0) {
      row.push(cell);
      rows.push(row);
    }
    // Remove trailing completely empty line
    while (rows.length > 0 && rows[rows.length - 1].length === 1 && rows[rows.length - 1][0] === '') {
      rows.pop();
    }
    if (rows.length === 0) return { headers: [], rows: [] };
    var headers = rows[0].map(function (h) { return String(h).trim(); });
    var dataRows = [];
    for (var r = 1; r < rows.length; r++) {
      var cur = rows[r].slice();
      while (cur.length < headers.length) cur.push('');
      dataRows.push(cur);
    }
    return { headers: headers, rows: dataRows };
  }

  function escapeCsvCell(val, forceQuoteLeadingZero) {
    var s = String(val == null ? '' : val);
    var hasLeadingZeroNum = /^0\d+$/.test(s);
    var needsQuote = /[",\r\n]/.test(s) || (forceQuoteLeadingZero && hasLeadingZeroNum);
    if (!needsQuote) return s;
    return '"' + s.replace(/"/g, '""') + '"';
  }

  function serializeCsv(headers, rows, options) {
    var opts = options || {};
    var forceLZ = opts.quoteLeadingZeros !== false;
    var lines = [];
    lines.push(headers.map(function (h) { return escapeCsvCell(h, false); }).join(','));
    for (var i = 0; i < rows.length; i++) {
      var r = rows[i];
      var out = [];
      for (var c = 0; c < headers.length; c++) {
        out.push(escapeCsvCell(c < r.length ? r[c] : '', forceLZ));
      }
      lines.push(out.join(','));
    }
    return lines.join('\n') + '\n';
  }

  function isLeadingZeroCode(val) {
    return /^0\d{2,}$/.test(String(val == null ? '' : val).trim());
  }

  function simulateExcelCorruption(val) {
    var s = String(val == null ? '' : val).trim();
    if (/^0\d+$/.test(s)) return s.replace(/^0+/, '') || '0';
    return s;
  }

  // Deterministic 32-bit xorshift PRNG when seed is provided; uses crypto.getRandomValues or Math.random otherwise.
  function makeRng(seed) {
    if (typeof seed === 'number' && isFinite(seed)) {
      var state = (seed >>> 0) || 0x9e3779b9;
      return function () {
        state ^= (state << 13) >>> 0;
        state ^= (state >>> 17) >>> 0;
        state ^= (state << 5) >>> 0;
        return (state >>> 0);
      };
    }
    return function () {
      if (typeof crypto !== 'undefined' && crypto && typeof crypto.getRandomValues === 'function') {
        var buf = new Uint32Array(1);
        crypto.getRandomValues(buf);
        return buf[0] >>> 0;
      }
      return Math.floor(Math.random() * 0x100000000) >>> 0;
    };
  }

  function hex8(u32) {
    var h = (u32 >>> 0).toString(16);
    while (h.length < 8) h = '0' + h;
    return h;
  }

  function pad3(n) {
    var s = String(n);
    while (s.length < 3) s = '0' + s;
    return s;
  }

  function generalizePostcode(val) {
    var s = String(val == null ? '' : val).trim();
    if (!s) return '';
    if (s.length <= 3) return s[0] + '**';
    return s.slice(0, 3) + '**';
  }

  function generalizeDate(val, mode) {
    var s = String(val == null ? '' : val).trim();
    if (!s) return '';
    // Match YYYY-MM-DD or YYYY/MM/DD
    var iso = s.match(/^(\d{4})[-/](\d{1,2})(?:[-/]\d{1,2})?/);
    if (iso) {
      if (mode === 'generalize_date_ym') {
        var mm = iso[2].length === 1 ? '0' + iso[2] : iso[2];
        return iso[1] + '-' + mm;
      }
      return iso[1];
    }
    // Match MM/DD/YYYY or MM-DD-YYYY
    var us = s.match(/^(\d{1,2})[-/](\d{1,2})[-/](\d{4})/);
    if (us) {
      if (mode === 'generalize_date_ym') {
        var m2 = us[1].length === 1 ? '0' + us[1] : us[1];
        return us[3] + '-' + m2;
      }
      return us[3];
    }
    var yr = s.match(/\b(19\d{2}|20\d{2})\b/);
    return yr ? yr[1] : 'YEAR_MASKED';
  }

  function inferDefaultAction(headerName) {
    var h = String(headerName || '').toLowerCase().trim();
    if (/(^|_)(id|uuid|key|acct|account_id|customer_id|user_id|buyer_id|client_id|order_id|member_id)$/.test(h)) {
      return 'join_key';
    }
    if (/(email|e_mail|mail)/.test(h)) return 'pseudonymize_email';
    if (/(phone|mobile|tel|cell)/.test(h)) return 'pseudonymize_phone';
    if (/(name|full_name|customer_name|first_name|last_name|contact)/.test(h)) return 'pseudonymize_name';
    if (/(zip|postal|postcode)/.test(h)) return 'generalize_zip';
    if (/(dob|birth|birthdate)/.test(h)) return 'generalize_date_year';
    if (/(ssn|tax_id|sin|passport|secret|token|password)/.test(h)) return 'drop';
    return 'keep';
  }

  /**
   * Pseudonymize multiple tables while preserving cross-file join keys & leading zeros.
   *
   * tables: [{ name: 'customers.csv', headers: [...], rows: [[...], ...] }]
   * columnRules: {
   *   'customers.csv::customer_id': { action: 'join_key', group: 'customer_id' },
   *   'orders.csv::customer_id':    { action: 'join_key', group: 'customer_id' },
   * }
   * (Also supports fallback keyed by column header name directly.)
   */
  function pseudonymizeTables(tables, columnRules, options) {
    var opts = options || {};
    var rules = columnRules || {};
    var nextU32 = makeRng(opts.seed);
    var groupRealToToken = {}; // group -> { realValue: token }
    var groupCounters = {};    // group -> int
    var tokenToReal = {};      // token -> { real, group, action }
    var usedTokens = {};       // token -> true
    var joinKeySeenByTable = {}; // group -> { tableName -> Set(realVal) }

    var leadingZeroCellsPreserved = 0;
    var leadingZeroExamples = [];
    var droppedColumns = [];
    var generalizedCells = 0;
    var pseudonymizedCells = 0;

    function getRule(tableName, header) {
      var specificKey = tableName + '::' + header;
      var r = rules[specificKey] || rules[header];
      if (r) {
        return {
          action: r.action || inferDefaultAction(header),
          group: (r.group && String(r.group).trim()) || header.toLowerCase().trim(),
        };
      }
      return {
        action: inferDefaultAction(header),
        group: header.toLowerCase().trim(),
      };
    }

    function allocateToken(action, group, realVal) {
      if (!groupRealToToken[group]) groupRealToToken[group] = Object.create(null);
      if (groupRealToToken[group][realVal]) {
        return groupRealToToken[group][realVal];
      }
      var token = '';
      if (action === 'join_key') {
        var prefix = (opts.keyPrefix || 'P-');
        do {
          token = prefix + hex8(nextU32());
        } while (usedTokens[token]);
      } else if (action === 'pseudonymize_name') {
        groupCounters[group] = (groupCounters[group] || 0) + 1;
        token = 'NAME_' + pad3(groupCounters[group]);
      } else if (action === 'pseudonymize_email') {
        groupCounters[group] = (groupCounters[group] || 0) + 1;
        token = 'user_' + pad3(groupCounters[group]) + '@masked.invalid';
      } else if (action === 'pseudonymize_phone') {
        groupCounters[group] = (groupCounters[group] || 0) + 1;
        token = 'PHONE_' + pad3(groupCounters[group]);
      } else {
        groupCounters[group] = (groupCounters[group] || 0) + 1;
        var tag = group.toUpperCase().replace(/[^A-Z0-9]+/g, '_').slice(0, 12) || 'VAL';
        token = tag + '_' + pad3(groupCounters[group]);
      }
      usedTokens[token] = true;
      groupRealToToken[group][realVal] = token;
      tokenToReal[token] = { real: realVal, group: group, action: action };
      return token;
    }

    var maskedTables = [];

    for (var t = 0; t < tables.length; t++) {
      var tbl = tables[t];
      var tName = tbl.name || ('table_' + (t + 1) + '.csv');
      var keptIndices = [];
      var keptHeaders = [];
      var colMeta = [];

      for (var c = 0; c < tbl.headers.length; c++) {
        var h = tbl.headers[c];
        var rule = getRule(tName, h);
        colMeta.push(rule);
        if (rule.action === 'drop') {
          droppedColumns.push(tName + '::' + h);
        } else {
          keptIndices.push(c);
          keptHeaders.push(h);
        }
      }

      var outRows = [];
      for (var r = 0; r < tbl.rows.length; r++) {
        var srcRow = tbl.rows[r];
        var outRow = [];
        for (var ki = 0; ki < keptIndices.length; ki++) {
          var colIdx = keptIndices[ki];
          var ruleObj = colMeta[colIdx];
          var rawVal = colIdx < srcRow.length ? String(srcRow[colIdx] == null ? '' : srcRow[colIdx]) : '';
          var trimmed = rawVal.trim();

          if (isLeadingZeroCode(trimmed)) {
            leadingZeroCellsPreserved += 1;
            if (leadingZeroExamples.length < 6) {
              leadingZeroExamples.push({
                table: tName,
                column: tbl.headers[colIdx],
                original: trimmed,
                excelWouldCorruptTo: simulateExcelCorruption(trimmed),
              });
            }
          }

          if (trimmed === '') {
            outRow.push('');
            continue;
          }

          var act = ruleObj.action;
          if (act === 'keep') {
            outRow.push(rawVal);
          } else if (act === 'generalize_zip') {
            generalizedCells += 1;
            outRow.push(generalizePostcode(trimmed));
          } else if (act === 'generalize_date_year' || act === 'generalize_date_ym') {
            generalizedCells += 1;
            outRow.push(generalizeDate(trimmed, act));
          } else {
            // join_key or pseudonymize_*
            var tok = allocateToken(act, ruleObj.group, trimmed);
            pseudonymizedCells += 1;
            if (act === 'join_key') {
              if (!joinKeySeenByTable[ruleObj.group]) joinKeySeenByTable[ruleObj.group] = {};
              if (!joinKeySeenByTable[ruleObj.group][tName]) joinKeySeenByTable[ruleObj.group][tName] = {};
              joinKeySeenByTable[ruleObj.group][tName][trimmed] = tok;
            }
            outRow.push(tok);
          }
        }
        outRows.push(outRow);
      }

      var maskedName = tName.replace(/\.csv$/i, '') + '_masked.csv';
      maskedTables.push({
        name: tName,
        maskedName: maskedName,
        headers: keptHeaders,
        rows: outRows,
        csv: serializeCsv(keptHeaders, outRows, opts),
      });
    }

    // Build cross-table join integrity summary
    var joinGroups = [];
    var groupKeys = Object.keys(joinKeySeenByTable);
    for (var gi = 0; gi < groupKeys.length; gi++) {
      var grp = groupKeys[gi];
      var byTbl = joinKeySeenByTable[grp];
      var tblNames = Object.keys(byTbl);
      var allVals = Object.keys(groupRealToToken[grp] || {});
      var sharedAcrossTables = 0;
      for (var vi = 0; vi < allVals.length; vi++) {
        var v = allVals[vi];
        var hitCount = 0;
        for (var ti = 0; ti < tblNames.length; ti++) {
          if (byTbl[tblNames[ti]][v]) hitCount += 1;
        }
        if (hitCount >= 2) sharedAcrossTables += 1;
      }
      joinGroups.push({
        group: grp,
        tables: tblNames,
        uniqueKeys: allVals.length,
        sharedKeysAcrossTables: sharedAcrossTables,
      });
    }

    var keyMap = {
      schema: 'craftleaf.pasteshield.multicsv.v1',
      warning: 'KEEP LOCAL ONLY — NEVER UPLOAD THIS FILE TO CHATGPT, CLAUDE, OR ANY CLOUD AI.',
      createdAt: opts.createdAt || new Date().toISOString(),
      tokenToReal: tokenToReal,
      groupMaps: groupRealToToken,
      stats: {
        tablesProcessed: maskedTables.length,
        uniqueTokens: Object.keys(tokenToReal).length,
        pseudonymizedCells: pseudonymizedCells,
        generalizedCells: generalizedCells,
        droppedColumns: droppedColumns.length,
        leadingZeroCellsPreserved: leadingZeroCellsPreserved,
      },
    };

    return {
      maskedTables: maskedTables,
      keyMap: keyMap,
      joinIntegrity: {
        groups: joinGroups,
        leadingZeroCellsPreserved: leadingZeroCellsPreserved,
        leadingZeroExamples: leadingZeroExamples,
        droppedColumns: droppedColumns,
      },
    };
  }

  /**
   * Locally unmask AI-returned CSV or text output using key_keep_apart.json.
   * For CSV mode, replaces exact cell matches (and inline occurrences sorted longest-first)
   * while preserving leading zeros and RFC-4180 quoting.
   */
  function unmaskCsv(aiCsvText, keyMap) {
    if (!keyMap || !keyMap.tokenToReal) {
      throw new Error('Invalid key_keep_apart.json: missing tokenToReal map');
    }
    var map = keyMap.tokenToReal;
    var tokens = Object.keys(map).sort(function (a, b) { return b.length - a.length; });
    var parsed = parseCsv(aiCsvText);
    var restoredCells = 0;
    var restoredTokens = {};

    var outRows = parsed.rows.map(function (row) {
      return row.map(function (cell) {
        var trimmed = String(cell == null ? '' : cell).trim();
        if (map[trimmed]) {
          restoredCells += 1;
          restoredTokens[trimmed] = map[trimmed].real;
          return map[trimmed].real;
        }
        // Check embedded tokens inside prose cells (longest-first to avoid NAME_1 vs NAME_10 collision)
        var updated = String(cell == null ? '' : cell);
        var changed = false;
        for (var i = 0; i < tokens.length; i++) {
          var tok = tokens[i];
          if (updated.indexOf(tok) !== -1) {
            var esc = tok.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
            var re = new RegExp('(^|[^A-Za-z0-9_])' + esc + '(?=$|[^A-Za-z0-9_])', 'g');
            var next = updated.replace(re, function (_m, lead) {
              return lead + map[tok].real;
            });
            if (next !== updated) {
              updated = next;
              changed = true;
              restoredTokens[tok] = map[tok].real;
            }
          }
        }
        if (changed) restoredCells += 1;
        return updated;
      });
    });

    return {
      headers: parsed.headers,
      rows: outRows,
      csv: serializeCsv(parsed.headers, outRows, { quoteLeadingZeros: true }),
      restoredCells: restoredCells,
      uniqueTokensRestored: Object.keys(restoredTokens).length,
    };
  }

  function unmaskFreeText(aiText, keyMap) {
    if (!keyMap || !keyMap.tokenToReal) {
      throw new Error('Invalid key_keep_apart.json: missing tokenToReal map');
    }
    var map = keyMap.tokenToReal;
    var tokens = Object.keys(map).sort(function (a, b) { return b.length - a.length; });
    var out = String(aiText == null ? '' : aiText);
    var replacements = 0;
    for (var i = 0; i < tokens.length; i++) {
      var tok = tokens[i];
      if (out.indexOf(tok) !== -1) {
        var esc = tok.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        var re = new RegExp('(^|[^A-Za-z0-9_])' + esc + '(?=$|[^A-Za-z0-9_])', 'g');
        out = out.replace(re, function (_m, lead) {
          replacements += 1;
          return lead + map[tok].real;
        });
      }
    }
    return { text: out, replacements: replacements };
  }

  return {
    parseCsv: parseCsv,
    serializeCsv: serializeCsv,
    isLeadingZeroCode: isLeadingZeroCode,
    simulateExcelCorruption: simulateExcelCorruption,
    generalizePostcode: generalizePostcode,
    generalizeDate: generalizeDate,
    inferDefaultAction: inferDefaultAction,
    pseudonymizeTables: pseudonymizeTables,
    unmaskCsv: unmaskCsv,
    unmaskFreeText: unmaskFreeText,
  };
});
