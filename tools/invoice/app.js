/**
 * CraftLeaf No-Signup Freelancer Invoice, Quote & Receipt PDF Studio
 * 100% Client-Side Offline Builder + IndexedDB/localStorage CRM + Pure-JS ISO 18004 QR SVG
 */
(function (root) {
  'use strict';

  var CURRENCIES = {
    USD: { code: 'USD', symbol: '$', decimals: 2, label: 'USD ($)' },
    EUR: { code: 'EUR', symbol: '€', decimals: 2, label: 'EUR (€)' },
    GBP: { code: 'GBP', symbol: '£', decimals: 2, label: 'GBP (£)' },
    CAD: { code: 'CAD', symbol: 'CA$', decimals: 2, label: 'CAD (CA$)' },
    AUD: { code: 'AUD', symbol: 'A$', decimals: 2, label: 'AUD (A$)' },
    JPY: { code: 'JPY', symbol: '¥', decimals: 0, label: 'JPY (¥)' },
    CNY: { code: 'CNY', symbol: '¥', decimals: 2, label: 'CNY (¥)' }
  };

  var TEMPLATES = {
    freelance: {
      id: 'freelance',
      nameEn: 'General Freelancer Invoice',
      nameZh: '通用自由职业项目账单',
      docType: 'invoice',
      docLang: 'en',
      currency: 'USD',
      taxLabel: 'Sales Tax',
      taxRate: 0,
      discountType: 'percent',
      discountValue: 0,
      terms: 'Net 14 Days',
      senderName: 'Northstar Independent Studio',
      senderDetails: 'hello@northstarstudio.example\nSan Francisco, CA · Tax ID: 84-2910482',
      clientName: 'Acme Product Labs Inc.',
      clientDetails: 'billing@acmelabs.example\n548 Market St, Suite 4100\nSan Francisco, CA 94104',
      items: [
        { desc: 'Product Discovery & Architecture Sprint (Week 1)', qty: 1, rate: 1650 },
        { desc: 'Frontend Design System & Responsive UI Delivery', qty: 18, rate: 125 }
      ],
      paymentInfo: 'ACH / Wire: Routing 021000021 · Acct 489201948\nOr pay instantly via card link.',
      notes: 'Thank you for your partnership! Late balances accrue 1.5%/mo after due date.'
    },
    consulting: {
      id: 'consulting',
      nameEn: 'Consulting Hourly Invoice',
      nameZh: '独立顾问按小时计费发票',
      docType: 'invoice',
      docLang: 'en',
      currency: 'USD',
      taxLabel: 'Tax',
      taxRate: 0,
      discountType: 'percent',
      discountValue: 0,
      terms: 'Net 15 Days',
      senderName: 'Elena Vance · Principal Advisory',
      senderDetails: 'elena@vanceadvisory.example\nNew York, NY 10013',
      clientName: 'Meridian FinTech Holdings',
      clientDetails: 'ap@meridianfintech.example\n200 Vesey Street, New York, NY',
      items: [
        { desc: 'Executive Architecture & Security Audit (Hourly Retainer)', qty: 14.5, rate: 220 },
        { desc: 'Board Stakeholder Briefing Deck & Roadmap Workshop', qty: 4, rate: 220 }
      ],
      paymentInfo: 'Wire / Wise USD: Account #9901847261 · Reference Invoice #',
      notes: 'Detailed timesheet log attached upon request.'
    },
    webdev: {
      id: 'webdev',
      nameEn: 'Web Developer Milestone Invoice',
      nameZh: '全栈/前端开发者里程碑账单',
      docType: 'invoice',
      docLang: 'en',
      currency: 'USD',
      taxLabel: 'Tax',
      taxRate: 0,
      discountType: 'fixed',
      discountValue: 200,
      terms: '50% Milestone Delivery — Due in 7 Days',
      senderName: 'PixelForge Web Engineering LLC',
      senderDetails: 'dev@pixelforge.example · GitHub @pixelforge\nAustin, TX 78701',
      clientName: 'Bloom Commerce Co.',
      clientDetails: 'founders@bloomcommerce.example\nAustin, TX',
      items: [
        { desc: 'Full-Stack Storefront Checkout & Stripe Webhook Integration', qty: 1, rate: 3200 },
        { desc: 'Core Web Vitals Optimization (LCP < 1.4s, Lighthouse 99)', qty: 1, rate: 950 },
        { desc: 'Production Deployment & CI/CD Pipeline Handoff', qty: 1, rate: 600 }
      ],
      paymentInfo: 'ACH / Stripe Payment Link · Git repository full transfer upon settlement.',
      notes: 'Includes 14-day post-launch bugfix warranty.'
    },
    design: {
      id: 'design',
      nameEn: 'Graphic / UI-UX Designer Quote',
      nameZh: '视觉与 UI/UX 设计师项目报价单',
      docType: 'quote',
      docLang: 'en',
      currency: 'USD',
      taxLabel: 'Tax',
      taxRate: 0,
      discountType: 'percent',
      discountValue: 5,
      terms: 'Valid for 30 Days · 50% Deposit to Book Start Date',
      senderName: 'Studio Kanso Brand & UI',
      senderDetails: 'hello@studiokanso.example\nSeattle, WA',
      clientName: 'Solstice Roasters Ltd.',
      clientDetails: 'team@solsticeroasters.example\nPortland, OR',
      items: [
        { desc: 'Brand Identity System (Primary Logo, Typography, Color Tokens)', qty: 1, rate: 2400 },
        { desc: 'Packaging Print Die-Lines (3 Coffee Bag SKUs, CMYK Press-Ready)', qty: 3, rate: 450 },
        { desc: 'Figma Component Kit & Social Launch Templates', qty: 1, rate: 850 }
      ],
      paymentInfo: '50% deposit locks production calendar; remaining 50% prior to source vector release.',
      notes: 'Includes 2 rounds of structured design revisions per deliverable.'
    },
    contractor: {
      id: 'contractor',
      nameEn: 'Contractor Paid Receipt',
      nameZh: '独立承包商已收款凭证 (Receipt)',
      docType: 'receipt',
      docLang: 'en',
      currency: 'USD',
      taxLabel: 'Tax',
      taxRate: 0,
      discountType: 'percent',
      discountValue: 0,
      amountPaidOverride: 1850,
      terms: 'Paid in Full',
      senderName: ' Marcus Reed · Independent Contractor',
      senderDetails: 'marcus@reedops.example\nDenver, CO 80202',
      clientName: 'Summit Logistics Group',
      clientDetails: 'finance@summitlogistics.example\nChicago, IL',
      items: [
        { desc: 'Cloud Infrastructure Migration & On-Call Cutover', qty: 1, rate: 1850 }
      ],
      paymentInfo: 'Paid via ACH Bank Transfer · Confirmation #ACH-883920',
      notes: 'Official payment receipt for your tax & accounting records. Balance Due: $0.00.'
    },
    bilingual: {
      id: 'bilingual',
      nameEn: 'Bilingual EN/中文 Commercial Invoice',
      nameZh: '中英双语跨境自由职业/外贸商业发票',
      docType: 'invoice',
      docLang: 'bilingual',
      currency: 'USD',
      taxLabel: 'VAT / 税率',
      taxRate: 0,
      discountType: 'percent',
      discountValue: 0,
      terms: 'Net 7 Days / 见票 7 日内结清',
      senderName: 'Lin Studio Digital Consulting / 林氏数字咨询工作室',
      senderDetails: 'billing@linstudio.example\nHong Kong / Shenzhen · SWIFT: HSBCHKHHHKH',
      clientName: 'Pacific Horizon Trading Co., Ltd.',
      clientDetails: 'accounts@pacifichorizon.example\n120 Robinson Road, Singapore 068913',
      items: [
        { desc: 'Cross-Border Localization & Technical UX Copywriting / 跨境产品双语本地化与交互文案', qty: 1, rate: 1400 },
        { desc: 'Bilingual Design QA & Release Verification (Hours) / 双语多端走查工时', qty: 10, rate: 85 }
      ],
      paymentInfo: 'Beneficiary: Lin Studio · Wise / USD Wire Transfer / PayPal supported.',
      notes: 'Commercial Invoice for Cross-Border Services / 跨境技术服务结算商业账单。'
    },
    photography: {
      id: 'photography',
      nameEn: 'Photography Client Invoice',
      nameZh: '商业与活动摄影师客户结算单',
      docType: 'invoice',
      docLang: 'en',
      currency: 'USD',
      taxLabel: 'Sales Tax',
      taxRate: 8.25,
      discountType: 'fixed',
      discountValue: 0,
      terms: '50% Retainer Paid · Balance Due Prior to Gallery Delivery',
      senderName: 'Clara Day Photography',
      senderDetails: 'clara@claradayphoto.example\nBrooklyn, NY',
      clientName: 'Verve Editorial Events',
      clientDetails: 'events@verveeditorial.example\nNew York, NY',
      items: [
        { desc: 'Full-Day Corporate Summit Coverage (8 Hours On-Site)', qty: 1, rate: 2200 },
        { desc: 'Color Grading & High-Res Retouched Deliverable Set (120 Photos)', qty: 1, rate: 650 },
        { desc: 'Same-Day Press Highlights Rush Turnaround', qty: 1, rate: 350 }
      ],
      paymentInfo: 'Zelle / Venmo Business / Card Payment Link accepted.',
      notes: 'Includes non-exclusive commercial web & press usage license.'
    },
    saas: {
      id: 'saas',
      nameEn: 'Indie SaaS / B2B License Receipt',
      nameZh: '独立软件 SaaS 企业报销发票收据',
      docType: 'receipt',
      docLang: 'en',
      currency: 'EUR',
      taxLabel: 'VAT (Reverse Charge 0%)',
      taxRate: 0,
      discountType: 'percent',
      discountValue: 0,
      amountPaidOverride: 290,
      terms: 'Paid via Card — B2B Annual Team Seat License',
      senderName: 'CraftLeaf Software Tools',
      senderDetails: 'support@craftleaf.example\nAnnual Commercial Software License',
      clientName: 'Nordic Cloud Systems GmbH',
      clientDetails: 'accounting@nordiccloud.example\nFriedrichstr. 114, 10117 Berlin, Germany · VAT ID: DE309481920',
      items: [
        { desc: 'Team Annual Pro License — 10 Developer Seats (12 Months)', qty: 10, rate: 29 }
      ],
      paymentInfo: 'Paid in full — Card ending •••• 4242.',
      notes: 'VAT Reverse Charge applies where eligible. Retain this PDF receipt for corporate expense reimbursement.'
    }
  };

  function resolveTemplateKey(raw) {
    if (!raw) return 'freelance';
    var k = String(raw).toLowerCase().trim();
    return TEMPLATES[k] ? k : 'freelance';
  }

  function shiftDecimal(n, places) {
    var p = String(n).split('e');
    return Number(p[0] + 'e' + ((Number(p[1]) || 0) + places));
  }

  /**
   * Rounds the decimal value people see, half away from zero. 15 significant digits drop binary noise first, so
   * 1.45 * 10% (0.14499999999999999 in floating point) is the half-cent 0.145 and rounds to 0.15.
   */
  function roundDecimal(n, places) {
    var v = Number(n);
    if (!isFinite(v) || v === 0) return 0;
    var abs = Math.round(shiftDecimal(Number(Math.abs(v).toPrecision(15)), places));
    return abs === 0 ? 0 : (v < 0 ? -1 : 1) * shiftDecimal(abs, -places);
  }

  function roundCurrency(amount, currencyCode) {
    return roundDecimal(amount, (CURRENCIES[currencyCode] || CURRENCIES.USD).decimals);
  }

  function amountsKey(data) {
    return JSON.stringify([
      data.invNumber, data.currency, data.discountType, Number(data.discountValue) || 0, Number(data.taxRate) || 0,
      (data.items || []).map(function (it) { return [Number(it.qty) || 0, Number(it.rate) || 0]; })
    ]);
  }

  /**
   * Pure deterministic invoice math engine (unit-tested in JSC). Every amount is rounded to the currency's own
   * decimals as it is computed, so the printed lines add up to the printed subtotal and total.
   */
  // The user's calendar date, not UTC: toISOString() is a day off in the US evening and the Chinese morning (#33).
  function localIsoDate(daysAhead) {
    var d = new Date();
    d.setDate(d.getDate() + (daysAhead || 0));
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  }

  function calculateTotals(data) {
    var items = (data && data.items) || [];
    var round = function (n) { return roundCurrency(n, data && data.currency); };
    var subtotal = 0;
    var lineAmounts = [];
    for (var i = 0; i < items.length; i++) {
      var amt = round((Number(items[i].qty) || 0) * (Number(items[i].rate) || 0));
      lineAmounts.push(amt);
      subtotal = round(subtotal + amt);
    }
    var lineSum = subtotal;

    var discVal = Math.max(0, Number(data && data.discountValue) || 0);
    var discountAmount = 0;
    if ((data && data.discountType) === 'fixed') {
      discountAmount = Math.min(subtotal, round(discVal));
    } else {
      discountAmount = round(subtotal * Math.min(100, discVal) / 100);
    }

    var taxableBase = Math.max(0, round(subtotal - discountAmount));
    var taxRate = Math.max(0, Number(data && data.taxRate) || 0);
    var taxAmount = round(taxableBase * taxRate / 100);
    var total = round(taxableBase + taxAmount);
    var paid = Math.max(0, round(Number(data && data.amountPaid) || 0));

    var issued = data && data.issuedTotals;
    if (issued && issued.key === amountsKey(data)) {
      subtotal = round(issued.subtotal);
      discountAmount = round(issued.discount);
      taxableBase = Math.max(0, round(subtotal - discountAmount));
      taxAmount = round(issued.tax);
      total = round(issued.total);
    } else {
      issued = null;
    }
    var balanceDue = issued && round(issued.amountPaid) === paid
      ? round(issued.balanceDue)
      : Math.max(0, round(total - paid));

    return {
      lineAmounts: lineAmounts,
      roundingAdjustment: round(subtotal - lineSum),
      subtotal: subtotal,
      discountAmount: discountAmount,
      taxableBase: taxableBase,
      taxAmount: taxAmount,
      total: total,
      amountPaid: paid,
      balanceDue: balanceDue
    };
  }

  /**
   * The document of a ledger entry. An invoice archived under the old rounding keeps the amounts it was issued
   * with until its number, items, currency, discount or tax change; the ledger entry itself is never rewritten.
   */
  function docFromLedgerEntry(entry) {
    var doc = JSON.parse(JSON.stringify(entry.snapshot));
    var now = calculateTotals(doc);
    var differs = [['subtotal', 'subtotal'], ['discount', 'discountAmount'], ['tax', 'taxAmount'], ['total', 'total'], ['balanceDue', 'balanceDue']]
      .some(function (f) {
        return typeof entry[f[0]] === 'number' && roundCurrency(entry[f[0]], doc.currency) !== now[f[1]];
      });
    if (differs && typeof entry.total === 'number') {
      doc.issuedTotals = {
        key: amountsKey(doc), subtotal: entry.subtotal, discount: entry.discount, tax: entry.tax,
        total: entry.total, amountPaid: entry.amountPaid, balanceDue: entry.balanceDue
      };
    }
    return doc;
  }

  function formatMoney(amount, currencyCode) {
    var cur = CURRENCIES[currencyCode] || CURRENCIES.USD;
    var fixed = roundDecimal(amount, cur.decimals).toFixed(cur.decimals);
    var parts = fixed.split('.');
    parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    return cur.symbol + parts.join('.');
  }

  function parseNumericAmount(raw) {
    if (typeof raw === 'number') return isFinite(raw) ? raw : 0;
    var cleaned = String(raw == null ? '' : raw).replace(/[^0-9.\-]/g, '');
    var n = parseFloat(cleaned);
    return isFinite(n) ? n : 0;
  }

  function minorScaleForCurrency(currencyCode) {
    var cur = CURRENCIES[String(currencyCode || 'USD').toUpperCase()] || CURRENCIES.USD;
    return cur.decimals === 0 ? 1 : Math.pow(10, cur.decimals);
  }

  function toMinorUnits(amount, currencyCode) {
    return Math.round(roundCurrency(parseNumericAmount(amount), String(currencyCode || 'USD').toUpperCase()) * minorScaleForCurrency(currencyCode));
  }

  function fromMinorUnits(minor, currencyCode) {
    var scale = minorScaleForCurrency(currencyCode);
    return minor / scale;
  }

  function normalizeClientKey(name) {
    return String(name == null ? '' : name).trim().replace(/\s+/g, ' ').toLowerCase();
  }

  function normalizeInvoiceKey(invNo) {
    return String(invNo == null ? '' : invNo).trim().replace(/\s+/g, ' ').toUpperCase();
  }

  function parseCsvRowsRfc4180(text) {
    var rows = [];
    var row = [];
    var field = '';
    var inQuotes = false;
    var s = String(text == null ? '' : text).replace(/^\uFEFF/, '').replace(/\r\n/g, '\n').replace(/\r/g, '\n');
    for (var i = 0; i < s.length; i++) {
      var ch = s[i];
      if (inQuotes) {
        if (ch === '"') {
          if (i + 1 < s.length && s[i + 1] === '"') {
            field += '"';
            i++;
          } else {
            inQuotes = false;
          }
        } else {
          field += ch;
        }
      } else if (ch === '"' && field.length === 0) {
        inQuotes = true;
      } else if (ch === ',') {
        row.push(field.trim());
        field = '';
      } else if (ch === '\n') {
        row.push(field.trim());
        if (row.some(function (c) { return c.length > 0; })) rows.push(row);
        row = [];
        field = '';
      } else {
        field += ch;
      }
    }
    if (field.length > 0 || row.length > 0) {
      row.push(field.trim());
      if (row.some(function (c) { return c.length > 0; })) rows.push(row);
    }
    return rows;
  }

  function parseLedgerCsv(csvText) {
    var rows = parseCsvRowsRfc4180(csvText);
    if (rows.length < 2) return [];
    var headers = rows[0].map(function (h) {
      return String(h || '').toLowerCase().replace(/[^a-z0-9]/g, '');
    });
    function idxOf(candidates) {
      for (var i = 0; i < candidates.length; i++) {
        var pos = headers.indexOf(candidates[i]);
        if (pos !== -1) return pos;
      }
      return -1;
    }
    var colInv = idxOf(['invoicenumber', 'invoiceno', 'document', 'docnumber', 'invnumber']);
    var colType = idxOf(['type', 'doctype', 'documenttype']);
    var colStatus = idxOf(['status', 'state']);
    var colIssue = idxOf(['issuedate', 'date']);
    var colDue = idxOf(['duedate', 'due']);
    var colClient = idxOf(['client', 'clientname', 'billto', 'customer']);
    var colCur = idxOf(['currency', 'curr']);
    var colTotal = idxOf(['total', 'invoicetotal', 'amount']);
    var colPaid = idxOf(['amountpaid', 'paid', 'depositpaid']);
    var colBal = idxOf(['balancedue', 'remaining', 'balance']);

    var entries = [];
    for (var r = 1; r < rows.length; r++) {
      var cells = rows[r];
      var clientName = colClient >= 0 ? (cells[colClient] || '') : '';
      var invNo = colInv >= 0 ? (cells[colInv] || '') : '';
      if (!clientName && !invNo) continue;
      var cur = String((colCur >= 0 ? cells[colCur] : 'USD') || 'USD').trim().toUpperCase();
      var totalVal = colTotal >= 0 ? parseNumericAmount(cells[colTotal]) : 0;
      var paidVal = colPaid >= 0 ? parseNumericAmount(cells[colPaid]) : 0;
      var balVal = colBal >= 0 ? parseNumericAmount(cells[colBal]) : Math.max(0, roundCurrency(totalVal - paidVal, cur));
      entries.push({
        id: 'csv_row_' + r,
        invNumber: invNo,
        docType: String((colType >= 0 ? cells[colType] : 'invoice') || 'invoice').trim().toLowerCase(),
        status: String((colStatus >= 0 ? cells[colStatus] : 'SENT') || 'SENT').trim().toUpperCase(),
        issueDate: colIssue >= 0 ? (cells[colIssue] || '') : '',
        dueDate: colDue >= 0 ? (cells[colDue] || '') : '',
        clientName: clientName,
        currency: CURRENCIES[cur] ? cur : cur,
        total: totalVal,
        amountPaid: paidVal,
        balanceDue: balVal
      });
    }
    return entries;
  }

  function listStatementClients(entries) {
    var map = {};
    var order = [];
    var list = Array.isArray(entries) ? entries : [];
    for (var i = 0; i < list.length; i++) {
      var e = list[i] || {};
      var rawName = String(e.clientName || '').trim();
      if (!rawName) continue;
      var cKey = normalizeClientKey(rawName);
      var cur = String(e.currency || 'USD').trim().toUpperCase();
      if (!map[cKey]) {
        map[cKey] = {
          clientKey: cKey,
          clientName: rawName,
          clientDetails: (e.snapshot && e.snapshot.clientDetails) || e.clientDetails || '',
          currencies: []
        };
        order.push(cKey);
      } else if (!map[cKey].clientDetails && ((e.snapshot && e.snapshot.clientDetails) || e.clientDetails)) {
        map[cKey].clientDetails = (e.snapshot && e.snapshot.clientDetails) || e.clientDetails || '';
      }
      if (map[cKey].currencies.indexOf(cur) === -1) {
        map[cKey].currencies.push(cur);
      }
    }
    return order.map(function (k) { return map[k]; });
  }

  /**
   * Worked $170.00 Open-Item Client Statement fixture (#71):
   * - INV-2026-104 ($200.00 total, $80.00 paid) -> $120.00 remaining
   * - INV-2026-109 ($50.00 total, $0.00 paid) -> $50.00 remaining
   * - INV-2026-098 ($300.00 PAID settled bill) -> excluded
   * - QUO-2026-012 ($600.00 quote/estimate) -> excluded
   * - INV-2026-110 ($450.00 Nordic Cloud Systems GmbH) -> excluded (other client)
   */
  var SAMPLE_STATEMENT_LEDGER = [
    {
      id: 'demo_104',
      invNumber: 'INV-2026-104',
      docType: 'invoice',
      status: 'SENT',
      issueDate: '2026-10-18',
      dueDate: '2026-11-01',
      clientName: 'Acme Product Labs Inc.',
      clientDetails: 'billing@acmelabs.example\n548 Market St, Suite 4100\nSan Francisco, CA 94104',
      currency: 'USD',
      total: 200.00,
      amountPaid: 80.00,
      balanceDue: 120.00
    },
    {
      id: 'demo_109',
      invNumber: 'INV-2026-109',
      docType: 'invoice',
      status: 'SENT',
      issueDate: '2026-11-05',
      dueDate: '2026-11-19',
      clientName: 'Acme Product Labs Inc.',
      clientDetails: 'billing@acmelabs.example\n548 Market St, Suite 4100\nSan Francisco, CA 94104',
      currency: 'USD',
      total: 50.00,
      amountPaid: 0.00,
      balanceDue: 50.00
    },
    {
      id: 'demo_098_paid',
      invNumber: 'INV-2026-098',
      docType: 'invoice',
      status: 'PAID',
      issueDate: '2026-09-20',
      dueDate: '2026-10-04',
      clientName: 'Acme Product Labs Inc.',
      currency: 'USD',
      total: 300.00,
      amountPaid: 300.00,
      balanceDue: 0.00
    },
    {
      id: 'demo_quo_012',
      invNumber: 'QUO-2026-012',
      docType: 'quote',
      status: 'OPEN',
      issueDate: '2026-11-10',
      dueDate: '2026-12-10',
      clientName: 'Acme Product Labs Inc.',
      currency: 'USD',
      total: 600.00,
      amountPaid: 0.00,
      balanceDue: 600.00
    },
    {
      id: 'demo_other_client',
      invNumber: 'INV-2026-110',
      docType: 'invoice',
      status: 'SENT',
      issueDate: '2026-11-08',
      dueDate: '2026-11-22',
      clientName: 'Nordic Cloud Systems GmbH',
      currency: 'USD',
      total: 450.00,
      amountPaid: 0.00,
      balanceDue: 450.00
    }
  ];

  var SAMPLE_STATEMENT_DUPLICATE_ROW = {
    id: 'demo_104_stale_draft',
    invNumber: 'INV-2026-104',
    docType: 'invoice',
    status: 'SENT',
    issueDate: '2026-10-18',
    dueDate: '2026-11-01',
    clientName: 'Acme Product Labs Inc.',
    currency: 'USD',
    total: 200.00,
    amountPaid: 0.00,
    balanceDue: 200.00
  };

  /**
   * Pure deterministic Open-Item Client Statement engine (#71).
   * - Strictly 1 client + 1 currency (zero cross-client or cross-currency leakage).
   * - Excludes quotes/estimates and settled bills (never mixes settled payments with open debt).
   * - Halts on duplicate saved versions of the same invoice number unless explicitly resolved by buyer.
   */
  function computeOpenItemStatement(entries, opts) {
    opts = opts || {};
    var targetClientKey = normalizeClientKey(opts.clientName);
    var targetCurrency = String(opts.currency || 'USD').trim().toUpperCase();
    var statementDate = String(opts.statementDate || '').trim();
    var resolvedDuplicates = opts.resolvedDuplicates || {};
    var confirmed = Boolean(opts.confirmedBalancesCurrent);

    var excludedCounts = {
      otherClients: 0,
      otherCurrencies: 0,
      quotes: 0,
      settled: 0,
      overpaid: 0,
      resolvedDuplicates: 0
    };
    var missingNumberRows = [];
    var groupsByInvKey = {};
    var invKeyOrder = [];
    var canonicalClientName = String(opts.clientName || '').trim();
    var canonicalClientDetails = '';

    var list = Array.isArray(entries) ? entries : [];
    for (var i = 0; i < list.length; i++) {
      var raw = list[i] || {};
      var rowId = String(raw.id || ('row_' + i));
      var cKey = normalizeClientKey(raw.clientName);
      if (!targetClientKey || cKey !== targetClientKey) {
        excludedCounts.otherClients++;
        continue;
      }
      if (!canonicalClientName && raw.clientName) {
        canonicalClientName = String(raw.clientName).trim();
      }
      if (!canonicalClientDetails && ((raw.snapshot && raw.snapshot.clientDetails) || raw.clientDetails)) {
        canonicalClientDetails = (raw.snapshot && raw.snapshot.clientDetails) || raw.clientDetails || '';
      }

      var rowCur = String(raw.currency || 'USD').trim().toUpperCase();
      if (rowCur !== targetCurrency) {
        excludedCounts.otherCurrencies++;
        continue;
      }

      var dType = String(raw.docType || 'invoice').trim().toLowerCase();
      if (dType === 'quote' || dType === 'estimate' || dType === 'quotation') {
        excludedCounts.quotes++;
        continue;
      }

      var invKey = normalizeInvoiceKey(raw.invNumber);
      var normalizedRow = {
        id: rowId,
        invKey: invKey,
        invNumber: String(raw.invNumber || '').trim(),
        docType: dType,
        status: String(raw.status || 'SENT').trim().toUpperCase(),
        issueDate: String(raw.issueDate || '').trim(),
        dueDate: String(raw.dueDate || '').trim(),
        totalMinor: toMinorUnits(raw.total, targetCurrency),
        paidMinor: toMinorUnits(raw.amountPaid, targetCurrency)
      };

      if (!invKey) {
        missingNumberRows.push(normalizedRow);
        continue;
      }
      if (!groupsByInvKey[invKey]) {
        groupsByInvKey[invKey] = [];
        invKeyOrder.push(invKey);
      }
      groupsByInvKey[invKey].push(normalizedRow);
    }

    var duplicateConflicts = [];
    var deduplicatedRows = [];
    for (var g = 0; g < invKeyOrder.length; g++) {
      var k = invKeyOrder[g];
      var candidates = groupsByInvKey[k];
      if (candidates.length === 1) {
        deduplicatedRows.push(candidates[0]);
      } else {
        var chosenId = resolvedDuplicates[k];
        var matched = null;
        if (chosenId) {
          for (var c = 0; c < candidates.length; c++) {
            if (candidates[c].id === chosenId) {
              matched = candidates[c];
              break;
            }
          }
        }
        if (matched) {
          excludedCounts.resolvedDuplicates += (candidates.length - 1);
          deduplicatedRows.push(matched);
        } else {
          duplicateConflicts.push({
            invKey: k,
            invNumber: candidates[0].invNumber,
            candidates: candidates.map(function (cand) {
              var remMinor = Math.max(0, cand.totalMinor - cand.paidMinor);
              return {
                id: cand.id,
                invNumber: cand.invNumber,
                status: cand.status,
                issueDate: cand.issueDate,
                dueDate: cand.dueDate,
                total: fromMinorUnits(cand.totalMinor, targetCurrency),
                amountPaid: fromMinorUnits(cand.paidMinor, targetCurrency),
                remainingBalance: cand.status === 'PAID' || cand.docType === 'receipt' ? 0 : fromMinorUnits(remMinor, targetCurrency)
              };
            })
          });
        }
      }
    }

    var openItems = [];
    var overpaymentWarnings = [];
    var totalOutstandingMinor = 0;

    for (var j = 0; j < deduplicatedRows.length; j++) {
      var item = deduplicatedRows[j];
      if (item.paidMinor > item.totalMinor) {
        excludedCounts.overpaid++;
        overpaymentWarnings.push({
          invNumber: item.invNumber,
          total: fromMinorUnits(item.totalMinor, targetCurrency),
          amountPaid: fromMinorUnits(item.paidMinor, targetCurrency)
        });
        continue;
      }
      if (item.status === 'PAID' || item.docType === 'receipt') {
        excludedCounts.settled++;
        continue;
      }
      var rem = item.totalMinor - item.paidMinor;
      if (rem <= 0) {
        excludedCounts.settled++;
        continue;
      }
      var isOverdue = Boolean(statementDate && item.dueDate && item.dueDate < statementDate);
      openItems.push({
        id: item.id,
        invNumber: item.invNumber,
        issueDate: item.issueDate,
        dueDate: item.dueDate,
        totalMinor: item.totalMinor,
        paidMinor: item.paidMinor,
        remainingMinor: rem,
        total: fromMinorUnits(item.totalMinor, targetCurrency),
        amountPaid: fromMinorUnits(item.paidMinor, targetCurrency),
        remainingBalance: fromMinorUnits(rem, targetCurrency),
        isOverdue: isOverdue
      });
      totalOutstandingMinor += rem;
    }

    openItems.sort(function (a, b) {
      var da = a.dueDate || '9999-99-99';
      var db = b.dueDate || '9999-99-99';
      if (da !== db) return da < db ? -1 : 1;
      var ia = a.issueDate || '';
      var ib = b.issueDate || '';
      if (ia !== ib) return ia < ib ? -1 : 1;
      return a.invNumber < b.invNumber ? -1 : (a.invNumber > b.invNumber ? 1 : 0);
    });

    var hasStructuralBlocker = missingNumberRows.length > 0 || duplicateConflicts.length > 0;
    var status = 'READY';
    if (missingNumberRows.length > 0) {
      status = 'MISSING_INVOICE_NUMBER';
    } else if (duplicateConflicts.length > 0) {
      status = 'DUPLICATE_INVOICE_CONFLICT';
    } else if (!confirmed) {
      status = 'CONFIRMATION_REQUIRED';
    }

    var effectiveTotalMinor = hasStructuralBlocker ? 0 : totalOutstandingMinor;
    var effectiveTotal = fromMinorUnits(effectiveTotalMinor, targetCurrency);

    return {
      status: status,
      canExport: status === 'READY',
      confirmedBalancesCurrent: confirmed,
      clientName: canonicalClientName,
      clientDetails: canonicalClientDetails,
      currency: targetCurrency,
      statementDate: statementDate,
      openItems: hasStructuralBlocker ? [] : openItems,
      totalOutstandingMinor: effectiveTotalMinor,
      totalOutstanding: effectiveTotal,
      formattedTotalOutstanding: formatMoney(effectiveTotal, targetCurrency),
      excludedCounts: excludedCounts,
      duplicateConflicts: duplicateConflicts,
      missingNumberRows: missingNumberRows,
      overpaymentWarnings: overpaymentWarnings
    };
  }

  function exportStatementCsvString(stmt) {
    if (!stmt || stmt.status === 'DUPLICATE_INVOICE_CONFLICT' || stmt.status === 'MISSING_INVOICE_NUMBER') {
      throw new Error('Cannot export statement while duplicate or missing invoice numbers are unresolved.');
    }
    function csvSafeCell(v) {
      var s = String(v == null ? '' : v);
      if (/^[=+\-@]/.test(s)) s = "'" + s;
      return '"' + s.replace(/"/g, '""') + '"';
    }
    var lines = [
      'StatementDate,Client,Currency,InvoiceNumber,IssueDate,DueDate,InvoiceTotal,AmountPaid,RemainingBalance,Overdue'
    ];
    for (var i = 0; i < stmt.openItems.length; i++) {
      var r = stmt.openItems[i];
      lines.push([
        stmt.statementDate,
        stmt.clientName,
        stmt.currency,
        r.invNumber,
        r.issueDate,
        r.dueDate,
        r.total.toFixed(CURRENCIES[stmt.currency] && CURRENCIES[stmt.currency].decimals === 0 ? 0 : 2),
        r.amountPaid.toFixed(CURRENCIES[stmt.currency] && CURRENCIES[stmt.currency].decimals === 0 ? 0 : 2),
        r.remainingBalance.toFixed(CURRENCIES[stmt.currency] && CURRENCIES[stmt.currency].decimals === 0 ? 0 : 2),
        r.isOverdue ? 'YES' : 'NO'
      ].map(csvSafeCell).join(','));
    }
    lines.push([
      stmt.statementDate,
      stmt.clientName,
      stmt.currency,
      'TOTAL_OUTSTANDING',
      '',
      '',
      '',
      '',
      stmt.totalOutstanding.toFixed(CURRENCIES[stmt.currency] && CURRENCIES[stmt.currency].decimals === 0 ? 0 : 2),
      ''
    ].map(csvSafeCell).join(','));
    return lines.join('\r\n');
  }

  // =========================================================================
  // Issue #78: Local Unbilled Hours Register Engine (Preview Mutates Nothing)
  // =========================================================================
  var SAMPLE_UNBILLED_TIMESHEET = [
    { rowNum: 2, entryId: 'TM-2026-1101', date: '2026-11-17', clientName: 'Acme Product Labs Inc.', description: 'Webhook retry audit (already on unpaid INV-2026-104)', minutes: 90, billable: true },
    { rowNum: 3, entryId: 'TM-2026-1102', date: '2026-11-18', clientName: 'Acme Product Labs Inc.', description: 'Tuesday overlapping-period API hotfix', minutes: 45, billable: true },
    { rowNum: 4, entryId: 'TM-2026-1103', date: '2026-11-18', clientName: 'Acme Product Labs Inc.', description: 'Internal admin & non-billable check-in', minutes: 30, billable: false },
    { rowNum: 5, entryId: 'TM-2026-1104', date: '2026-11-19', clientName: 'Nordic Cloud Systems GmbH', description: 'SSO token rotation review', minutes: 60, billable: true }
  ];

  var SAMPLE_UNBILLED_REGISTER = [
    { rowNum: 2, entryId: 'TM-2026-1101', invoiceNumber: 'INV-2026-104', clientName: 'Acme Product Labs Inc.', recordedMinutes: 90, confirmedDate: '2026-11-17' }
  ];

  var SAMPLE_UNBILLED_CONFLICT_ROW = {
    rowNum: 6, entryId: 'TM-2026-1101', date: '2026-11-17', clientName: 'Acme Product Labs Inc.', description: 'Edited minutes conflicting with billed register', minutes: 75, billable: true
  };

  function normalizeEntryIdKey(raw) {
    return String(raw == null ? '' : raw).trim().replace(/\s+/g, ' ').toUpperCase();
  }

  function parseBillableFlag(raw) {
    if (typeof raw === 'boolean') return raw;
    var v = String(raw == null ? '' : raw).trim().toLowerCase();
    if (v === 'yes' || v === 'y' || v === 'true' || v === '1' || v === 'billable') return true;
    if (v === 'no' || v === 'n' || v === 'false' || v === '0' || v === 'non-billable' || v === 'nonbillable') return false;
    return null;
  }

  function parseStrictMinutes(raw) {
    if (typeof raw === 'number') {
      return (isFinite(raw) && raw > 0) ? Math.round(raw * 100) / 100 : NaN;
    }
    var s = String(raw == null ? '' : raw).trim();
    if (!s || !/^[+]?\d+(?:\.\d+)?$/.test(s)) return NaN;
    var n = parseFloat(s);
    return (isFinite(n) && n > 0) ? Math.round(n * 100) / 100 : NaN;
  }

  function formatMinutesHours(mins) {
    var m = Math.round(Number(mins || 0) * 100) / 100;
    var hrs = Math.round((m / 60) * 100) / 100;
    var mStr = (m % 1 === 0) ? String(Math.round(m)) : m.toFixed(2);
    return mStr + ' min (' + hrs.toFixed(2) + ' hrs)';
  }

  function parseTimesheetCsv(csvText) {
    var rows = parseCsvRows(csvText);
    if (rows.length < 2) return [];
    var hdr = rows[0].map(function (h) { return String(h || '').toLowerCase().replace(/[^a-z0-9]/g, ''); });
    function col(names) {
      for (var i = 0; i < names.length; i++) {
        var idx = hdr.indexOf(names[i]);
        if (idx !== -1) return idx;
      }
      return -1;
    }
    var cId = col(['entryid', 'id', 'timeentryid', 'logid']);
    var cDate = col(['date', 'workdate', 'loggeddate']);
    var cCli = col(['client', 'clientname', 'customer']);
    var cDesc = col(['description', 'task', 'notes', 'summary']);
    var cMin = col(['minutes', 'mins', 'durationminutes']);
    var cHrs = col(['hours', 'hrs']);
    var cBill = col(['billable', 'isbillable']);
    var out = [];
    for (var r = 1; r < rows.length; r++) {
      var row = rows[r];
      var rawMin = cMin >= 0 ? (row[cMin] || '') : '';
      if (!rawMin && cHrs >= 0 && row[cHrs]) {
        var hv = parseFloat(row[cHrs]);
        rawMin = isFinite(hv) ? String(Math.round(hv * 6000) / 100) : row[cHrs];
      }
      out.push({
        rowNum: r + 1,
        entryId: cId >= 0 ? (row[cId] || '') : '',
        date: cDate >= 0 ? (row[cDate] || '') : '',
        clientName: cCli >= 0 ? (row[cCli] || '') : '',
        description: cDesc >= 0 ? (row[cDesc] || '') : '',
        rawMinutes: rawMin,
        minutes: parseStrictMinutes(rawMin),
        rawBillable: cBill >= 0 ? (row[cBill] || '') : 'YES',
        billable: parseBillableFlag(cBill >= 0 ? (row[cBill] || '') : 'YES')
      });
    }
    return out;
  }

  function parseRegisterCsv(csvText) {
    var rows = parseCsvRows(csvText);
    if (rows.length < 2) return [];
    var hdr = rows[0].map(function (h) { return String(h || '').toLowerCase().replace(/[^a-z0-9]/g, ''); });
    function col(names) {
      for (var i = 0; i < names.length; i++) {
        var idx = hdr.indexOf(names[i]);
        if (idx !== -1) return idx;
      }
      return -1;
    }
    var cId = col(['entryid', 'id', 'timeentryid']);
    var cInv = col(['invoicenumber', 'invoiceno', 'invoice', 'document']);
    var cCli = col(['client', 'clientname']);
    var cMin = col(['recordedminutes', 'minutes', 'mins']);
    var cDate = col(['confirmeddate', 'date', 'billeddate']);
    var out = [];
    for (var r = 1; r < rows.length; r++) {
      var row = rows[r];
      var rawMin = cMin >= 0 ? (row[cMin] || '') : '';
      out.push({
        rowNum: r + 1,
        entryId: cId >= 0 ? (row[cId] || '') : '',
        invoiceNumber: cInv >= 0 ? (row[cInv] || '') : '',
        clientName: cCli >= 0 ? (row[cCli] || '') : '',
        rawMinutes: rawMin,
        recordedMinutes: rawMin !== '' ? parseStrictMinutes(rawMin) : null,
        confirmedDate: cDate >= 0 ? (row[cDate] || '') : ''
      });
    }
    return out;
  }

  function listTimesheetClients(timeEntries) {
    var seen = {}, list = [];
    var arr = Array.isArray(timeEntries) ? timeEntries : [];
    for (var i = 0; i < arr.length; i++) {
      var raw = String(arr[i].clientName || '').trim();
      var k = normalizeClientKey(raw);
      if (k && !seen[k]) {
        seen[k] = true;
        list.push(raw);
      }
    }
    return list;
  }

  function evaluateUnbilledHours(timeEntries, registerEntries, opts) {
    opts = opts || {};
    var targetClientRaw = String(opts.clientName || '').trim();
    var targetClientKey = normalizeClientKey(targetClientRaw);
    var tArr = Array.isArray(timeEntries) ? timeEntries : [];
    var rArr = Array.isArray(registerEntries) ? registerEntries : [];
    var issues = [];
    var regMap = {};

    for (var ri = 0; ri < rArr.length; ri++) {
      var reg = rArr[ri];
      var rIdRaw = String(reg.entryId || '').trim();
      var rIdKey = normalizeEntryIdKey(rIdRaw);
      var rInvRaw = String(reg.invoiceNumber || '').trim();
      var rInvKey = normalizeEntryIdKey(rInvRaw);
      var rMin = (reg.recordedMinutes !== undefined && reg.recordedMinutes !== null && reg.recordedMinutes !== '')
        ? (typeof reg.recordedMinutes === 'number' ? reg.recordedMinutes : parseStrictMinutes(reg.recordedMinutes))
        : null;

      if (!rIdKey || !rInvKey) {
        issues.push({ code: 'REGISTER_MISSING_ID_OR_INVOICE', entryId: rIdRaw || '(blank)', detail: 'Register row ' + (reg.rowNum || (ri + 2)) + ' is missing EntryID or InvoiceNumber.' });
        continue;
      }
      if (rMin !== null && !isFinite(rMin)) {
        issues.push({ code: 'ENTRY_ID_CONFLICT', entryId: rIdRaw, detail: 'Register row for ' + rIdRaw + ' has invalid RecordedMinutes.' });
        continue;
      }
      if (regMap[rIdKey]) {
        var prevReg = regMap[rIdKey];
        if (prevReg.invKey !== rInvKey || (prevReg.recordedMinutes !== null && rMin !== null && Math.round(prevReg.recordedMinutes * 100) !== Math.round(rMin * 100))) {
          issues.push({ code: 'ENTRY_ID_CONFLICT', entryId: rIdRaw, detail: 'Register lists ' + rIdRaw + ' on conflicting invoices or minutes (' + prevReg.invoiceNumber + ' vs ' + rInvRaw + ').' });
        }
        continue;
      }
      regMap[rIdKey] = {
        entryId: rIdRaw,
        entryKey: rIdKey,
        invoiceNumber: rInvRaw,
        invKey: rInvKey,
        clientName: String(reg.clientName || '').trim(),
        clientKey: normalizeClientKey(reg.clientName || ''),
        recordedMinutes: rMin,
        confirmedDate: String(reg.confirmedDate || '').trim()
      };
    }

    if (!targetClientKey) {
      return {
        status: 'NO_CLIENT',
        clientName: '',
        unbilledRows: [],
        excludedBilledRows: [],
        excludedNonBillableRows: [],
        otherClientCount: tArr.length,
        unbilledMinutes: 0,
        unbilledHours: 0,
        formattedUnbilled: formatMinutesHours(0),
        issues: issues
      };
    }

    var seenTimeIds = {};
    var unbilledRows = [];
    var excludedBilledRows = [];
    var excludedNonBillableRows = [];
    var otherClientCount = 0;
    var canonicalClientName = targetClientRaw;

    for (var ti = 0; ti < tArr.length; ti++) {
      var t = tArr[ti];
      var rowClientRaw = String(t.clientName || '').trim();
      var rowClientKey = normalizeClientKey(rowClientRaw);
      var tIdRaw = String(t.entryId || '').trim();
      var tIdKey = normalizeEntryIdKey(tIdRaw);

      if (tIdKey) {
        if (!seenTimeIds[tIdKey]) {
          seenTimeIds[tIdKey] = { firstClientKey: rowClientKey };
        } else if (rowClientKey === targetClientKey || seenTimeIds[tIdKey].firstClientKey === targetClientKey) {
          issues.push({ code: 'ENTRY_ID_CONFLICT', entryId: tIdRaw, detail: 'Duplicate EntryID ' + tIdRaw + ' appears multiple times in timesheet.' });
        }
      }

      if (rowClientKey !== targetClientKey) {
        if (!rowClientKey && !tIdKey) continue;
        otherClientCount += 1;
        continue;
      }
      canonicalClientName = rowClientRaw || canonicalClientName;

      if (!tIdKey) {
        issues.push({ code: 'MISSING_ENTRY_ID', entryId: '(blank)', detail: 'Timesheet row ' + (t.rowNum || (ti + 2)) + ' has a blank EntryID.' });
        continue;
      }
      var mins = typeof t.minutes === 'number' ? t.minutes : parseStrictMinutes(t.rawMinutes !== undefined ? t.rawMinutes : t.minutes);
      if (!isFinite(mins) || mins <= 0) {
        issues.push({ code: 'INVALID_MINUTES', entryId: tIdRaw, detail: 'Entry ' + tIdRaw + ' has invalid minutes.' });
        continue;
      }
      var billFlag = parseBillableFlag(t.rawBillable !== undefined ? t.rawBillable : t.billable);
      if (billFlag === null) {
        issues.push({ code: 'INVALID_BILLABLE_FLAG', entryId: tIdRaw, detail: 'Entry ' + tIdRaw + ' must specify Billable as YES or NO.' });
        continue;
      }

      var regHit = regMap[tIdKey];
      if (regHit) {
        if (regHit.clientKey && regHit.clientKey !== targetClientKey) {
          issues.push({ code: 'ENTRY_ID_CONFLICT', entryId: tIdRaw, detail: 'Entry ' + tIdRaw + ' belongs to ' + regHit.clientName + ' in register.' });
          continue;
        }
        if (regHit.recordedMinutes !== null && Math.round(regHit.recordedMinutes * 100) !== Math.round(mins * 100)) {
          issues.push({ code: 'ENTRY_ID_CONFLICT', entryId: tIdRaw, detail: 'Entry ' + tIdRaw + ' has ' + mins + 'm in timesheet vs ' + regHit.recordedMinutes + 'm on ' + regHit.invoiceNumber + '.' });
          continue;
        }
        excludedBilledRows.push({
          entryId: tIdRaw,
          date: String(t.date || ''),
          clientName: canonicalClientName,
          description: String(t.description || ''),
          minutes: mins,
          hours: Math.round((mins / 60) * 100) / 100,
          invoiceNumber: regHit.invoiceNumber,
          confirmedDate: regHit.confirmedDate || ''
        });
        continue;
      }

      if (!billFlag) {
        excludedNonBillableRows.push({
          entryId: tIdRaw,
          date: String(t.date || ''),
          clientName: canonicalClientName,
          description: String(t.description || ''),
          minutes: mins,
          hours: Math.round((mins / 60) * 100) / 100
        });
        continue;
      }

      unbilledRows.push({
        entryId: tIdRaw,
        date: String(t.date || ''),
        clientName: canonicalClientName,
        description: String(t.description || ''),
        minutes: mins,
        hours: Math.round((mins / 60) * 100) / 100
      });
    }

    var status = 'READY';
    if (issues.length > 0) {
      status = issues[0].code;
      for (var ii = 0; ii < issues.length; ii++) {
        if (issues[ii].code === 'MISSING_ENTRY_ID') { status = 'MISSING_ENTRY_ID'; break; }
        if (issues[ii].code === 'ENTRY_ID_CONFLICT') { status = 'ENTRY_ID_CONFLICT'; }
      }
    }

    var totalHundredths = 0;
    if (status === 'READY') {
      for (var ui = 0; ui < unbilledRows.length; ui++) {
        totalHundredths += Math.round(unbilledRows[ui].minutes * 100);
      }
    }
    var unbilledMinutes = totalHundredths / 100;
    var unbilledHours = Math.round((unbilledMinutes / 60) * 10000) / 10000;

    return {
      status: status,
      clientName: canonicalClientName,
      unbilledRows: status === 'READY' ? unbilledRows : [],
      excludedBilledRows: excludedBilledRows,
      excludedNonBillableRows: excludedNonBillableRows,
      otherClientCount: otherClientCount,
      unbilledMinutes: unbilledMinutes,
      unbilledHours: unbilledHours,
      formattedUnbilled: formatMinutesHours(unbilledMinutes),
      issues: issues
    };
  }

  function confirmInvoicedEntries(timeEntries, registerEntries, opts) {
    opts = opts || {};
    var invRaw = String(opts.invoiceNumber || '').trim();
    if (!invRaw) {
      return { ok: false, reason: 'MISSING_INVOICE_NUMBER', updatedRegister: (registerEntries || []).slice() };
    }
    var evalRes = evaluateUnbilledHours(timeEntries, registerEntries, { clientName: opts.clientName });
    if (evalRes.status !== 'READY') {
      return { ok: false, reason: evalRes.status, issues: evalRes.issues, updatedRegister: (registerEntries || []).slice() };
    }
    if (evalRes.unbilledRows.length === 0) {
      return { ok: false, reason: 'NO_UNBILLED_ROWS', updatedRegister: (registerEntries || []).slice() };
    }
    var confirmedDate = String(opts.confirmedDate || localIsoDate()).trim();
    var nextReg = (Array.isArray(registerEntries) ? registerEntries : []).map(function (r) {
      return {
        entryId: r.entryId,
        invoiceNumber: r.invoiceNumber,
        clientName: r.clientName || '',
        recordedMinutes: r.recordedMinutes !== undefined && r.recordedMinutes !== null ? r.recordedMinutes : '',
        confirmedDate: r.confirmedDate || ''
      };
    });
    for (var i = 0; i < evalRes.unbilledRows.length; i++) {
      var row = evalRes.unbilledRows[i];
      nextReg.push({
        entryId: row.entryId,
        invoiceNumber: invRaw,
        clientName: evalRes.clientName,
        recordedMinutes: row.minutes,
        confirmedDate: confirmedDate
      });
    }
    return {
      ok: true,
      invoiceNumber: invRaw,
      addedCount: evalRes.unbilledRows.length,
      addedMinutes: evalRes.unbilledMinutes,
      updatedRegister: nextReg
    };
  }

  function serializeRegisterCsv(registerEntries) {
    function csvSafe(v) {
      var s = String(v == null ? '' : v);
      if (/^[=+\-@]/.test(s)) s = "'" + s;
      return '"' + s.replace(/"/g, '""') + '"';
    }
    var lines = ['"EntryID","InvoiceNumber","Client","RecordedMinutes","ConfirmedDate"'];
    var arr = Array.isArray(registerEntries) ? registerEntries : [];
    for (var i = 0; i < arr.length; i++) {
      var r = arr[i];
      var m = (r.recordedMinutes !== undefined && r.recordedMinutes !== null && r.recordedMinutes !== '')
        ? ((Number(r.recordedMinutes) % 1 === 0) ? String(Math.round(Number(r.recordedMinutes))) : Number(r.recordedMinutes).toFixed(2))
        : '';
      lines.push([csvSafe(r.entryId), csvSafe(r.invoiceNumber), csvSafe(r.clientName || ''), csvSafe(m), csvSafe(r.confirmedDate || '')].join(','));
    }
    return lines.join('\r\n');
  }

  // =========================================================================
  // Issue #94: Local Cross-Client Billable Time Overlap Checker (Read-Only)
  // =========================================================================
  var SAMPLE_OVERLAP_WORKED_ROWS = [
    { rowNum: 2, sourceLabel: 'Client A CSV', rowId: 'CL-A-101', clientName: 'Client A (Acme Product Labs)', start: '2026-11-24 09:00', end: '2026-11-24 10:00', description: 'API schema review & webhook mapping', rawBillable: 'YES' },
    { rowNum: 2, sourceLabel: 'Client B CSV', rowId: 'CL-B-204', clientName: 'Client B (Beacon Retail Co.)', start: '2026-11-24 09:45', end: '2026-11-24 10:15', description: 'Urgent checkout hotfix triage call', rawBillable: 'YES' },
    { rowNum: 3, sourceLabel: 'Client A CSV', rowId: 'CL-A-102', clientName: 'Client A (Acme Product Labs)', start: '2026-11-24 10:15', end: '2026-11-24 10:45', description: 'Post-call test harness notes (touches 10:15 boundary)', rawBillable: 'YES' }
  ];

  var SAMPLE_OVERLAP_NESTED_ROWS = [
    { rowNum: 2, sourceLabel: 'Combined CSV', rowId: 'NL-301', clientName: 'Client A (Acme Product Labs)', start: '2026-11-25 13:00', end: '2026-11-25 15:00', description: 'Deep-dive migration pairing', rawBillable: 'YES' },
    { rowNum: 3, sourceLabel: 'Combined CSV', rowId: 'NL-302', clientName: 'Client B (Beacon Retail Co.)', start: '2026-11-25 13:30', end: '2026-11-25 14:00', description: 'Nested 30-min production check', rawBillable: 'YES' },
    { rowNum: 4, sourceLabel: 'Combined CSV', rowId: 'NL-303', clientName: 'Internal Studio', start: '2026-11-25 13:45', end: '2026-11-25 14:15', description: 'Personal reminder note (non-billable)', rawBillable: 'NO' },
    { rowNum: 5, sourceLabel: 'Combined CSV', rowId: 'NL-304', clientName: 'Client A (Acme Product Labs)', start: '2026-11-25 15:00', end: '2026-11-25 15:30', description: 'Adjacent follow-up (touches 15:00 only)', rawBillable: 'YES' }
  ];

  var SAMPLE_OVERLAP_AMBIGUOUS_ROWS = [
    { rowNum: 2, sourceLabel: 'Combined CSV', rowId: 'AMB-401', clientName: 'Client A', start: '2026-11-26 09:00', end: '', rawDurationIgnored: '60', description: 'Missing End timestamp (never guessed from duration)', rawBillable: 'YES' },
    { rowNum: 3, sourceLabel: 'Combined CSV', rowId: 'AMB-402', clientName: 'Client B', start: '03/04/2026 09:30', end: '03/04/2026 10:30', rawDurationIgnored: '60', description: 'Ambiguous slash date MM/DD vs DD/MM', rawBillable: 'YES' },
    { rowNum: 4, sourceLabel: 'Combined CSV', rowId: 'AMB-403', clientName: 'Client A', start: '2026-11-26 11:00', end: '2026-11-26 10:30', rawDurationIgnored: '30', description: 'End earlier than Start', rawBillable: 'YES' },
    { rowNum: 5, sourceLabel: 'Combined CSV', rowId: 'AMB-401', clientName: 'Client B', start: '2026-11-26 14:00', end: '2026-11-26 14:30', rawDurationIgnored: '30', description: 'Duplicate RowID across logs', rawBillable: 'YES' }
  ];

  function pad2Overlap(n) {
    return n < 10 ? ('0' + n) : String(n);
  }

  function isValidCalendarDateOverlap(y, m, d) {
    if (y < 1970 || y > 2100 || m < 1 || m > 12 || d < 1 || d > 31) return false;
    var dt = new Date(Date.UTC(y, m - 1, d));
    return dt.getUTCFullYear() === y && (dt.getUTCMonth() + 1) === m && dt.getUTCDate() === d;
  }

  function parseUnambiguousTimestampOv(rawTs, rawDateCol, allowEndOfDay24) {
    var ts = String(rawTs == null ? '' : rawTs).trim();
    var dtCol = String(rawDateCol == null ? '' : rawDateCol).trim();
    if (!ts) {
      return { ok: false, code: 'MISSING_TIMESTAMP', detail: 'Timestamp is blank (never guessed from duration).' };
    }
    if (/[\/.]/.test(ts.split(/[T\s]/)[0]) || /[\/.]/.test(dtCol)) {
      return { ok: false, code: 'AMBIGUOUS_TIMESTAMP', detail: 'Ambiguous date separator in "' + (ts || dtCol) + '"; use ISO YYYY-MM-DD HH:MM.' };
    }
    if (/\b(?:am|pm)\b/i.test(ts)) {
      return { ok: false, code: 'AMBIGUOUS_TIMESTAMP', detail: '12-hour AM/PM clock in "' + ts + '"; use 24-hour YYYY-MM-DD HH:MM.' };
    }

    var timeOnlyMatch = ts.match(/^(\d{2}):(\d{2})(?::(\d{2}))?$/);
    if (timeOnlyMatch) {
      if (!dtCol) {
        return { ok: false, code: 'AMBIGUOUS_TIMESTAMP', detail: 'Time-only "' + ts + '" has no YYYY-MM-DD date; include full YYYY-MM-DD HH:MM.' };
      }
      var dm = dtCol.match(/^(\d{4})-(\d{2})-(\d{2})$/);
      if (!dm) {
        return { ok: false, code: 'AMBIGUOUS_TIMESTAMP', detail: 'Date column "' + dtCol + '" must be YYYY-MM-DD.' };
      }
      var y1 = parseInt(dm[1], 10), mo1 = parseInt(dm[2], 10), d1 = parseInt(dm[3], 10);
      if (!isValidCalendarDateOverlap(y1, mo1, d1)) {
        return { ok: false, code: 'AMBIGUOUS_TIMESTAMP', detail: 'Invalid calendar date "' + dtCol + '".' };
      }
      var hh1 = parseInt(timeOnlyMatch[1], 10), mm1 = parseInt(timeOnlyMatch[2], 10), ss1 = timeOnlyMatch[3] ? parseInt(timeOnlyMatch[3], 10) : 0;
      if (hh1 === 24 && allowEndOfDay24 && mm1 === 0 && ss1 === 0) {
        return { ok: true, ms: Date.UTC(y1, mo1 - 1, d1, 24, 0, 0), mode: 'NAIVE', canonical: dtCol + ' 24:00' };
      }
      if (hh1 > 23 || mm1 > 59 || ss1 > 59) {
        return { ok: false, code: 'AMBIGUOUS_TIMESTAMP', detail: 'Out-of-range 24h clock in "' + ts + '".' };
      }
      return {
        ok: true,
        ms: Date.UTC(y1, mo1 - 1, d1, hh1, mm1, ss1),
        mode: 'NAIVE',
        canonical: dtCol + ' ' + pad2Overlap(hh1) + ':' + pad2Overlap(mm1) + (ss1 > 0 ? (':' + pad2Overlap(ss1)) : '')
      };
    }

    var fullMatch = ts.match(/^(\d{4})-(\d{2})-(\d{2})[T\s](\d{2}):(\d{2})(?::(\d{2}))?(?:\.\d{1,3})?(Z|([+-])(\d{2}):?(\d{2}))?$/);
    if (!fullMatch) {
      return { ok: false, code: 'AMBIGUOUS_TIMESTAMP', detail: 'Unrecognized or ambiguous timestamp "' + ts + '"; expected YYYY-MM-DD HH:MM.' };
    }
    var y2 = parseInt(fullMatch[1], 10), mo2 = parseInt(fullMatch[2], 10), d2 = parseInt(fullMatch[3], 10);
    if (!isValidCalendarDateOverlap(y2, mo2, d2)) {
      return { ok: false, code: 'AMBIGUOUS_TIMESTAMP', detail: 'Invalid calendar date in "' + ts + '".' };
    }
    if (dtCol && !/^\d{4}-\d{2}-\d{2}$/.test(dtCol)) {
      return { ok: false, code: 'AMBIGUOUS_TIMESTAMP', detail: 'Invalid Date column "' + dtCol + '".' };
    }
    var hh2 = parseInt(fullMatch[4], 10), mm2 = parseInt(fullMatch[5], 10), ss2 = fullMatch[6] ? parseInt(fullMatch[6], 10) : 0;
    var tzToken = fullMatch[7] || '';
    if (hh2 === 24 && allowEndOfDay24 && mm2 === 0 && ss2 === 0 && !tzToken) {
      return { ok: true, ms: Date.UTC(y2, mo2 - 1, d2, 24, 0, 0), mode: 'NAIVE', canonical: fullMatch[1] + '-' + fullMatch[2] + '-' + fullMatch[3] + ' 24:00' };
    }
    if (hh2 > 23 || mm2 > 59 || ss2 > 59) {
      return { ok: false, code: 'AMBIGUOUS_TIMESTAMP', detail: 'Out-of-range 24h time in "' + ts + '".' };
    }
    var baseUtcMs = Date.UTC(y2, mo2 - 1, d2, hh2, mm2, ss2);
    if (!tzToken) {
      return {
        ok: true,
        ms: baseUtcMs,
        mode: 'NAIVE',
        canonical: fullMatch[1] + '-' + fullMatch[2] + '-' + fullMatch[3] + ' ' + pad2Overlap(hh2) + ':' + pad2Overlap(mm2) + (ss2 > 0 ? (':' + pad2Overlap(ss2)) : '')
      };
    }
    var offsetMin = 0;
    if (tzToken !== 'Z') {
      var sign = fullMatch[8] === '-' ? -1 : 1;
      var offH = parseInt(fullMatch[9], 10), offM = parseInt(fullMatch[10], 10);
      if (offH > 14 || offM > 59) {
        return { ok: false, code: 'AMBIGUOUS_TIMESTAMP', detail: 'Invalid UTC offset in "' + ts + '".' };
      }
      offsetMin = sign * (offH * 60 + offM);
    }
    return {
      ok: true,
      ms: baseUtcMs - offsetMin * 60000,
      mode: 'OFFSET',
      canonical: fullMatch[1] + '-' + fullMatch[2] + '-' + fullMatch[3] + ' ' + pad2Overlap(hh2) + ':' + pad2Overlap(mm2) + (ss2 > 0 ? (':' + pad2Overlap(ss2)) : '') + (tzToken === 'Z' ? 'Z' : tzToken)
    };
  }

  function formatUtcNeutralMsOverlap(ms, suffix) {
    var d = new Date(ms);
    var ss = d.getUTCSeconds();
    return d.getUTCFullYear() + '-' + pad2Overlap(d.getUTCMonth() + 1) + '-' + pad2Overlap(d.getUTCDate()) + ' ' +
      pad2Overlap(d.getUTCHours()) + ':' + pad2Overlap(d.getUTCMinutes()) + (ss > 0 ? (':' + pad2Overlap(ss)) : '') + (suffix || '');
  }

  function formatOverlapWindowLabel(startMs, endMs, mode) {
    var sfx = mode === 'OFFSET' ? ' UTC' : '';
    var sFull = formatUtcNeutralMsOverlap(startMs, '');
    var eFull = formatUtcNeutralMsOverlap(endMs, '');
    if (sFull.slice(0, 10) === eFull.slice(0, 10)) {
      return sFull.slice(0, 10) + ' ' + sFull.slice(11) + '\u2013' + eFull.slice(11) + sfx;
    }
    return sFull + '\u2013' + eFull + sfx;
  }

  function parseOverlapLogCsv(csvText, fallbackClientAlias, sourceLabel) {
    var rows = parseCsvRowsRfc4180(csvText);
    if (rows.length < 2) return [];
    var hdr = rows[0].map(function (h) { return String(h || '').toLowerCase().replace(/[^a-z0-9]/g, ''); });
    function col(names) {
      for (var i = 0; i < names.length; i++) {
        var idx = hdr.indexOf(names[i]);
        if (idx !== -1) return idx;
      }
      return -1;
    }
    var cId = col(['rowid', 'entryid', 'id', 'logid', 'timeentryid']);
    var cCli = col(['client', 'clientalias', 'clientname', 'customer', 'account']);
    var cDate = col(['date', 'workdate', 'logdate']);
    var cStart = col(['start', 'starttime', 'starttimestamp', 'startedat', 'begin']);
    var cEnd = col(['end', 'endtime', 'endtimestamp', 'endedat', 'stop', 'finish']);
    var cDesc = col(['description', 'task', 'notes', 'summary', 'memo']);
    var cBill = col(['billable', 'isbillable']);
    var cDur = col(['duration', 'durationminutes', 'minutes', 'hours']);

    var out = [];
    for (var r = 1; r < rows.length; r++) {
      var row = rows[r];
      var cliVal = cCli >= 0 ? (row[cCli] || '') : '';
      if (!cliVal && fallbackClientAlias) cliVal = String(fallbackClientAlias).trim();
      out.push({
        rowNum: r + 1,
        sourceLabel: sourceLabel || '',
        rowId: cId >= 0 ? (row[cId] || '') : '',
        clientName: cliVal,
        date: cDate >= 0 ? (row[cDate] || '') : '',
        start: cStart >= 0 ? (row[cStart] || '') : '',
        end: cEnd >= 0 ? (row[cEnd] || '') : '',
        rawDurationIgnored: cDur >= 0 ? (row[cDur] || '') : '',
        description: cDesc >= 0 ? (row[cDesc] || '') : '',
        rawBillable: cBill >= 0 ? (row[cBill] || '') : 'YES'
      });
    }
    return out;
  }

  function evaluateBillableTimeOverlaps(logRows) {
    var arr = Array.isArray(logRows) ? logRows : [];
    var issues = [];
    var seenIds = {};
    var parsedBillable = [];
    var excludedNonBillable = [];
    var modesSeen = { NAIVE: 0, OFFSET: 0 };

    for (var i = 0; i < arr.length; i++) {
      var r = arr[i] || {};
      var rowLabel = (r.sourceLabel ? (r.sourceLabel + ' ') : '') + 'row ' + (r.rowNum || (i + 2));
      var idRaw = String(r.rowId !== undefined ? r.rowId : (r.entryId || '')).trim();
      var idKey = normalizeEntryIdKey(idRaw);
      var cliRaw = String(r.clientName !== undefined ? r.clientName : (r.client || '')).trim();
      var cliKey = normalizeClientKey(cliRaw);

      if (!idKey) {
        issues.push({ code: 'MISSING_ROW_ID', rowId: '(blank)', detail: 'Log ' + rowLabel + ' has a blank RowID; assign stable IDs before checking overlaps.' });
        continue;
      }
      if (seenIds[idKey]) {
        issues.push({ code: 'DUPLICATE_ROW_ID', rowId: idRaw, detail: 'Duplicate RowID "' + idRaw + '" appears in both ' + seenIds[idKey] + ' and ' + rowLabel + '.' });
        continue;
      }
      seenIds[idKey] = rowLabel;

      if (!cliKey) {
        issues.push({ code: 'MISSING_CLIENT', rowId: idRaw, detail: 'Row "' + idRaw + '" (' + rowLabel + ') has a blank Client alias.' });
        continue;
      }

      var rawBill = r.rawBillable !== undefined ? r.rawBillable : (r.billable !== undefined ? r.billable : 'YES');
      var billFlag = (typeof rawBill === 'boolean') ? rawBill : parseBillableFlag(String(rawBill).trim() || 'YES');
      if (billFlag === null) {
        issues.push({ code: 'INVALID_BILLABLE_FLAG', rowId: idRaw, detail: 'Row "' + idRaw + '" must mark Billable as YES or NO.' });
        continue;
      }

      var pStart = parseUnambiguousTimestampOv(r.start, r.date, false);
      if (!pStart.ok) {
        var durHint = r.rawDurationIgnored ? ' (duration "' + r.rawDurationIgnored + '" is intentionally ignored \u2014 never guessed)' : '';
        issues.push({ code: pStart.code, rowId: idRaw, detail: 'Row "' + idRaw + '" Start: ' + pStart.detail + durHint });
        continue;
      }
      var pEnd = parseUnambiguousTimestampOv(r.end, r.date, true);
      if (!pEnd.ok) {
        var durHint2 = r.rawDurationIgnored ? ' (duration "' + r.rawDurationIgnored + '" is intentionally ignored \u2014 never guessed)' : '';
        issues.push({ code: pEnd.code, rowId: idRaw, detail: 'Row "' + idRaw + '" End: ' + pEnd.detail + durHint2 });
        continue;
      }
      if (pStart.mode !== pEnd.mode) {
        issues.push({ code: 'MIXED_TIMEZONE_AMBIGUITY', rowId: idRaw, detail: 'Row "' + idRaw + '" mixes timezone-offset and naive timestamps.' });
        continue;
      }
      if (pEnd.ms <= pStart.ms) {
        issues.push({ code: 'INVALID_INTERVAL_ORDER', rowId: idRaw, detail: 'Row "' + idRaw + '" End (' + pEnd.canonical + ') must be strictly after Start (' + pStart.canonical + ').' });
        continue;
      }

      if (!billFlag) {
        excludedNonBillable.push({
          rowId: idRaw,
          clientName: cliRaw,
          intervalLabel: formatOverlapWindowLabel(pStart.ms, pEnd.ms, pStart.mode),
          minutes: Math.round(((pEnd.ms - pStart.ms) / 60000) * 100) / 100,
          description: String(r.description || '')
        });
        continue;
      }

      modesSeen[pStart.mode] += 1;
      parsedBillable.push({
        rowId: idRaw,
        clientName: cliRaw,
        clientKey: cliKey,
        startMs: pStart.ms,
        endMs: pEnd.ms,
        mode: pStart.mode,
        intervalLabel: formatOverlapWindowLabel(pStart.ms, pEnd.ms, pStart.mode),
        minutes: Math.round(((pEnd.ms - pStart.ms) / 60000) * 100) / 100,
        description: String(r.description || '')
      });
    }

    if (modesSeen.NAIVE > 0 && modesSeen.OFFSET > 0) {
      issues.push({
        code: 'MIXED_TIMEZONE_AMBIGUITY',
        rowId: '(multiple)',
        detail: 'Some billable rows include UTC offsets while others are timezone-naive; standardize all rows first.'
      });
      return {
        status: 'REVIEW_INPUT_ISSUES',
        checkedBillableCount: parsedBillable.length,
        excludedNonBillableRows: excludedNonBillable,
        touchingBoundaryCount: 0,
        overlaps: [],
        crossClientOverlapCount: 0,
        sameClientOverlapCount: 0,
        unionOverlappedMinutes: 0,
        formattedUnionOverlap: formatMinutesHours(0),
        issues: issues
      };
    }

    var sorted = parsedBillable.slice().sort(function (a, b) {
      if (a.startMs !== b.startMs) return a.startMs - b.startMs;
      if (a.endMs !== b.endMs) return a.endMs - b.endMs;
      return a.rowId < b.rowId ? -1 : (a.rowId > b.rowId ? 1 : 0);
    });

    var overlaps = [];
    var rawOverlapIntervals = [];
    var touchingBoundaryCount = 0;

    for (var aIdx = 0; aIdx < sorted.length; aIdx++) {
      var rowA = sorted[aIdx];
      for (var bIdx = aIdx + 1; bIdx < sorted.length; bIdx++) {
        var rowB = sorted[bIdx];
        if (rowB.startMs > rowA.endMs) break;
        if (rowB.startMs === rowA.endMs) {
          touchingBoundaryCount += 1;
          continue;
        }
        var ovStart = rowA.startMs > rowB.startMs ? rowA.startMs : rowB.startMs;
        var ovEnd = rowA.endMs < rowB.endMs ? rowA.endMs : rowB.endMs;
        if (ovEnd > ovStart) {
          var ovMin = Math.round(((ovEnd - ovStart) / 60000) * 100) / 100;
          var scope = rowA.clientKey !== rowB.clientKey ? 'CROSS_CLIENT' : 'SAME_CLIENT';
          rawOverlapIntervals.push([ovStart, ovEnd]);
          overlaps.push({
            pairIndex: overlaps.length + 1,
            scope: scope,
            sharedWindow: formatOverlapWindowLabel(ovStart, ovEnd, rowA.mode),
            overlapStartMs: ovStart,
            overlapEndMs: ovEnd,
            overlapMinutes: ovMin,
            formattedOverlap: formatMinutesHours(ovMin),
            rowIdA: rowA.rowId,
            clientA: rowA.clientName,
            intervalA: rowA.intervalLabel,
            descriptionA: rowA.description,
            rowIdB: rowB.rowId,
            clientB: rowB.clientName,
            intervalB: rowB.intervalLabel,
            descriptionB: rowB.description
          });
        }
      }
    }

    var unionOverlappedMinutes = 0;
    if (rawOverlapIntervals.length > 0) {
      rawOverlapIntervals.sort(function (x, y) { return x[0] !== y[0] ? (x[0] - y[0]) : (x[1] - y[1]); });
      var curS = rawOverlapIntervals[0][0], curE = rawOverlapIntervals[0][1];
      var unionMs = 0;
      for (var u = 1; u < rawOverlapIntervals.length; u++) {
        var nxt = rawOverlapIntervals[u];
        if (nxt[0] <= curE) {
          if (nxt[1] > curE) curE = nxt[1];
        } else {
          unionMs += (curE - curS);
          curS = nxt[0];
          curE = nxt[1];
        }
      }
      unionMs += (curE - curS);
      unionOverlappedMinutes = Math.round((unionMs / 60000) * 100) / 100;
    }

    var crossCount = 0, sameCount = 0;
    for (var oi = 0; oi < overlaps.length; oi++) {
      if (overlaps[oi].scope === 'CROSS_CLIENT') crossCount += 1;
      else sameCount += 1;
    }

    var status = 'CLEAN_NO_OVERLAPS';
    if (issues.length > 0) status = 'REVIEW_INPUT_ISSUES';
    else if (overlaps.length > 0) status = 'OVERLAPS_FOUND';

    return {
      status: status,
      checkedBillableCount: sorted.length,
      excludedNonBillableRows: excludedNonBillable,
      touchingBoundaryCount: touchingBoundaryCount,
      overlaps: overlaps,
      crossClientOverlapCount: crossCount,
      sameClientOverlapCount: sameCount,
      unionOverlappedMinutes: unionOverlappedMinutes,
      formattedUnionOverlap: formatMinutesHours(unionOverlappedMinutes),
      issues: issues
    };
  }

  function serializeOverlapReportCsv(evalRes) {
    function csvSafeOv(v) {
      var s = String(v == null ? '' : v);
      if (/^[=+\-@]/.test(s)) s = "'" + s;
      return '"' + s.replace(/"/g, '""') + '"';
    }
    var res = evalRes || {};
    var lines = ['"OverlapScope","SharedWindow","OverlapMinutes","RowID_1","Client_1","Interval_1","RowID_2","Client_2","Interval_2","ReviewNote"'];
    var ovs = Array.isArray(res.overlaps) ? res.overlaps : [];
    for (var i = 0; i < ovs.length; i++) {
      var o = ovs[i];
      var mStr = (o.overlapMinutes % 1 === 0) ? String(Math.round(o.overlapMinutes)) : o.overlapMinutes.toFixed(2);
      lines.push([
        csvSafeOv(o.scope),
        csvSafeOv(o.sharedWindow),
        csvSafeOv(mStr),
        csvSafeOv(o.rowIdA),
        csvSafeOv(o.clientA),
        csvSafeOv(o.intervalA),
        csvSafeOv(o.rowIdB),
        csvSafeOv(o.clientB),
        csvSafeOv(o.intervalB),
        csvSafeOv('Review-only flag; source logs unchanged')
      ].join(','));
    }
    return lines.join('\r\n');
  }

  // =========================================================================
  // Issue #98: Fixed-Quote Progress Invoice Allowance Checker (Read-Only)
  // =========================================================================
  var SAMPLE_PROGRESS_QUOTE = [
    { rowNum: 2, quoteId: 'Q-2026-040', lineId: 'L-DESIGN', deliverable: 'UI/UX Design & Component System', currency: 'USD', preTaxAmount: '600.00', taxBasis: 'PRE_TAX' },
    { rowNum: 3, quoteId: 'Q-2026-040', lineId: 'L-BUILD', deliverable: 'Frontend & API Implementation', currency: 'USD', preTaxAmount: '400.00', taxBasis: 'PRE_TAX' }
  ];

  var SAMPLE_PROGRESS_HISTORY = [
    { rowNum: 2, docId: 'INV-2026-101', quoteId: 'Q-2026-040', lineId: 'L-DESIGN', status: 'UNPAID', currency: 'USD', preTaxAmount: '500.00', taxBasis: 'PRE_TAX', note: 'Sent Stage 1 invoice (unpaid still consumes $500 design allowance)' },
    { rowNum: 3, docId: 'DRF-2026-099', quoteId: 'Q-2026-040', lineId: 'L-BUILD', status: 'DRAFT', currency: 'USD', preTaxAmount: '120.00', taxBasis: 'PRE_TAX', note: 'Unsent internal scratch draft (excluded — drafts do not consume allowance)' }
  ];

  var SAMPLE_PROGRESS_DRAFT_OVER = [
    { rowNum: 2, docId: 'DRAFT-2026-102', quoteId: 'Q-2026-040', lineId: 'L-DESIGN', status: 'PROPOSED_DRAFT', currency: 'USD', preTaxAmount: '150.00', taxBasis: 'PRE_TAX', note: 'Stage 2 design wrap-up (exceeds $100 remaining design allowance by $50)' },
    { rowNum: 3, docId: 'DRAFT-2026-102', quoteId: 'Q-2026-040', lineId: 'L-BUILD', status: 'PROPOSED_DRAFT', currency: 'USD', preTaxAmount: '200.00', taxBasis: 'PRE_TAX', note: 'Stage 2 frontend build milestone (within $400 build allowance)' }
  ];

  var SAMPLE_PROGRESS_DRAFT_CLEAN = [
    { rowNum: 2, docId: 'DRAFT-2026-102B', quoteId: 'Q-2026-040', lineId: 'L-DESIGN', status: 'PROPOSED_DRAFT', currency: 'USD', preTaxAmount: '100.00', taxBasis: 'PRE_TAX', note: 'Final remaining $100 of design allowance' },
    { rowNum: 3, docId: 'DRAFT-2026-102B', quoteId: 'Q-2026-040', lineId: 'L-BUILD', status: 'PROPOSED_DRAFT', currency: 'USD', preTaxAmount: '250.00', taxBasis: 'PRE_TAX', note: '62.5% frontend milestone ($150 build allowance remains)' }
  ];

  var SAMPLE_PROGRESS_HOLD_HISTORY = [
    { rowNum: 2, docId: 'INV-2026-101', quoteId: 'Q-2026-040', lineId: 'L-DESIGN', status: 'PAID', currency: 'USD', preTaxAmount: '300.00', taxBasis: 'PRE_TAX', note: 'Valid paid kickoff invoice' },
    { rowNum: 3, docId: 'CN-2026-004', quoteId: 'Q-2026-040', lineId: 'L-DESIGN', status: 'CREDIT_NOTE', currency: 'USD', preTaxAmount: '-50.00', taxBasis: 'PRE_TAX', note: 'Credit note — hold for review' },
    { rowNum: 4, docId: 'INV-2026-105', quoteId: 'Q-2026-040-REV2', lineId: 'L-BUILD', status: 'SENT', currency: 'USD', preTaxAmount: '150.00', taxBasis: 'PRE_TAX', note: 'References revised quote Q-2026-040-REV2' },
    { rowNum: 5, docId: 'INV-2026-106', quoteId: 'Q-2026-040', lineId: 'L-HOSTING', status: 'UNPAID', currency: 'USD', preTaxAmount: '80.00', taxBasis: 'PRE_TAX', note: 'Unmapped LineID L-HOSTING' }
  ];

  var PQ_ISSUED_STATUSES = { SENT: true, UNPAID: true, SENT_UNPAID: true, PAID: true, PARTIAL: true, PARTIALLY_PAID: true, ISSUED: true, OVERDUE: true, OPEN: true };
  var PQ_EXCLUDED_DRAFT_OR_VOID_STATUSES = { DRAFT: true, UNSENT: true, UNSENT_DRAFT: true, SAVED_DRAFT: true, VOID: true, VOIDED: true, CANCELLED: true, CANCELED: true };
  var PQ_PROPOSED_DRAFT_STATUSES = { PROPOSED: true, PROPOSED_DRAFT: true, NEXT_DRAFT: true };
  var PQ_CREDIT_STATUSES = { CREDIT: true, CREDIT_NOTE: true, CREDIT_MEMO: true, REFUND: true, REBATE: true, CN: true };
  var PQ_CHANGED_QUOTE_STATUSES = { CHANGE_ORDER: true, REVISED_QUOTE: true, SUPERSEDED: true, AMENDED_QUOTE: true };

  function normIdPq(s) { return String(s == null ? '' : s).trim().replace(/\s+/g, ' ').toUpperCase(); }
  function normCurPq(s) { return String(s == null ? '' : s).trim().toUpperCase(); }
  function normStatusPq(s) { return String(s == null ? '' : s).trim().toUpperCase().replace(/[\s\-]+/g, '_'); }

  function normTaxBasisPq(s) {
    var v = String(s == null ? '' : s).trim().toUpperCase().replace(/[\s\-]+/g, '_');
    if (!v || v === 'PRE_TAX' || v === 'PRETAX' || v === 'EX_TAX' || v === 'NET' || v === 'EXCLUSIVE' || v === 'NO' || v === 'FALSE') return 'PRE_TAX';
    if (v === 'TAX_INCLUDED' || v === 'INC_TAX' || v === 'GROSS' || v === 'INCLUSIVE' || v === 'WITH_TAX' || v === 'YES' || v === 'TRUE') return 'TAX_INCLUDED';
    return 'AMBIGUOUS_TAX_BASIS';
  }

  function parseMinorAmountPq(raw, currencyCode) {
    var cur = CURRENCIES[currencyCode] || { decimals: 2 };
    var dec = cur.decimals;
    if (raw === null || raw === undefined || String(raw).trim() === '') {
      return { ok: false, reason: 'Amount is blank.' };
    }
    var clean = String(raw).trim().replace(/[,$\u20ac\u00a3\u00a5\s]/g, '').replace(/^(?:CA|A)/i, '');
    if (!/^[+-]?\d+(?:\.\d+)?$/.test(clean)) {
      return { ok: false, reason: 'Invalid numeric amount "' + String(raw).trim() + '".' };
    }
    var neg = clean.charAt(0) === '-';
    var unsigned = clean.replace(/^[+-]/, '');
    var parts = unsigned.split('.');
    var frac = parts[1] || '';
    if (frac.length > dec) {
      return { ok: false, reason: 'Amount "' + String(raw).trim() + '" has more than ' + dec + ' decimal place(s) for ' + currencyCode + '.' };
    }
    var scale = dec === 0 ? 1 : 100;
    while (frac.length < dec) frac += '0';
    var minor = parseInt(parts[0], 10) * scale + (dec > 0 ? parseInt(frac, 10) : 0);
    if (!isFinite(minor)) return { ok: false, reason: 'Amount overflow in "' + String(raw).trim() + '".' };
    return { ok: true, minor: neg ? -minor : minor, negative: neg && minor > 0 };
  }

  function fmtPlainMinorPq(minor, currencyCode) {
    var cur = CURRENCIES[currencyCode] || { decimals: 2 };
    var sign = minor < 0 ? '-' : '';
    var abs = Math.abs(Math.round(minor));
    if (cur.decimals === 0) return sign + String(abs);
    var whole = Math.floor(abs / 100);
    var cents = abs % 100;
    return sign + String(whole) + '.' + (cents < 10 ? '0' + cents : String(cents));
  }

  function fmtDisplayMinorPq(minor, currencyCode) {
    return formatMoney(fromMinorUnits(minor, currencyCode), currencyCode);
  }

  function mapHeaderIdxPq(hdrRow) {
    var map = {};
    for (var i = 0; i < hdrRow.length; i++) {
      var k = String(hdrRow[i] || '').trim().toLowerCase().replace(/[\s_\-]+/g, '');
      map[k] = i;
    }
    return map;
  }

  function pickColPq(row, hmap, candidates, fallbackIdx) {
    for (var i = 0; i < candidates.length; i++) {
      var key = candidates[i];
      if (Object.prototype.hasOwnProperty.call(hmap, key)) {
        var idx = hmap[key];
        return idx < row.length ? String(row[idx] || '').trim() : '';
      }
    }
    if (fallbackIdx !== undefined && fallbackIdx !== null && fallbackIdx < row.length) {
      return String(row[fallbackIdx] || '').trim();
    }
    return '';
  }

  function parseAcceptedQuoteCsvPq(csvText) {
    var raw = parseCsvRows(String(csvText || '').replace(/^\uFEFF/, ''));
    if (raw.length === 0) return [];
    var hmap = mapHeaderIdxPq(raw[0]);
    var hasHeader = Object.prototype.hasOwnProperty.call(hmap, 'lineid') ||
      Object.prototype.hasOwnProperty.call(hmap, 'quoteid') ||
      Object.prototype.hasOwnProperty.call(hmap, 'deliverable') ||
      Object.prototype.hasOwnProperty.call(hmap, 'pretaxamount');
    var startIdx = hasHeader ? 1 : 0;
    var out = [];
    for (var r = startIdx; r < raw.length; r++) {
      var row = raw[r];
      out.push({
        rowNum: r + 1,
        quoteId: hasHeader ? pickColPq(row, hmap, ['quoteid', 'quote', 'acceptedquoteid'], 0) : String(row[0] || '').trim(),
        lineId: hasHeader ? pickColPq(row, hmap, ['lineid', 'quotelineid', 'deliverableid', 'id'], 1) : String(row[1] || '').trim(),
        deliverable: hasHeader ? pickColPq(row, hmap, ['deliverable', 'description', 'item', 'line'], 2) : String(row[2] || '').trim(),
        currency: hasHeader ? pickColPq(row, hmap, ['currency', 'curr'], 3) : String(row[3] || '').trim(),
        preTaxAmount: hasHeader ? pickColPq(row, hmap, ['pretaxamount', 'quotedpretaxamount', 'amount', 'quotedamount'], 4) : String(row[4] || '').trim(),
        taxBasis: hasHeader ? pickColPq(row, hmap, ['taxbasis', 'taxincluded', 'taxmode'], null) : String(row[5] || '').trim(),
        quoteStatus: hasHeader ? pickColPq(row, hmap, ['quotestatus', 'status', 'version'], null) : ''
      });
    }
    return out;
  }

  function parseProgressInvoiceCsvPq(csvText, defaultRole) {
    var raw = parseCsvRows(String(csvText || '').replace(/^\uFEFF/, ''));
    if (raw.length === 0) return [];
    var hmap = mapHeaderIdxPq(raw[0]);
    var hasHeader = Object.prototype.hasOwnProperty.call(hmap, 'lineid') ||
      Object.prototype.hasOwnProperty.call(hmap, 'invoiceid') ||
      Object.prototype.hasOwnProperty.call(hmap, 'draftid') ||
      Object.prototype.hasOwnProperty.call(hmap, 'status') ||
      Object.prototype.hasOwnProperty.call(hmap, 'pretaxamount');
    var startIdx = hasHeader ? 1 : 0;
    var isDraftFeed = defaultRole === 'PROPOSED_DRAFT';
    var out = [];
    for (var r = startIdx; r < raw.length; r++) {
      var row = raw[r];
      if (hasHeader) {
        var rawStatus = pickColPq(row, hmap, ['status', 'invoicestatus', 'state'], null);
        out.push({
          rowNum: r + 1,
          docId: pickColPq(row, hmap, ['invoiceid', 'draftid', 'docid', 'invoicenumber', 'id'], 0),
          quoteId: pickColPq(row, hmap, ['quoteid', 'quote', 'acceptedquoteid'], 1),
          lineId: pickColPq(row, hmap, ['lineid', 'quotelineid', 'deliverableid'], 2),
          status: rawStatus || (isDraftFeed ? 'PROPOSED_DRAFT' : ''),
          currency: pickColPq(row, hmap, ['currency', 'curr'], isDraftFeed ? 3 : 4),
          preTaxAmount: pickColPq(row, hmap, ['pretaxamount', 'amount', 'lineamount'], isDraftFeed ? 4 : 5),
          taxBasis: pickColPq(row, hmap, ['taxbasis', 'taxincluded', 'taxmode'], null),
          note: pickColPq(row, hmap, ['note', 'description', 'memo'], null)
        });
      } else if (isDraftFeed) {
        out.push({
          rowNum: r + 1,
          docId: String(row[0] || '').trim(),
          quoteId: String(row[1] || '').trim(),
          lineId: String(row[2] || '').trim(),
          status: 'PROPOSED_DRAFT',
          currency: String(row[3] || '').trim(),
          preTaxAmount: String(row[4] || '').trim(),
          taxBasis: String(row[5] || '').trim(),
          note: String(row[6] || '').trim()
        });
      } else {
        out.push({
          rowNum: r + 1,
          docId: String(row[0] || '').trim(),
          quoteId: String(row[1] || '').trim(),
          lineId: String(row[2] || '').trim(),
          status: String(row[3] || '').trim(),
          currency: String(row[4] || '').trim(),
          preTaxAmount: String(row[5] || '').trim(),
          taxBasis: String(row[6] || '').trim(),
          note: String(row[7] || '').trim()
        });
      }
    }
    return out;
  }

  function evaluateProgressQuoteAllowance(quoteInput, historyInput, proposedDraftInput) {
    var qRows = Array.isArray(quoteInput) ? quoteInput : [];
    var hRows = Array.isArray(historyInput) ? historyInput : [];
    var dRows = Array.isArray(proposedDraftInput) ? proposedDraftInput : [];

    var reviewIssues = [];
    var quoteIdsSeen = {};
    var currenciesSeen = {};
    var quoteLineOrder = [];
    var quoteLineMap = {};

    if (qRows.length === 0) {
      reviewIssues.push({ code: 'EMPTY_ACCEPTED_QUOTE', refId: '(quote)', detail: 'Provide one accepted fixed-price quote with stable LineIDs and pre-tax amounts.' });
    }

    for (var qi = 0; qi < qRows.length; qi++) {
      var qr = qRows[qi] || {};
      var qLabel = 'Quote Row ' + (qr.rowNum !== undefined ? qr.rowNum : (qi + 1));
      var qIdRaw = String(qr.quoteId == null ? '' : qr.quoteId).trim();
      var qIdKey = normIdPq(qIdRaw);
      var lIdRaw = String(qr.lineId == null ? '' : qr.lineId).trim();
      var lIdKey = normIdPq(lIdRaw);
      var delivRaw = String(qr.deliverable == null ? '' : qr.deliverable).trim() || lIdRaw || ('Line ' + (qi + 1));
      var curCode = normCurPq(qr.currency);
      var qStat = normStatusPq(qr.quoteStatus || '');

      if (!qIdKey) {
        reviewIssues.push({ code: 'MISSING_QUOTE_ID', refId: qLabel, detail: qLabel + ' is missing QuoteID.' });
        continue;
      }
      quoteIdsSeen[qIdKey] = qIdRaw;

      if (qStat && PQ_CHANGED_QUOTE_STATUSES[qStat]) {
        reviewIssues.push({ code: 'CHANGED_OR_MULTIPLE_QUOTES', refId: qIdRaw, detail: qLabel + ' is marked "' + qr.quoteStatus + '" — changed quotes go to manual review.' });
        continue;
      }
      if (!lIdKey) {
        reviewIssues.push({ code: 'MISSING_OR_UNMAPPED_LINE_ID', refId: qLabel, detail: qLabel + ' has a blank LineID.' });
        continue;
      }
      if (quoteLineMap[lIdKey]) {
        reviewIssues.push({ code: 'CHANGED_OR_MULTIPLE_QUOTES', refId: lIdRaw, detail: 'Duplicate LineID "' + lIdRaw + '" appears multiple times in the quote table.' });
        continue;
      }
      if (!curCode || !CURRENCIES[curCode]) {
        reviewIssues.push({ code: 'MIXED_OR_MISSING_CURRENCY', refId: lIdRaw, detail: qLabel + ' (' + lIdRaw + ') must specify a supported currency.' });
        continue;
      }
      currenciesSeen[curCode] = true;

      if (normTaxBasisPq(qr.taxBasis) !== 'PRE_TAX') {
        reviewIssues.push({ code: 'NON_PRE_TAX_OR_INVALID_AMOUNT', refId: lIdRaw, detail: qLabel + ' (' + lIdRaw + ') must use pre-tax amounts only.' });
        continue;
      }
      var parsedQ = parseMinorAmountPq(qr.preTaxAmount, curCode);
      if (!parsedQ.ok || parsedQ.minor < 0) {
        reviewIssues.push({ code: 'NON_PRE_TAX_OR_INVALID_AMOUNT', refId: lIdRaw, detail: qLabel + ' (' + lIdRaw + '): ' + (parsedQ.ok ? 'Negative quote line requires review.' : parsedQ.reason) });
        continue;
      }

      quoteLineOrder.push(lIdKey);
      quoteLineMap[lIdKey] = {
        quoteId: qIdRaw,
        lineId: lIdRaw,
        lineKey: lIdKey,
        deliverable: delivRaw,
        currency: curCode,
        quotedMinor: parsedQ.minor,
        issuedConsumedMinor: 0,
        proposedDraftMinor: 0,
        issuedDocIds: [],
        proposedDocIds: []
      };
    }

    var quoteIdKeys = Object.keys(quoteIdsSeen);
    var acceptedQuoteKey = quoteIdKeys.length === 1 ? quoteIdKeys[0] : '';
    var acceptedQuoteId = acceptedQuoteKey ? quoteIdsSeen[acceptedQuoteKey] : (quoteIdKeys.length > 1 ? '(multiple)' : '');
    if (quoteIdKeys.length > 1) {
      reviewIssues.push({ code: 'CHANGED_OR_MULTIPLE_QUOTES', refId: quoteIdKeys.join(', '), detail: 'Quote input mixes ' + quoteIdKeys.length + ' QuoteIDs; check one accepted quote at a time.' });
    }

    var curKeysInitial = Object.keys(currenciesSeen);
    var primaryCurrency = curKeysInitial.length === 1 ? curKeysInitial[0] : (curKeysInitial[0] || 'USD');
    var excludedDraftOrVoidRows = [];
    var issuedConsumedRows = [];
    var proposedCheckedRows = [];

    function inspectInvoiceRow(ir, feedName, forceProposed) {
      var rowObj = ir || {};
      var docRaw = String(rowObj.docId == null ? '' : rowObj.docId).trim();
      var rLabel = docRaw || (feedName + ' Row ' + (rowObj.rowNum !== undefined ? rowObj.rowNum : '?'));
      if (!docRaw) {
        reviewIssues.push({ code: 'MISSING_DOCUMENT_ID', refId: rLabel, detail: rLabel + ' has a blank InvoiceID / DraftID.' });
        return;
      }
      var stKey = forceProposed ? normStatusPq(rowObj.status || 'PROPOSED_DRAFT') : normStatusPq(rowObj.status);
      if (PQ_CREDIT_STATUSES[stKey]) {
        reviewIssues.push({ code: 'CREDIT_NOTE_REQUIRES_REVIEW', refId: docRaw, detail: 'Row "' + docRaw + '" is marked "' + (rowObj.status || stKey) + '" — credit notes go to manual review rather than being guessed.' });
        return;
      }
      if (PQ_CHANGED_QUOTE_STATUSES[stKey]) {
        reviewIssues.push({ code: 'CHANGED_OR_MULTIPLE_QUOTES', refId: docRaw, detail: 'Row "' + docRaw + '" is marked "' + (rowObj.status || stKey) + '" — changed quotes go to manual review.' });
        return;
      }
      var isIssued = !!PQ_ISSUED_STATUSES[stKey];
      var isExcludedDraft = !!PQ_EXCLUDED_DRAFT_OR_VOID_STATUSES[stKey];
      var isProposed = forceProposed ? (!isExcludedDraft && !isIssued && (!stKey || !!PQ_PROPOSED_DRAFT_STATUSES[stKey])) : !!PQ_PROPOSED_DRAFT_STATUSES[stKey];
      if (!isIssued && !isExcludedDraft && !isProposed) {
        reviewIssues.push({ code: 'AMBIGUOUS_INVOICE_STATUS', refId: docRaw, detail: 'Row "' + docRaw + '" has unrecognized Status "' + String(rowObj.status || '') + '".' });
        return;
      }

      var rowQRaw = String(rowObj.quoteId == null ? '' : rowObj.quoteId).trim();
      var rowQKey = normIdPq(rowQRaw);
      if (!rowQKey) {
        reviewIssues.push({ code: 'CHANGED_OR_MULTIPLE_QUOTES', refId: docRaw, detail: 'Row "' + docRaw + '" has a blank QuoteID; link every progress row to the accepted QuoteID.' });
        return;
      }
      if (acceptedQuoteKey && rowQKey !== acceptedQuoteKey) {
        reviewIssues.push({ code: 'CHANGED_OR_MULTIPLE_QUOTES', refId: docRaw, detail: 'Row "' + docRaw + '" references QuoteID "' + rowQRaw + '", differing from accepted quote "' + acceptedQuoteId + '".' });
        return;
      }

      var rowCur = normCurPq(rowObj.currency);
      if (!rowCur || !CURRENCIES[rowCur]) {
        reviewIssues.push({ code: 'MIXED_OR_MISSING_CURRENCY', refId: docRaw, detail: 'Row "' + docRaw + '" is missing a valid currency code.' });
        return;
      }
      currenciesSeen[rowCur] = true;

      if (normTaxBasisPq(rowObj.taxBasis) !== 'PRE_TAX') {
        reviewIssues.push({ code: 'NON_PRE_TAX_OR_INVALID_AMOUNT', refId: docRaw, detail: 'Row "' + docRaw + '" is not pre-tax.' });
        return;
      }
      var parsedAmt = parseMinorAmountPq(rowObj.preTaxAmount, rowCur);
      if (!parsedAmt.ok) {
        reviewIssues.push({ code: 'NON_PRE_TAX_OR_INVALID_AMOUNT', refId: docRaw, detail: 'Row "' + docRaw + '": ' + parsedAmt.reason });
        return;
      }
      if (parsedAmt.negative || parsedAmt.minor < 0) {
        reviewIssues.push({ code: 'CREDIT_NOTE_REQUIRES_REVIEW', refId: docRaw, detail: 'Row "' + docRaw + '" has a negative amount — credit notes/deductions go to manual review.' });
        return;
      }

      var rowLineRaw = String(rowObj.lineId == null ? '' : rowObj.lineId).trim();
      var rowLineKey = normIdPq(rowLineRaw);
      if (isExcludedDraft) {
        excludedDraftOrVoidRows.push({
          docId: docRaw,
          quoteId: rowQRaw,
          lineId: rowLineRaw || '(unmapped)',
          status: stKey,
          currency: rowCur,
          amountMinor: parsedAmt.minor,
          formattedAmount: fmtDisplayMinorPq(parsedAmt.minor, rowCur),
          note: String(rowObj.note || '')
        });
        return;
      }
      if (!rowLineKey || !quoteLineMap[rowLineKey]) {
        reviewIssues.push({
          code: 'MISSING_OR_UNMAPPED_LINE_ID',
          refId: docRaw,
          detail: 'Row "' + docRaw + '" has ' + (rowLineKey ? ('unmapped LineID "' + rowLineRaw + '"') : 'a blank LineID') + '; map it explicitly before billing.'
        });
        return;
      }

      var targetLine = quoteLineMap[rowLineKey];
      if (isIssued) {
        targetLine.issuedConsumedMinor += parsedAmt.minor;
        if (targetLine.issuedDocIds.indexOf(docRaw) === -1) targetLine.issuedDocIds.push(docRaw);
        issuedConsumedRows.push({ docId: docRaw, lineId: targetLine.lineId, status: stKey, amountMinor: parsedAmt.minor, formattedAmount: fmtDisplayMinorPq(parsedAmt.minor, rowCur), note: String(rowObj.note || '') });
      } else if (isProposed) {
        targetLine.proposedDraftMinor += parsedAmt.minor;
        if (targetLine.proposedDocIds.indexOf(docRaw) === -1) targetLine.proposedDocIds.push(docRaw);
        proposedCheckedRows.push({ docId: docRaw, lineId: targetLine.lineId, status: stKey || 'PROPOSED_DRAFT', amountMinor: parsedAmt.minor, formattedAmount: fmtDisplayMinorPq(parsedAmt.minor, rowCur), note: String(rowObj.note || '') });
      }
    }

    for (var hi = 0; hi < hRows.length; hi++) inspectInvoiceRow(hRows[hi], 'History', false);
    for (var di = 0; di < dRows.length; di++) inspectInvoiceRow(dRows[di], 'Proposed Draft', true);

    var allCurKeys = Object.keys(currenciesSeen);
    if (allCurKeys.length > 1) {
      reviewIssues.push({ code: 'MIXED_OR_MISSING_CURRENCY', refId: allCurKeys.join(', '), detail: 'Rows mix multiple currencies (' + allCurKeys.join(', ') + ').' });
    }
    if (allCurKeys.length === 1) primaryCurrency = allCurKeys[0];

    var lineResults = [];
    var totalQuotedMinor = 0;
    var totalIssuedConsumedMinor = 0;
    var totalAvailableBeforeDraftMinor = 0;
    var totalProposedDraftMinor = 0;
    var totalRemainingAfterDraftMinor = 0;
    var totalOverbilledMinor = 0;
    var overbilledLineCount = 0;

    for (var li = 0; li < quoteLineOrder.length; li++) {
      var item = quoteLineMap[quoteLineOrder[li]];
      var rawAvailBefore = item.quotedMinor - item.issuedConsumedMinor;
      var priorExcessMinor = rawAvailBefore < 0 ? (-rawAvailBefore) : 0;
      var availBeforeMinor = rawAvailBefore > 0 ? rawAvailBefore : 0;
      var cumulativeAfterDraftMinor = item.issuedConsumedMinor + item.proposedDraftMinor;
      var rawAfter = item.quotedMinor - cumulativeAfterDraftMinor;
      var remainingAfterDraftMinor = rawAfter > 0 ? rawAfter : 0;
      var overbilledExcessMinor = rawAfter < 0 ? (-rawAfter) : 0;

      var verdict = 'WITHIN_ALLOWANCE';
      if (overbilledExcessMinor > 0) {
        verdict = priorExcessMinor > 0 && item.proposedDraftMinor === 0 ? 'PRIOR_ALREADY_OVER_QUOTE_LINE' : 'OVER_QUOTE_LINE';
        overbilledLineCount += 1;
      }

      totalQuotedMinor += item.quotedMinor;
      totalIssuedConsumedMinor += item.issuedConsumedMinor;
      totalAvailableBeforeDraftMinor += availBeforeMinor;
      totalProposedDraftMinor += item.proposedDraftMinor;
      totalRemainingAfterDraftMinor += remainingAfterDraftMinor;
      totalOverbilledMinor += overbilledExcessMinor;

      lineResults.push({
        quoteId: item.quoteId,
        lineId: item.lineId,
        deliverable: item.deliverable,
        currency: primaryCurrency,
        quotedMinor: item.quotedMinor,
        issuedConsumedMinor: item.issuedConsumedMinor,
        priorExcessMinor: priorExcessMinor,
        availableBeforeDraftMinor: availBeforeMinor,
        proposedDraftMinor: item.proposedDraftMinor,
        cumulativeAfterDraftMinor: cumulativeAfterDraftMinor,
        remainingAfterDraftMinor: remainingAfterDraftMinor,
        overbilledExcessMinor: overbilledExcessMinor,
        formattedQuoted: fmtDisplayMinorPq(item.quotedMinor, primaryCurrency),
        formattedIssuedConsumed: fmtDisplayMinorPq(item.issuedConsumedMinor, primaryCurrency),
        formattedAvailableBeforeDraft: fmtDisplayMinorPq(availBeforeMinor, primaryCurrency),
        formattedProposedDraft: fmtDisplayMinorPq(item.proposedDraftMinor, primaryCurrency),
        formattedRemainingAfterDraft: fmtDisplayMinorPq(remainingAfterDraftMinor, primaryCurrency),
        formattedOverbilledExcess: fmtDisplayMinorPq(overbilledExcessMinor, primaryCurrency),
        plainQuoted: fmtPlainMinorPq(item.quotedMinor, primaryCurrency),
        plainIssuedConsumed: fmtPlainMinorPq(item.issuedConsumedMinor, primaryCurrency),
        plainAvailableBeforeDraft: fmtPlainMinorPq(availBeforeMinor, primaryCurrency),
        plainProposedDraft: fmtPlainMinorPq(item.proposedDraftMinor, primaryCurrency),
        plainRemainingAfterDraft: fmtPlainMinorPq(remainingAfterDraftMinor, primaryCurrency),
        plainOverbilledExcess: fmtPlainMinorPq(overbilledExcessMinor, primaryCurrency),
        issuedDocIds: item.issuedDocIds.slice(),
        proposedDocIds: item.proposedDocIds.slice(),
        verdict: verdict
      });
    }

    var projectCumulativeAfterDraftMinor = totalIssuedConsumedMinor + totalProposedDraftMinor;
    var projectHeadroomMinor = totalQuotedMinor - projectCumulativeAfterDraftMinor;
    var projectMasksLineOverage = overbilledLineCount > 0 && projectCumulativeAfterDraftMinor <= totalQuotedMinor;

    var status = 'READY_WITHIN_ALLOWANCE';
    if (reviewIssues.length > 0) status = 'HOLD_FOR_REVIEW';
    else if (overbilledLineCount > 0) status = 'OVERBILLED_LINES_FLAGGED';

    return {
      status: status,
      quoteId: acceptedQuoteId,
      currency: primaryCurrency,
      lineResults: lineResults,
      issuedConsumedRows: issuedConsumedRows,
      proposedCheckedRows: proposedCheckedRows,
      excludedDraftOrVoidRows: excludedDraftOrVoidRows,
      reviewIssues: reviewIssues,
      overbilledLineCount: overbilledLineCount,
      totalQuotedMinor: totalQuotedMinor,
      totalIssuedConsumedMinor: totalIssuedConsumedMinor,
      totalAvailableBeforeDraftMinor: totalAvailableBeforeDraftMinor,
      totalProposedDraftMinor: totalProposedDraftMinor,
      projectCumulativeAfterDraftMinor: projectCumulativeAfterDraftMinor,
      projectHeadroomMinor: projectHeadroomMinor,
      totalRemainingAfterDraftMinor: totalRemainingAfterDraftMinor,
      totalOverbilledMinor: totalOverbilledMinor,
      projectMasksLineOverage: projectMasksLineOverage,
      formattedTotalQuoted: fmtDisplayMinorPq(totalQuotedMinor, primaryCurrency),
      formattedTotalIssuedConsumed: fmtDisplayMinorPq(totalIssuedConsumedMinor, primaryCurrency),
      formattedTotalAvailableBeforeDraft: fmtDisplayMinorPq(totalAvailableBeforeDraftMinor, primaryCurrency),
      formattedTotalProposedDraft: fmtDisplayMinorPq(totalProposedDraftMinor, primaryCurrency),
      formattedProjectCumulativeAfterDraft: fmtDisplayMinorPq(projectCumulativeAfterDraftMinor, primaryCurrency),
      formattedTotalRemainingAfterDraft: fmtDisplayMinorPq(totalRemainingAfterDraftMinor, primaryCurrency),
      formattedTotalOverbilled: fmtDisplayMinorPq(totalOverbilledMinor, primaryCurrency)
    };
  }

  function serializeProgressCheckCsv(evalRes) {
    function csvCellPq(val) {
      var s = String(val == null ? '' : val);
      if (/^[=+\-@]/.test(s)) s = "'" + s;
      return '"' + s.replace(/"/g, '""') + '"';
    }
    var res = evalRes || {};
    var lines = [[
      'QuoteID', 'LineID', 'Deliverable', 'Currency',
      'QuotedPreTax', 'IssuedConsumedPreTax', 'AvailableBeforeDraftPreTax',
      'ProposedDraftPreTax', 'RemainingAfterDraftPreTax', 'OverbilledExcessPreTax', 'LineVerdict'
    ].map(csvCellPq).join(',')];
    var rows = Array.isArray(res.lineResults) ? res.lineResults : [];
    for (var i = 0; i < rows.length; i++) {
      var lr = rows[i];
      var rowVerdict = res.status === 'HOLD_FOR_REVIEW' ? ('HOLD_FOR_REVIEW_' + lr.verdict) : lr.verdict;
      lines.push([
        lr.quoteId, lr.lineId, lr.deliverable, lr.currency,
        lr.plainQuoted, lr.plainIssuedConsumed, lr.plainAvailableBeforeDraft,
        lr.plainProposedDraft, lr.plainRemainingAfterDraft, lr.plainOverbilledExcess, rowVerdict
      ].map(csvCellPq).join(','));
    }
    return lines.join('\r\n');
  }

  // =========================================================================
  // Pure-JS ISO/IEC 18004 Scannable QR Code Matrix & Vector SVG Generator
  // Supports Versions 1–6 (ECC Level L, Byte Mode, up to 134 UTF-8 bytes)
  // =========================================================================
  var QR_VERSIONS = [
    null,
    { v: 1, size: 21, total: 26, data: 19, ecPerBlock: 7, blocks: 1, align: [] },
    { v: 2, size: 25, total: 44, data: 34, ecPerBlock: 10, blocks: 1, align: [6, 18] },
    { v: 3, size: 29, total: 70, data: 55, ecPerBlock: 15, blocks: 1, align: [6, 22] },
    { v: 4, size: 33, total: 100, data: 80, ecPerBlock: 20, blocks: 1, align: [6, 26] },
    { v: 5, size: 37, total: 134, data: 108, ecPerBlock: 26, blocks: 1, align: [6, 30] },
    { v: 6, size: 41, total: 172, data: 136, ecPerBlock: 18, blocks: 2, align: [6, 34] }
  ];

  var GF_EXP = new Array(512);
  var GF_LOG = new Array(256);
  (function initGF() {
    var x = 1;
    for (var i = 0; i < 255; i++) {
      GF_EXP[i] = x;
      GF_LOG[x] = i;
      x <<= 1;
      if (x & 0x100) x ^= 0x11d;
    }
    for (var j = 255; j < 512; j++) {
      GF_EXP[j] = GF_EXP[j - 255];
    }
  })();

  function gfMul(a, b) {
    if (a === 0 || b === 0) return 0;
    return GF_EXP[GF_LOG[a] + GF_LOG[b]];
  }

  function rsGeneratorPoly(degree) {
    var poly = [1];
    for (var i = 0; i < degree; i++) {
      var next = new Array(poly.length + 1).fill(0);
      var factor = GF_EXP[i];
      for (var j = 0; j < poly.length; j++) {
        next[j] ^= poly[j];
        next[j + 1] ^= gfMul(poly[j], factor);
      }
      poly = next;
    }
    return poly;
  }

  function rsComputeRemainder(dataBytes, ecLen) {
    var gen = rsGeneratorPoly(ecLen);
    var rem = new Array(ecLen).fill(0);
    for (var i = 0; i < dataBytes.length; i++) {
      var factor = dataBytes[i] ^ rem[0];
      rem.shift();
      rem.push(0);
      for (var j = 0; j < ecLen; j++) {
        rem[j] ^= gfMul(gen[j + 1], factor);
      }
    }
    return rem;
  }

  function utf8Bytes(str) {
    var out = [];
    var s = String(str || '');
    for (var i = 0; i < s.length; i++) {
      var c = s.charCodeAt(i);
      if (c < 0x80) {
        out.push(c);
      } else if (c < 0x800) {
        out.push(0xc0 | (c >> 6), 0x80 | (c & 0x3f));
      } else {
        out.push(0xe0 | (c >> 12), 0x80 | ((c >> 6) & 0x3f), 0x80 | (c & 0x3f));
      }
    }
    return out;
  }

  // =========================================================================
  // Issue #104: Monthly Retainer Hours FIFO Rollover & Expiry Ledger
  // =========================================================================
  var SAMPLE_RETAINER_WORKED = [
    { month: '2026-08', includedHours: '20', loggedHours: '12', note: 'Month 1: 8h unused (expires end of 2026-10)' },
    { month: '2026-09', includedHours: '20', loggedHours: '5', note: 'Month 2: draws 5h from 2026-08' },
    { month: '2026-10', includedHours: '20', loggedHours: '2', note: 'Month 3: draws 2h from 2026-08; 1h expires at close' },
    { month: '2026-11', includedHours: '20', loggedHours: '25', note: 'Month 4: draws 20h M2 + 5h M3 -> 0h overage, 35h left' }
  ];
  var SAMPLE_RETAINER_CAP = [
    { month: '2026-08', includedHours: '20', loggedHours: '4', note: '16h unused -> 10h cap trims 6h' },
    { month: '2026-09', includedHours: '20', loggedHours: '15', note: '15h unused -> 10h cap trims 5h' },
    { month: '2026-10', includedHours: '20', loggedHours: '28', note: 'Draws 10h M2 + 18h M3 -> 2h left, 0h overage' }
  ];
  var SAMPLE_RETAINER_OVERAGE = [
    { month: '2026-08', includedHours: '20', loggedHours: '12', note: '8h unused from Month 1' },
    { month: '2026-09', includedHours: '20', loggedHours: '5', note: '3h M1 + 20h M2' },
    { month: '2026-10', includedHours: '20', loggedHours: '2', note: '1h M1 expires at close' },
    { month: '2026-11', includedHours: '20', loggedHours: '62.5', note: '60h FIFO available -> 2.5h overage ($300)' }
  ];
  var SAMPLE_RETAINER_HOLD = [
    { month: '2026-08', includedHours: '20', loggedHours: '12', note: 'Valid Month 1' },
    { month: '2026-08', includedHours: '20', loggedHours: '5', note: 'Duplicate month label -> hold' },
    { month: '2026-09', includedHours: '20', loggedHours: '-3', note: 'Negative logged hours -> hold' }
  ];

  function retParseNonNeg(raw) {
    var s = String(raw === null || raw === undefined ? '' : raw).trim().replace(/[$,\s]/g, '');
    if (!s || !/^[+]?\d+(?:\.\d+)?$/.test(s)) return { ok: false, value: 0 };
    var n = Number(s);
    if (!isFinite(n) || n < 0) return { ok: false, value: 0 };
    return { ok: true, value: n };
  }

  function retFmtHours(mins) { return (mins / 60).toFixed(2); }
  function retFmtMoney(cents) {
    var sign = cents < 0 ? '-' : '';
    var abs = Math.abs(Math.round(cents));
    var d = Math.floor(abs / 100);
    var c = abs % 100;
    return sign + d + '.' + (c < 10 ? '0' + c : String(c));
  }

  function computeRetainerFifoRollover(monthRows, config) {
    var cfg = config || {};
    var rows = Array.isArray(monthRows) ? monthRows : [];
    var holds = [];
    var rmRaw = cfg.rolloverMonths !== undefined && cfg.rolloverMonths !== '' ? cfg.rolloverMonths : 2;
    var rmNum = Number(rmRaw);
    if (!isFinite(rmNum) || rmNum < 0 || Math.floor(rmNum) !== rmNum) {
      holds.push({ code: 'INVALID_ROLLOVER_MONTHS', ref: String(rmRaw), detail: 'Rollover window must be a non-negative integer.' });
    }
    var rolloverMonths = Math.max(0, Math.floor(isFinite(rmNum) ? rmNum : 2));
    var capRaw = cfg.rolloverCapHours;
    var hasCap = capRaw !== undefined && capRaw !== null && String(capRaw).trim() !== '';
    var capMins = null;
    if (hasCap) {
      var cp = retParseNonNeg(capRaw);
      if (!cp.ok) holds.push({ code: 'INVALID_ROLLOVER_CAP', ref: String(capRaw), detail: 'Max carryover cap must be blank or non-negative hours.' });
      else capMins = Math.round(cp.value * 60);
    }
    var rateRaw = cfg.overageRateUsd !== undefined && cfg.overageRateUsd !== '' ? cfg.overageRateUsd : 120;
    var rp = retParseNonNeg(rateRaw);
    if (!rp.ok) holds.push({ code: 'INVALID_OVERAGE_RATE', ref: String(rateRaw), detail: 'Overage rate must be a non-negative amount.' });
    var overageRateCents = rp.ok ? Math.round(roundDecimal(rp.value, 2) * 100) : 0;
    if (!rows.length) holds.push({ code: 'NO_MONTH_ROWS', ref: '-', detail: 'Enter at least one monthly retainer row.' });

    var seen = {};
    var parsed = [];
    for (var i = 0; i < rows.length; i++) {
      var r = rows[i] || {};
      var ml = String(r.month || '').trim();
      if (!ml) holds.push({ code: 'MISSING_MONTH', ref: 'Row #' + (i + 1), detail: 'Month label is blank.' });
      else if (seen[ml.toUpperCase()]) holds.push({ code: 'DUPLICATE_MONTH', ref: ml, detail: 'Duplicate month "' + ml + '" detected.' });
      else seen[ml.toUpperCase()] = true;
      var ip = retParseNonNeg(r.includedHours);
      var lp = retParseNonNeg(r.loggedHours);
      if (!ip.ok) holds.push({ code: 'INVALID_INCLUDED_HOURS', ref: ml || ('Row #' + (i + 1)), detail: 'IncludedHours must be >= 0.' });
      if (!lp.ok) holds.push({ code: 'INVALID_LOGGED_HOURS', ref: ml || ('Row #' + (i + 1)), detail: 'LoggedHours must be >= 0.' });
      parsed.push({
        month: ml || ('Row #' + (i + 1)),
        includedMins: ip.ok ? Math.round(ip.value * 60) : 0,
        loggedMins: lp.ok ? Math.round(lp.value * 60) : 0,
        note: String(r.note || '')
      });
    }
    if (holds.length > 0) {
      return {
        status: 'HOLD_FOR_REVIEW', rolloverMonths: rolloverMonths, rolloverCapHours: hasCap && capMins !== null ? capMins / 60 : null,
        overageRateCents: overageRateCents, holds: holds, months: [],
        summary: { totalIncludedMins: 0, totalLoggedMins: 0, totalExpiredMins: 0, totalCappedMins: 0, totalOverageMins: 0, totalOverageCents: 0, endingFifoMins: 0, endingNaiveMins: 0, naiveOverstatementMins: 0 }
      };
    }

    var buckets = [];
    var monthsOut = [];
    var cumInc = 0, cumLog = 0, totExp = 0, totCap = 0, totOvM = 0, totOvC = 0;
    for (var m = 0; m < parsed.length; m++) {
      var pr = parsed[m];
      cumInc += pr.includedMins;
      cumLog += pr.loggedMins;
      buckets.push({ sourceMonth: pr.month, remainingMins: pr.includedMins, expiresAtCloseOfIdx: m + rolloverMonths });
      var toDraw = pr.loggedMins;
      var draws = [];
      for (var b = 0; b < buckets.length && toDraw > 0; b++) {
        if (buckets[b].remainingMins <= 0) continue;
        var take = Math.min(buckets[b].remainingMins, toDraw);
        buckets[b].remainingMins -= take;
        toDraw -= take;
        draws.push(buckets[b].sourceMonth + ':' + retFmtHours(take) + 'h');
      }
      var ovMins = toDraw;
      var ovCents = Math.round(ovMins * overageRateCents / 60);
      totOvM += ovMins;
      totOvC += ovCents;

      var expMins = 0;
      for (var e = 0; e < buckets.length; e++) {
        if (buckets[e].remainingMins > 0 && buckets[e].expiresAtCloseOfIdx <= m) {
          expMins += buckets[e].remainingMins;
          buckets[e].remainingMins = 0;
        }
      }
      totExp += expMins;

      var cappedMins = 0;
      if (capMins !== null) {
        var totalRem = 0;
        for (var t = 0; t < buckets.length; t++) totalRem += buckets[t].remainingMins;
        if (totalRem > capMins) {
          var trim = totalRem - capMins;
          cappedMins = trim;
          for (var c = 0; c < buckets.length && trim > 0; c++) {
            if (buckets[c].remainingMins <= 0) continue;
            var drop = Math.min(buckets[c].remainingMins, trim);
            buckets[c].remainingMins -= drop;
            trim -= drop;
          }
        }
      }
      totCap += cappedMins;

      var endFifo = 0;
      for (var a = 0; a < buckets.length; a++) endFifo += buckets[a].remainingMins;
      var naiveBal = Math.max(0, cumInc - cumLog);
      monthsOut.push({
        month: pr.month, includedMins: pr.includedMins, loggedMins: pr.loggedMins,
        drawBreakdown: draws.length ? draws.join(' + ') : 'None',
        expiredMins: expMins, cappedMins: cappedMins, overageMins: ovMins, overageCents: ovCents,
        endingFifoMins: endFifo, naiveBalanceMins: naiveBal, naiveDiffMins: naiveBal - endFifo, note: pr.note
      });
    }
    var last = monthsOut[monthsOut.length - 1];
    return {
      status: 'READY', rolloverMonths: rolloverMonths, rolloverCapHours: hasCap && capMins !== null ? capMins / 60 : null,
      overageRateCents: overageRateCents, holds: [], months: monthsOut,
      summary: {
        totalIncludedMins: cumInc, totalLoggedMins: cumLog, totalExpiredMins: totExp, totalCappedMins: totCap,
        totalOverageMins: totOvM, totalOverageCents: totOvC, endingFifoMins: last.endingFifoMins,
        endingNaiveMins: last.naiveBalanceMins, naiveOverstatementMins: last.naiveDiffMins
      }
    };
  }

  function serializeRetainerStatementCsv(res) {
    function esc(v) { return '"' + String(v === null || v === undefined ? '' : v).replace(/"/g, '""') + '"'; }
    var out = [['Month', 'IncludedHours', 'LoggedHours', 'FIFO_DrawBreakdown', 'ExpiredAtCloseHours', 'CappedAtCloseHours', 'OverageHours', 'OverageFeeUSD', 'EndingFIFOBalanceHours', 'NaiveCumulativeBalanceHours', 'NaiveDiffHours'].map(esc).join(',')];
    (res.months || []).forEach(function (m) {
      out.push([m.month, retFmtHours(m.includedMins), retFmtHours(m.loggedMins), m.drawBreakdown, retFmtHours(m.expiredMins), retFmtHours(m.cappedMins), retFmtHours(m.overageMins), retFmtMoney(m.overageCents), retFmtHours(m.endingFifoMins), retFmtHours(m.naiveBalanceMins), (m.naiveDiffMins > 0 ? '+' : '') + retFmtHours(m.naiveDiffMins)].map(esc).join(','));
    });
    return out.join('\r\n');
  }

  function generateQRSvg(rawText, fgColor) {
    var bytes = utf8Bytes(String(rawText || '').slice(0, 130));
    if (!bytes.length) return '';
    var spec = null;
    for (var v = 1; v <= 6; v++) {
      if (bytes.length + 2 <= QR_VERSIONS[v].data) {
        spec = QR_VERSIONS[v];
        break;
      }
    }
    if (!spec) spec = QR_VERSIONS[6];

    // Bit buffer: Mode 0100 (Byte) + 8-bit char count + payload + terminator + 0xEC/0x11 pad
    var bits = [];
    function pushBits(val, len) {
      for (var i = len - 1; i >= 0; i--) bits.push((val >>> i) & 1);
    }
    pushBits(0x4, 4);
    pushBits(bytes.length, 8);
    for (var b = 0; b < bytes.length; b++) pushBits(bytes[b], 8);
    var maxDataBits = spec.data * 8;
    var term = Math.min(4, maxDataBits - bits.length);
    pushBits(0, term);
    while (bits.length % 8 !== 0) bits.push(0);

    var dataWords = [];
    for (var k = 0; k < bits.length; k += 8) {
      var byteVal = 0;
      for (var bit = 0; bit < 8; bit++) byteVal = (byteVal << 1) | bits[k + bit];
      dataWords.push(byteVal);
    }
    var padIdx = 0;
    while (dataWords.length < spec.data) {
      dataWords.push(padIdx % 2 === 0 ? 0xec : 0x11);
      padIdx++;
    }

    // Split into blocks, compute RS ECC, interleave
    var blockDataLen = spec.data / spec.blocks;
    var dataBlocks = [];
    var ecBlocks = [];
    for (var blk = 0; blk < spec.blocks; blk++) {
      var slice = dataWords.slice(blk * blockDataLen, (blk + 1) * blockDataLen);
      dataBlocks.push(slice);
      ecBlocks.push(rsComputeRemainder(slice, spec.ecPerBlock));
    }
    var finalWords = [];
    for (var dIdx = 0; dIdx < blockDataLen; dIdx++) {
      for (var b1 = 0; b1 < spec.blocks; b1++) finalWords.push(dataBlocks[b1][dIdx]);
    }
    for (var eIdx = 0; eIdx < spec.ecPerBlock; eIdx++) {
      for (var b2 = 0; b2 < spec.blocks; b2++) finalWords.push(ecBlocks[b2][eIdx]);
    }

    var allBits = [];
    for (var fw = 0; fw < finalWords.length; fw++) {
      for (var fb = 7; fb >= 0; fb--) allBits.push((finalWords[fw] >>> fb) & 1);
    }
    // Remainder bits for V2-V6 (7 zero bits)
    if (spec.v >= 2) {
      for (var rb = 0; rb < 7; rb++) allBits.push(0);
    }

    var size = spec.size;
    var modules = [];
    var isFunc = [];
    for (var r = 0; r < size; r++) {
      modules.push(new Array(size).fill(0));
      isFunc.push(new Array(size).fill(false));
    }

    function setFunc(x, y, dark) {
      if (x < 0 || y < 0 || x >= size || y >= size) return;
      modules[y][x] = dark ? 1 : 0;
      isFunc[y][x] = true;
    }

    function placeFinder(ox, oy) {
      for (var dy = -1; dy <= 7; dy++) {
        for (var dx = -1; dx <= 7; dx++) {
          var xx = ox + dx, yy = oy + dy;
          var inside = dx >= 0 && dx <= 6 && dy >= 0 && dy <= 6;
          var ring = dx === 0 || dx === 6 || dy === 0 || dy === 6;
          var core = dx >= 2 && dx <= 4 && dy >= 2 && dy <= 4;
          setFunc(xx, yy, inside && (ring || core));
        }
      }
    }

    placeFinder(0, 0);
    placeFinder(size - 7, 0);
    placeFinder(0, size - 7);

    // Timing patterns
    for (var t = 8; t < size - 8; t++) {
      setFunc(t, 6, t % 2 === 0);
      setFunc(6, t, t % 2 === 0);
    }

    // Alignment patterns
    var al = spec.align;
    for (var ai = 0; ai < al.length; ai++) {
      for (var aj = 0; aj < al.length; aj++) {
        if ((ai === 0 && aj === 0) || (ai === 0 && aj === al.length - 1) || (ai === al.length - 1 && aj === 0)) {
          continue;
        }
        var cx = al[ai], cy = al[aj];
        for (var ady = -2; ady <= 2; ady++) {
          for (var adx = -2; adx <= 2; adx++) {
            setFunc(cx + adx, cy + ady, Math.max(Math.abs(adx), Math.abs(ady)) !== 1);
          }
        }
      }
    }

    // Reserve format info & dark module
    for (var fi = 0; fi < 9; fi++) {
      if (!isFunc[8][fi]) setFunc(fi, 8, false);
      if (!isFunc[fi][8]) setFunc(8, fi, false);
    }
    for (var fj = 0; fj < 8; fj++) {
      setFunc(size - 1 - fj, 8, false);
      setFunc(8, size - 1 - fj, false);
    }
    setFunc(8, size - 8, true);

    // Zigzag upward/downward bit placement with Mask 0 ((row + col) % 2 === 0)
    var bitPtr = 0;
    var upward = true;
    for (var right = size - 1; right >= 1; right -= 2) {
      if (right === 6) right = 5;
      for (var vert = 0; vert < size; vert++) {
        var yy = upward ? (size - 1 - vert) : vert;
        for (var lr = 0; lr < 2; lr++) {
          var xx = right - lr;
          if (!isFunc[yy][xx]) {
            var bitVal = bitPtr < allBits.length ? allBits[bitPtr++] : 0;
            if ((yy + xx) % 2 === 0) bitVal ^= 1;
            modules[yy][xx] = bitVal;
          }
        }
      }
      upward = !upward;
    }

    // Format string for ECC Level L (01) + Mask 0 (000): pre-masked 15-bit BCH = 0x77C4
    var fmtBits = 0x77c4;
    function getFmtBit(idx) { return (fmtBits >>> idx) & 1; }
    var fmtCoords1 = [
      [8, 0], [8, 1], [8, 2], [8, 3], [8, 4], [8, 5], [8, 7], [8, 8],
      [7, 8], [5, 8], [4, 8], [3, 8], [2, 8], [1, 8], [0, 8]
    ];
    for (var f1 = 0; f1 < 15; f1++) {
      modules[fmtCoords1[f1][1]][fmtCoords1[f1][0]] = getFmtBit(f1);
    }
    for (var f2 = 0; f2 < 7; f2++) {
      modules[size - 1 - f2][8] = getFmtBit(f2);
    }
    for (var f3 = 7; f3 < 15; f3++) {
      modules[8][size - 15 + f3] = getFmtBit(f3);
    }

    var margin = 2;
    var viewSize = size + margin * 2;
    var pathD = '';
    for (var py = 0; py < size; py++) {
      for (var px = 0; px < size; px++) {
        if (modules[py][px]) {
          pathD += 'M' + (px + margin) + ',' + (py + margin) + 'h1v1h-1z';
        }
      }
    }
    var strokeFill = fgColor || '#0f172a';
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + viewSize + ' ' + viewSize + '" shape-rendering="crispEdges" role="img" aria-label="Payment QR Code">' +
      '<rect width="' + viewSize + '" height="' + viewSize + '" fill="#ffffff"/>' +
      '<path d="' + pathD + '" fill="' + strokeFill + '"/></svg>';
  }

  var I18N = {
    en: {
      studioHome: '← CraftLeaf Studio',
      appTitle: 'Freelancer Invoice & Receipt PDF Studio',
      privacyBadge: 'No Signup · 100% Local Data',
      idPhotoLink: '← ID Photo 4×6" Studio',
      seoGuidesLink: 'Invoice Templates & Guides',
      unlockBtn: 'Unlock Pro ($9.00)',
      unlockedBtn: 'PRO UNLOCKED ✓',
      tbTemplate: 'Starter:',
      tbPaper: 'Paper:',
      btnPrintPdf: '🖨️ Print / Save Vector PDF',
      secDoc: 'Document Setup',
      lblDocType: 'Document Type',
      optInvoice: 'Invoice',
      optQuote: 'Quotation / Estimate',
      optReceipt: 'Paid Receipt',
      lblDocLang: 'PDF Labels',
      optLangEn: 'English',
      optLangZh: '中文 (Chinese)',
      optLangBi: 'Bilingual (EN + 中文)',
      lblCurrency: 'Currency',
      lblInvNum: 'Document #',
      lblIssueDate: 'Issue Date',
      lblDueDate: 'Due / Valid Date',
      secParties: 'Sender & Client Details',
      lblSenderName: 'Your Name / Business',
      lblSenderDetails: 'Your Email, Address & Tax/EIN ID',
      lblClientName: 'Bill To (Client / Company)',
      lblClientDetails: 'Client Email, Billing Address & VAT/Tax ID',
      secItems: 'Line Items & Tax / Discount Math',
      btnAddItem: '+ Add Line Item',
      lblDiscType: 'Discount Type',
      lblDiscVal: 'Discount Value',
      lblTaxLabel: 'Tax / VAT Label',
      lblTaxRate: 'Tax Rate (%)',
      lblAmtPaid: 'Deposit / Paid Deducted',
      secNotes: 'Payment Instructions, Terms & Notes',
      lblTerms: 'Payment Terms',
      lblPayInfo: 'Bank / Wire / Payment Instructions',
      lblNotes: 'Client Notes / Thank You Message',
      secProBrand: 'Brand Logo, Theme Color, Payment QR & White-Label',
      lblAccent: 'Invoice Accent Theme',
      btnUploadLogo: '🖼️ Upload Logo',
      btnClearLogo: 'Clear',
      chkHideFooter: 'Remove "Generated with CraftLeaf" Footer (White-Label)',
      lblQrUrl: 'Embedded SVG Payment Link / QR URL (Stripe, PayPal, Wise)',
      lblQrCaption: 'QR Callout Label',
      secCrm: 'Local Client & Item CRM Book + CSV Ledger',
      tabClients: 'Clients',
      tabCatalog: 'Item Catalog',
      tabLedger: 'Invoice Ledger',
      tabStatement: 'Open Statement',
      tabUnbilled: 'Unbilled Hours',
      tabOverlap: 'Time Overlap',
      tabProgress: 'Quote Progress',
      btnSaveClient: '+ Save Current Client',
      btnSaveItem: '+ Save First Line Item',
      btnSaveLedger: '+ Save Invoice to Ledger',
      btnImportLedgerCsv: '📂 Import Ledger CSV',
      btnExportCsv: '⬇ Export Ledger CSV',
      stmtIntro: 'One client + one currency summary of unpaid balances (not a new invoice).',
      btnStmtDemo: '🧪 Load $170 Demo',
      btnStmtDupDemo: '⚠️ Test Duplicate ID',
      lblStmtClient: 'Client',
      lblStmtCurrency: 'Currency',
      lblStmtDate: 'Statement Date',
      chkStmtConfirm: 'I confirm all payments received through the Statement Date are recorded on these open invoices.',
      btnPrintStmt: '🖨️ Print Statement PDF',
      btnExportStmtCsv: '⬇ Statement CSV',
      btnBackToInvoice: '↩ Single Invoice View',
      unbIntro: 'Compare time CSV vs. billed EntryID register (preview changes nothing).',
      btnUnbDemo: '🧪 Load 45m Demo',
      btnUnbConflict: '⚠️ Test ID Conflict',
      btnUnbTimeCsv: '📂 Time CSV',
      btnUnbRegCsv: '📒 Register CSV',
      lblUnbInv: 'Issued Invoice # (After Sending)',
      lblUnbDate: 'Confirmed Date',
      btnConfirmUnb: '✓ Confirm Invoice # & Update Register',
      btnExportUnbReg: '⬇ Save Register CSV',
      btnPushUnbToInv: '➕ Copy Unbilled to Invoice',
      ovIntro: 'Check shared clock minutes across client logs before invoicing (read-only; never edits logs).',
      btnOvWorked: '🧪 15m Overlap + 10:15 Touch',
      btnOvNested: '🪆 Nested 30m',
      btnOvAmbig: '⚠️ Test Ambiguous Input',
      btnOvCsvA: '📂 Log A / Combined CSV',
      btnOvCsvB: '📂 Optional Log B CSV',
      btnExportOvCsv: '⬇ Overlap Review CSV',
      btnPrintOv: '🖨️ Print Review Sheet',
      pqIntro: 'Check remaining allowance per fixed-price quote line before sending the next progress invoice (sent/unpaid consume; drafts do not).',
      btnPqOver50: '🧪 $50 Design Excess ($850/$1k)',
      btnPqClean: '✅ Within Allowance',
      btnPqHold: '⚠️ Unmapped / Credit / Changed Quote',
      btnPqQuoteCsv: '📂 Quote CSV',
      btnPqHistCsv: '📂 Prior Invoices CSV',
      btnPqDraftCsv: '📂 Next Draft CSV',
      btnExportPqCsv: '⬇ Check Sheet CSV',
      btnPrintPq: '🖨️ Print Check Sheet',
      tipText: 'Get paid faster with zero monthly SaaS fees? Support independent offline software:',
      tipCta: '☕ Support CraftLeaf Studio',
      guidesFooterTitle: 'Free Industry Invoice & Receipt Templates:',
      modalTitle: 'Unlock Freelancer Invoice Studio Pro',
      modalSub: 'One-time $9.00 lifetime unlock — replace $15/mo invoicing subscriptions forever.',
      perk1: 'White-label PDF output (removes "Generated with CraftLeaf Invoice Studio" footer)',
      perk2: 'Local Client & Service Item CRM Book (IndexedDB + localStorage) for 1-click repeat billing',
      perk3: 'Custom Brand Logo upload + custom corporate Accent Color themes',
      perk4: 'Scannable Vector SVG Payment QR Code embedded directly on your invoice',
      perk5: 'Open-Item Repeat-Client Statement PDF/CSV (excludes settled/quotes, flags duplicate IDs) & Tax CSV Export',
      buyKeyBtn: 'Get Instant Pro Key ($9.00) →',
      allAccessLink: 'Or unlock all 8 CraftLeaf Pro tools with All-Access Pass ($19)',
      verifyBtn: 'Activate',
      msgInvalid: 'Invalid or refunded Gumroad License Key (expected XXXXXXXX-XXXX-XXXX-XXXX-XXXXXXXXXXXX).',
      msgSessionOnly: 'Pro unlocked for this visit. This browser is not saving site data, so keep your key and enter it again next time.',
      msgNoSdk: 'Activation did not load. Reload the page and try again.',
      msgSuccess: 'Invoice Studio Pro Unlocked! White-label, CRM, Logo, QR & CSV are now active.'
    },
    zh: {
      studioHome: '← 返回工坊首页',
      appTitle: '免注册自由职业英文/双语发票与收据生成器',
      privacyBadge: '免登录 · 账单数据 100% 存本地',
      idPhotoLink: '← 证件照 4×6 冲印拼版',
      seoGuidesLink: '行业英文账单模板库',
      unlockBtn: '解锁 Pro 专业版 ($9.00)',
      unlockedBtn: '已解锁 PRO 专业版 ✓',
      tbTemplate: '行业预设:',
      tbPaper: '纸张尺寸:',
      btnPrintPdf: '🖨️ 导出矢量 PDF / 打印',
      secDoc: '单据类型与币种日期',
      lblDocType: '单据类型',
      optInvoice: '商业发票账单 (INVOICE)',
      optQuote: '项目报价单 (QUOTATION)',
      optReceipt: '已收款收据 (PAID RECEIPT)',
      lblDocLang: '票面语言',
      optLangEn: '纯英文国际标准 (English)',
      optLangZh: '简体中文票面',
      optLangBi: '中英双语对照 (跨境结汇推荐)',
      lblCurrency: '结算币种',
      lblInvNum: '单据编号 #',
      lblIssueDate: '开票日期',
      lblDueDate: '付款截止 / 有效期',
      secParties: '收款方（您）与客户抬头信息',
      lblSenderName: '您的姓名 / 独立工作室名称',
      lblSenderDetails: '邮箱、地址、税号 / SWIFT 信息',
      lblClientName: '客户名称 / 海外甲方公司 (Bill To)',
      lblClientDetails: '客户财务邮箱、公司地址与 VAT 税号',
      secItems: '收费明细、折扣与税率自动核算',
      btnAddItem: '+ 添加收费项目',
      lblDiscType: '折扣方式',
      lblDiscVal: '折扣数值',
      lblTaxLabel: '税项名称 (Tax / VAT)',
      lblTaxRate: '税率 (%)',
      lblAmtPaid: '已付定金 / 已收金额抵扣',
      secNotes: '收款账户说明、账期条款与备注',
      lblTerms: '付款账期条款',
      lblPayInfo: '银行电汇 / Wise / PayPal 收款方式说明',
      lblNotes: '底部感谢语与合同备注',
      secProBrand: '品牌 Logo、主题配色、扫码收款二维码与去水印',
      lblAccent: '票面商务主题色',
      btnUploadLogo: '🖼️ 上传品牌 Logo',
      btnClearLogo: '清除',
      chkHideFooter: '隐藏底部 "Generated with CraftLeaf" 标识（纯白标输出）',
      lblQrUrl: '嵌入票面矢量收款二维码链接 (Stripe / PayPal / Wise 链接)',
      lblQrCaption: '二维码旁提示文案',
      secCrm: '本地客户与项目库 CRM + 年度报税 CSV 账本导出',
      tabClients: '常用客户簿',
      tabCatalog: '常用服务价目',
      tabLedger: '历史账单台账',
      tabStatement: '未结对账单',
      tabUnbilled: '未开票工时核查',
      tabOverlap: '时段重叠核查',
      tabProgress: '报价分期超额核查',
      btnSaveClient: '+ 保存当前客户',
      btnSaveItem: '+ 保存首行服务项',
      btnSaveLedger: '+ 归档当前账单至台账',
      btnImportLedgerCsv: '📂 导入台账 CSV',
      btnExportCsv: '⬇ 导出台账 CSV (Excel)',
      stmtIntro: '按单一客户 + 单一币种汇总未结清发票余额（对账摘要，非新开发票）。',
      btnStmtDemo: '🧪 载入 $170 示例',
      btnStmtDupDemo: '⚠️ 测试重号拦截',
      lblStmtClient: '选择客户',
      lblStmtCurrency: '结算币种',
      lblStmtDate: '对账截止日',
      chkStmtConfirm: '我已确认截至对账日收到的款项均已登记，以上各笔待付尾款准确无误。',
      btnPrintStmt: '🖨️ 打印/导出对账单 PDF',
      btnExportStmtCsv: '⬇ 导出对账 CSV',
      btnBackToInvoice: '↩ 返回单张发票视图',
      unbIntro: '比对工时表与已开发票 EntryID 登记簿（仅预览不改动登记簿）。',
      btnUnbDemo: '🧪 载入 45 分钟示例',
      btnUnbConflict: '⚠️ 测试单号工时冲突',
      btnUnbTimeCsv: '📂 导入工时 CSV',
      btnUnbRegCsv: '📒 导入登记簿 CSV',
      lblUnbInv: '已开具发票号（确认后写入）',
      lblUnbDate: '登记日期',
      btnConfirmUnb: '✓ 确认发票号并更新登记簿',
      btnExportUnbReg: '⬇ 导出登记簿 CSV',
      btnPushUnbToInv: '➕ 填入当前发票草稿',
      ovIntro: '开票前核查跨客户工时表是否存在同一自然钟点重叠（纯只读提示，绝不改原始记录）。',
      btnOvWorked: '🧪 15分钟重叠+10:15临界不误报',
      btnOvNested: '🪆 30分钟嵌套重叠',
      btnOvAmbig: '⚠️ 测试缺失/歧义拦截',
      btnOvCsvA: '📂 导入客户A/合并CSV',
      btnOvCsvB: '📂 可选导入客户B CSV',
      btnExportOvCsv: '⬇ 导出重叠核查 CSV',
      btnPrintOv: '🖨️ 打印核查清单',
      pqIntro: '发送下一张里程碑进度发票前，逐行核查固定总价报价单剩余额度（已发未付计入消耗，草稿不占额度）。',
      btnPqOver50: '🧪 设计行超额$50示例 ($850/$1k)',
      btnPqClean: '✅ 额度内通过示例',
      btnPqHold: '⚠️ 漏映射/冲红/改报价拦截',
      btnPqQuoteCsv: '📂 导入报价单 CSV',
      btnPqHistCsv: '📂 导入历史发票 CSV',
      btnPqDraftCsv: '📂 导入拟发草稿 CSV',
      btnExportPqCsv: '⬇ 导出额度核查 CSV',
      btnPrintPq: '🖨️ 打印额度核查单',
      tipText: '省下了每月 $15 的海外 SaaS 账单软件月费？欢迎支持纯本地独立工具：',
      tipCta: '☕ 赞助支持青叶工坊',
      guidesFooterTitle: '出海自由职业者与独立开发者常用发票模板指南：',
      modalTitle: '解锁自由职业发票工坊 Pro 专业版',
      modalSub: '一次性买断仅 $9.00，美元付款（Gumroad，支持银行卡/PayPal） — 永久告别按月扣费的云端记账软件，商业隐私不外泄。',
      perk1: '纯白标商务输出（彻底移除底部 Generated with CraftLeaf 品牌脚标）',
      perk2: '解锁本地 IndexedDB 常用客户簿、服务价目表与历史发票归档管理',
      perk3: '支持上传工作室专属高清 Logo 与自定义品牌主题色',
      perk4: '票面自动生成高清矢量可扫描二维码（附带 Stripe / PayPal 快捷付款引导）',
      perk5: '一键生成单客户未结账单对账单 (Open-Item Statement PDF/CSV，自动剔除已结清/报价单并拦截重复单号) 与年度 CSV 导出',
      buyKeyBtn: '立即获取 Pro 激活码 ($9.00，美元付款) →',
      allAccessLink: '或入手 $19 全站通票，解锁全部 8 款 Pro 工具',
      verifyBtn: '立即激活',
      msgInvalid: 'Gumroad 密钥无效或已退款，请核对订单回执上的 License Key (XXXXXXXX-XXXX-XXXX-XXXX-XXXXXXXXXXXX)。',
      msgSessionOnly: 'Pro 已在本次打开期间激活。此浏览器无法保存本站数据，请保留激活码，下次打开时重新输入。',
      msgNoSdk: '激活组件未能加载，请刷新页面后重试。',
      msgSuccess: 'Pro 专业版已激活！去品牌水印、本地客户 CRM、Logo、矢量收款码与 CSV 导出已全部开启。'
    }
  };

  var DOC_LABELS = {
    en: {
      invoice: 'INVOICE',
      quote: 'QUOTATION',
      receipt: 'PAID RECEIPT',
      docNo: 'Document #',
      issueDate: 'Issue Date',
      dueDate: 'Due Date',
      terms: 'Terms',
      billTo: 'Bill To',
      amountDueBox: 'Balance Due',
      amountPaidBox: 'Total Paid',
      quoteTotalBox: 'Estimated Total',
      colDesc: 'Description',
      colQty: 'Qty / Hrs',
      colRate: 'Unit Rate',
      colAmt: 'Amount',
      subtotal: 'Subtotal',
      rounding: 'Rounding adjustment',
      discount: 'Discount',
      total: 'Total',
      paid: 'Amount Paid',
      balance: 'Balance Due',
      payHeading: 'Payment Instructions',
      notesHeading: 'Notes & Terms',
      freeFooter: 'Generated with CraftLeaf Invoice Studio · 100% Private Browser PDF'
    },
    zh: {
      invoice: '商业账单 / 发票',
      quote: '项目报价单',
      receipt: '收款收据 (已结清)',
      docNo: '单据编号',
      issueDate: '开票日期',
      dueDate: '截止日期',
      terms: '账期条款',
      billTo: '客户抬头 (Bill To)',
      amountDueBox: '待付总额',
      amountPaidBox: '实收总额',
      quoteTotalBox: '报价总额',
      colDesc: '项目与服务说明',
      colQty: '数量/工时',
      colRate: '单价',
      colAmt: '小计金额',
      subtotal: '项目小计',
      rounding: '尾差调整',
      discount: '优惠折扣',
      total: '应收总计',
      paid: '已付抵扣',
      balance: '待结清尾款',
      payHeading: '收款账户与结算说明',
      notesHeading: '备注条款',
      freeFooter: 'Generated with CraftLeaf Invoice Studio · 纯本地隐私安全账单'
    },
    bilingual: {
      invoice: 'COMMERCIAL INVOICE / 商业发票',
      quote: 'QUOTATION / 项目报价单',
      receipt: 'OFFICIAL RECEIPT / 收款收据',
      docNo: 'Invoice # / 编号',
      issueDate: 'Date / 开票日',
      dueDate: 'Due / 截止日',
      terms: 'Terms / 条款',
      billTo: 'Bill To / 客户抬头',
      amountDueBox: 'Balance Due / 待付金额',
      amountPaidBox: 'Total Paid / 已收金额',
      quoteTotalBox: 'Quote Total / 报价总额',
      colDesc: 'Description / 服务项目明细',
      colQty: 'Qty / 数量',
      colRate: 'Rate / 单价',
      colAmt: 'Amount / 金额',
      subtotal: 'Subtotal / 小计',
      rounding: 'Rounding / 尾差调整',
      discount: 'Discount / 折扣',
      total: 'Total / 总计',
      paid: 'Paid / 已付',
      balance: 'Balance Due / 待付尾款',
      payHeading: 'Payment Instructions / 收款账户信息',
      notesHeading: 'Notes / 备注说明',
      freeFooter: 'Generated with CraftLeaf Invoice Studio · Privacy-First Offline PDF'
    }
  };

  // Expose testable API for JSC verification
  root.InvoiceStudio = {
    CURRENCIES: CURRENCIES,
    TEMPLATES: TEMPLATES,
    resolveTemplateKey: resolveTemplateKey,
    localIsoDate: localIsoDate,
    calculateTotals: calculateTotals,
    docFromLedgerEntry: docFromLedgerEntry,
    formatMoney: formatMoney,
    toMinorUnits: toMinorUnits,
    fromMinorUnits: fromMinorUnits,
    parseLedgerCsv: parseLedgerCsv,
    listStatementClients: listStatementClients,
    computeOpenItemStatement: computeOpenItemStatement,
    exportStatementCsvString: exportStatementCsvString,
    SAMPLE_STATEMENT_LEDGER: SAMPLE_STATEMENT_LEDGER,
    SAMPLE_STATEMENT_DUPLICATE_ROW: SAMPLE_STATEMENT_DUPLICATE_ROW,
    parseTimesheetCsv: parseTimesheetCsv,
    parseRegisterCsv: parseRegisterCsv,
    listTimesheetClients: listTimesheetClients,
    evaluateUnbilledHours: evaluateUnbilledHours,
    confirmInvoicedEntries: confirmInvoicedEntries,
    serializeRegisterCsv: serializeRegisterCsv,
    SAMPLE_UNBILLED_TIMESHEET: SAMPLE_UNBILLED_TIMESHEET,
    SAMPLE_UNBILLED_REGISTER: SAMPLE_UNBILLED_REGISTER,
    SAMPLE_UNBILLED_CONFLICT_ROW: SAMPLE_UNBILLED_CONFLICT_ROW,
    parseUnambiguousTimestampOv: parseUnambiguousTimestampOv,
    parseOverlapLogCsv: parseOverlapLogCsv,
    evaluateBillableTimeOverlaps: evaluateBillableTimeOverlaps,
    serializeOverlapReportCsv: serializeOverlapReportCsv,
    SAMPLE_OVERLAP_WORKED_ROWS: SAMPLE_OVERLAP_WORKED_ROWS,
    SAMPLE_OVERLAP_NESTED_ROWS: SAMPLE_OVERLAP_NESTED_ROWS,
    SAMPLE_OVERLAP_AMBIGUOUS_ROWS: SAMPLE_OVERLAP_AMBIGUOUS_ROWS,
    parseAcceptedQuoteCsvPq: parseAcceptedQuoteCsvPq,
    parseProgressInvoiceCsvPq: parseProgressInvoiceCsvPq,
    evaluateProgressQuoteAllowance: evaluateProgressQuoteAllowance,
    serializeProgressCheckCsv: serializeProgressCheckCsv,
    SAMPLE_PROGRESS_QUOTE: SAMPLE_PROGRESS_QUOTE,
    SAMPLE_PROGRESS_HISTORY: SAMPLE_PROGRESS_HISTORY,
    SAMPLE_PROGRESS_DRAFT_OVER: SAMPLE_PROGRESS_DRAFT_OVER,
    SAMPLE_PROGRESS_DRAFT_CLEAN: SAMPLE_PROGRESS_DRAFT_CLEAN,
    SAMPLE_PROGRESS_HOLD_HISTORY: SAMPLE_PROGRESS_HOLD_HISTORY,
    computeRetainerFifoRollover: computeRetainerFifoRollover,
    serializeRetainerStatementCsv: serializeRetainerStatementCsv,
    SAMPLE_RETAINER_WORKED: SAMPLE_RETAINER_WORKED,
    SAMPLE_RETAINER_CAP: SAMPLE_RETAINER_CAP,
    SAMPLE_RETAINER_OVERAGE: SAMPLE_RETAINER_OVERAGE,
    SAMPLE_RETAINER_HOLD: SAMPLE_RETAINER_HOLD,
    generateQRSvg: generateQRSvg
  };

  if (typeof document === 'undefined') {
    return;
  }

  // =========================================================================
  // Dual-Persisted CRM Storage (IndexedDB + localStorage mirror)
  // =========================================================================
  var CRM_LS_KEY = 'craftleaf_invoice_crm_v1';
  var DRAFT_LS_KEY = 'craftleaf_invoice_draft_v1';
  var HELD_LS_KEY = 'craftleaf_invoice_draft_prev_v1';

  var crmData = {
    clients: [
      { id: 'c_demo1', name: 'Acme Product Labs Inc.', details: 'billing@acmelabs.example\n548 Market St, San Francisco, CA 94104' },
      { id: 'c_demo2', name: 'Nordic Cloud Systems GmbH', details: 'accounting@nordiccloud.example\nFriedrichstr. 114, Berlin · VAT: DE309481920' }
    ],
    catalog: [
      { id: 'i_demo1', desc: 'Senior Architecture & Product Engineering (Hourly)', qty: 10, rate: 150 },
      { id: 'i_demo2', desc: 'UI/UX Design Sprint & Figma Design System', qty: 1, rate: 1800 }
    ],
    ledger: []
  };

  function openCrmDb(cb) {
    if (typeof indexedDB === 'undefined') { cb(null); return; }
    if (typeof window !== 'undefined' && window.location && window.location.protocol === 'file:') {
      cb(null);
      return;
    }
    var settled = false;
    function finish(db) {
      if (settled) return;
      settled = true;
      cb(db);
    }
    try {
      var req = indexedDB.open('CraftLeafInvoiceCRM', 1);
      req.onupgradeneeded = function (e) {
        var db = e.target.result;
        if (!db.objectStoreNames.contains('kv')) {
          db.createObjectStore('kv');
        }
      };
      req.onsuccess = function (e) { finish(e.target.result); };
      req.onerror = function () { finish(null); };
      req.onblocked = function () { finish(null); };
      setTimeout(function () { finish(null); }, 400);
    } catch (_e) {
      finish(null);
    }
  }

  function persistCrm() {
    var raw = JSON.stringify(crmData);
    try { localStorage.setItem(CRM_LS_KEY, raw); } catch (_e) {}
    openCrmDb(function (db) {
      if (!db) return;
      try {
        var tx = db.transaction('kv', 'readwrite');
        tx.objectStore('kv').put(crmData, 'crm_bundle');
      } catch (_e2) {}
    });
  }

  function loadCrm(done) {
    try {
      var saved = localStorage.getItem(CRM_LS_KEY);
      if (saved) {
        var parsed = JSON.parse(saved);
        if (parsed && Array.isArray(parsed.clients)) crmData = parsed;
      }
    } catch (_e) {}
    openCrmDb(function (db) {
      if (!db) { done(); return; }
      try {
        var tx = db.transaction('kv', 'readonly');
        var getReq = tx.objectStore('kv').get('crm_bundle');
        getReq.onsuccess = function () {
          if (getReq.result && Array.isArray(getReq.result.clients)) {
            crmData = getReq.result;
          }
          done();
        };
        getReq.onerror = function () { done(); };
      } catch (_e2) {
        done();
      }
    });
  }

  // =========================================================================
  // Browser App State & Live Preview Rendering
  // =========================================================================
  var todayIso = localIsoDate();
  var dueIso = localIsoDate(14);

  var state = {
    lang: 'en',
    templateKey: 'freelance',
    paper: 'a4',
    crmTab: 'clients',
    previewMode: 'invoice',
    stmt: {
      useDemo: true,
      includeDupDemo: false,
      clientName: 'Acme Product Labs Inc.',
      currency: 'USD',
      statementDate: todayIso,
      resolvedDuplicates: {},
      confirmedBalancesCurrent: false
    },
    unb: {
      useDemo: true,
      includeConflictDemo: false,
      clientName: 'Acme Product Labs Inc.',
      confirmInv: 'INV-2026-112',
      confirmDate: todayIso,
      statusMsg: '',
      timeEntries: SAMPLE_UNBILLED_TIMESHEET.slice(),
      registerEntries: SAMPLE_UNBILLED_REGISTER.slice()
    },
    ov: {
      useDemo: true,
      feedARows: SAMPLE_OVERLAP_WORKED_ROWS.slice(),
      feedBRows: []
    },
    pq: {
      useDemo: true,
      quoteRows: SAMPLE_PROGRESS_QUOTE.slice(),
      historyRows: SAMPLE_PROGRESS_HISTORY.slice(),
      draftRows: SAMPLE_PROGRESS_DRAFT_OVER.slice()
    },
    retainer: {
      useDemo: true,
      rolloverMonths: 2,
      rolloverCapHours: '',
      overageRateUsd: 120,
      rows: SAMPLE_RETAINER_WORKED.slice()
    },
    doc: {
      docType: 'invoice',
      docLang: 'en',
      currency: 'USD',
      invNumber: 'INV-2026-042',
      issueDate: todayIso,
      dueDate: dueIso,
      senderName: '',
      senderDetails: '',
      clientName: '',
      clientDetails: '',
      items: [],
      discountType: 'percent',
      discountValue: 0,
      taxLabel: 'Sales Tax',
      taxRate: 0,
      amountPaid: 0,
      terms: 'Net 14 Days',
      paymentInfo: '',
      notes: '',
      accentColor: '#1e3a8a',
      logoDataUrl: '',
      hideFooter: true,
      qrUrl: 'https://963239327.github.io/craftleaf-studio/',
      qrCaption: 'Scan QR or visit payment link to pay online'
    }
  };

  function $(id) { return document.getElementById(id); }

  function isPro() {
    return !!(root.CraftLeafSDK && root.CraftLeafSDK.isUnlocked('invoicePro', 'INVPRO'));
  }

  function applyTemplateToDoc(tplKey) {
    var t = TEMPLATES[resolveTemplateKey(tplKey)];
    state.templateKey = t.id;
    state.doc.docType = t.docType;
    state.doc.docLang = t.docLang;
    state.doc.currency = t.currency;
    state.doc.taxLabel = t.taxLabel;
    state.doc.taxRate = t.taxRate;
    state.doc.discountType = t.discountType;
    state.doc.discountValue = t.discountValue;
    state.doc.amountPaid = t.amountPaidOverride || 0;
    state.doc.terms = t.terms;
    state.doc.senderName = t.senderName;
    state.doc.senderDetails = t.senderDetails;
    state.doc.clientName = t.clientName;
    state.doc.clientDetails = t.clientDetails;
    state.doc.paymentInfo = t.paymentInfo;
    state.doc.notes = t.notes;
    state.doc.items = t.items.map(function (it) {
      return { desc: it.desc, qty: it.qty, rate: it.rate };
    });
  }

  // #31: an untouched sample is never saved, and the invoice that a template, a
  // reopened entry or imported hours replaced is held until the user takes it back.
  var defaultDoc = JSON.parse(JSON.stringify(state.doc));
  var pristineDoc = null; // JSON of the sample on screen while nobody has edited it
  var heldDoc = null;
  var heldStored = false;

  function isUserDoc(doc) {
    if (['invNumber', 'logoDataUrl', 'accentColor'].some(function (k) { return doc[k] !== defaultDoc[k]; })) return true;
    return !Object.keys(TEMPLATES).some(function (k) {
      var t = TEMPLATES[k];
      return ['docType', 'docLang', 'currency', 'taxLabel', 'taxRate', 'discountType', 'discountValue', 'terms', 'senderName', 'senderDetails', 'clientName', 'clientDetails', 'paymentInfo', 'notes'].every(function (f) { return doc[f] === t[f]; }) &&
        doc.amountPaid === (t.amountPaidOverride || 0) &&
        doc.items.length === t.items.length &&
        t.items.every(function (it, i) { return doc.items[i].desc === it.desc && doc.items[i].qty === it.qty && doc.items[i].rate === it.rate; });
    });
  }

  function readStoredDoc(key) {
    try {
      var parsed = JSON.parse(localStorage.getItem(key) || 'null');
      if (parsed && Array.isArray(parsed.items) && parsed.items.length > 0) return Object.assign({}, defaultDoc, parsed);
    } catch (_e) {}
    return null;
  }

  function holdDoc(doc) {
    if (!isUserDoc(doc)) return;
    heldDoc = JSON.parse(JSON.stringify(doc));
    heldStored = false;
  }

  function storeHeldDoc() {
    try {
      localStorage.setItem(HELD_LS_KEY, JSON.stringify(heldDoc));
      return true;
    } catch (_e) { return false; }
  }

  function saveDraft() {
    var raw = JSON.stringify(state.doc);
    if (raw === pristineDoc) return;
    pristineDoc = null;
    // The stored draft may be the only copy of the held invoice: keep that one first.
    if (heldDoc && !heldStored) heldStored = storeHeldDoc();
    if (heldDoc && !heldStored) return;
    try {
      localStorage.setItem(DRAFT_LS_KEY, raw);
    } catch (_e) {}
  }

  function restoreHeldDoc() {
    var back = heldDoc;
    if (!back) return;
    heldDoc = null;
    holdDoc(state.doc);
    if (!heldDoc) {
      try { localStorage.removeItem(HELD_LS_KEY); } catch (_e) {}
    }
    state.doc = back;
    pristineDoc = null;
    state.previewMode = 'invoice';
    syncInputsFromDoc();
    updateInvoicePreview();
  }

  function discardHeldDoc() {
    try {
      localStorage.removeItem(HELD_LS_KEY);
      if (pristineDoc) localStorage.removeItem(DRAFT_LS_KEY);
    } catch (_e) {}
    heldDoc = null;
    renderHeldDocBar();
  }

  function renderHeldDocBar() {
    var bar = $('heldDocBar');
    if (!bar) return;
    bar.style.display = heldDoc ? '' : 'none';
    if (!heldDoc) return;
    var zh = state.lang === 'zh';
    var who = [heldDoc.invNumber, heldDoc.clientName].filter(Boolean).join(' · ');
    $('heldDocText').textContent = zh ? '你之前填写的发票已保留：' + who : 'Your earlier invoice is kept: ' + who;
    $('heldDocRestoreBtn').textContent = zh ? '换回之前的发票' : 'Bring it back';
    $('heldDocDiscardBtn').textContent = zh ? '删除它' : 'Delete it';
  }

  function syncInputsFromDoc() {
    $('docTypeSelect').value = state.doc.docType;
    $('docLangSelect').value = state.doc.docLang;
    $('currencySelect').value = state.doc.currency;
    $('invNumInput').value = state.doc.invNumber;
    $('issueDateInput').value = state.doc.issueDate;
    $('dueDateInput').value = state.doc.dueDate;
    $('senderNameInput').value = state.doc.senderName;
    $('senderDetailsInput').value = state.doc.senderDetails;
    $('clientNameInput').value = state.doc.clientName;
    $('clientDetailsInput').value = state.doc.clientDetails;
    $('discTypeSelect').value = state.doc.discountType;
    $('discValInput').value = state.doc.discountValue;
    $('taxLabelInput').value = state.doc.taxLabel;
    $('taxRateInput').value = state.doc.taxRate;
    $('amtPaidInput').value = state.doc.amountPaid;
    $('termsInput').value = state.doc.terms;
    $('payInfoInput').value = state.doc.paymentInfo;
    $('notesInput').value = state.doc.notes;
    $('customColorPicker').value = state.doc.accentColor;
    $('hideFooterChk').checked = !!state.doc.hideFooter;
    $('qrUrlInput').value = state.doc.qrUrl || '';
    $('qrCaptionInput').value = state.doc.qrCaption || '';
    renderLineItemEditors();
  }

  function renderLineItemEditors() {
    var list = $('lineItemsList');
    list.innerHTML = '';
    var totals = calculateTotals(state.doc);
    state.doc.items.forEach(function (it, idx) {
      var row = document.createElement('div');
      row.className = 'line-item-editor-row';

      var descInp = document.createElement('input');
      descInp.type = 'text';
      descInp.className = 'input';
      descInp.placeholder = state.lang === 'zh' ? '服务描述 / 项目明细' : 'Service or Deliverable Description';
      var zh = state.lang === 'zh', n = idx + 1;
      descInp.setAttribute('aria-label', zh ? '第 ' + n + ' 项：描述' : 'Item ' + n + ' description');
      descInp.value = it.desc;
      descInp.addEventListener('input', function (e) {
        state.doc.items[idx].desc = e.target.value;
        updateInvoicePreview();
      });

      var qtyInp = document.createElement('input');
      qtyInp.type = 'number';
      qtyInp.step = 'any';
      qtyInp.min = '0';
      qtyInp.className = 'input';
      qtyInp.title = 'Qty';
      qtyInp.setAttribute('aria-label', zh ? '第 ' + n + ' 项：数量' : 'Item ' + n + ' quantity');
      qtyInp.value = it.qty;
      qtyInp.addEventListener('input', function (e) {
        state.doc.items[idx].qty = Number(e.target.value) || 0;
        amtChip.textContent = formatMoney(state.doc.items[idx].qty * state.doc.items[idx].rate, state.doc.currency);
        updateInvoicePreview();
      });

      var rateInp = document.createElement('input');
      rateInp.type = 'number';
      rateInp.step = 'any';
      rateInp.min = '0';
      rateInp.className = 'input';
      rateInp.title = 'Rate';
      rateInp.setAttribute('aria-label', zh ? '第 ' + n + ' 项：单价' : 'Item ' + n + ' rate');
      rateInp.value = it.rate;
      rateInp.addEventListener('input', function (e) {
        state.doc.items[idx].rate = Number(e.target.value) || 0;
        amtChip.textContent = formatMoney(state.doc.items[idx].qty * state.doc.items[idx].rate, state.doc.currency);
        updateInvoicePreview();
      });

      var amtChip = document.createElement('div');
      amtChip.className = 'line-amt-chip';
      amtChip.textContent = formatMoney(totals.lineAmounts[idx] || 0, state.doc.currency);

      var delBtn = document.createElement('button');
      delBtn.type = 'button';
      delBtn.className = 'icon-del-btn';
      delBtn.textContent = '×';
      delBtn.title = 'Remove';
      delBtn.setAttribute('aria-label', zh ? '删除第 ' + n + ' 项' : 'Remove item ' + n);
      delBtn.addEventListener('click', function () {
        if (state.doc.items.length <= 1) {
          state.doc.items[0] = { desc: '', qty: 1, rate: 0 };
        } else {
          state.doc.items.splice(idx, 1);
        }
        renderLineItemEditors();
        updateInvoicePreview();
      });

      row.appendChild(descInp);
      row.appendChild(qtyInp);
      row.appendChild(rateInp);
      row.appendChild(amtChip);
      row.appendChild(delBtn);
      list.appendChild(row);
    });
  }

  function escapeHtml(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function getActiveStatementEntries() {
    if (!state.stmt.useDemo && crmData.ledger.length > 0) {
      return crmData.ledger;
    }
    var base = SAMPLE_STATEMENT_LEDGER.slice();
    if (state.stmt.includeDupDemo) {
      base.push(SAMPLE_STATEMENT_DUPLICATE_ROW);
    }
    return base;
  }

  function renderStatementPaperDom(paperEl) {
    var unlocked = isPro();
    var d = state.doc;
    var effectiveAccent = unlocked ? (d.accentColor || '#1e3a8a') : '#1e3a8a';
    paperEl.style.setProperty('--inv-accent', effectiveAccent);
    paperEl.classList.toggle('paper-letter', state.paper === 'letter');
    while (paperEl.firstChild) paperEl.removeChild(paperEl.firstChild);

    var stmt = computeOpenItemStatement(getActiveStatementEntries(), {
      clientName: state.stmt.clientName,
      currency: state.stmt.currency,
      statementDate: state.stmt.statementDate || todayIso,
      resolvedDuplicates: state.stmt.resolvedDuplicates,
      confirmedBalancesCurrent: state.stmt.confirmedBalancesCurrent
    });

    var isZh = d.docLang === 'zh';
    var isBi = d.docLang === 'bilingual';
    var headingText = isBi ? 'STATEMENT OF OPEN INVOICES / 未结账单对账单' : (isZh ? '客户未结账单对账单' : 'STATEMENT OF OPEN INVOICES');
    var noticeText = isBi
      ? 'Summary of open & partially paid invoices only (NOT a new invoice). Settled bills and estimates are omitted. / 仅汇总当前未结清发票尾款（非新开发票），已结清账单与报价单已自动剔除。'
      : (isZh
        ? '本单据为未结清账单余额对账摘要（非新开发票），请按下方原发票编号核对付款；已结清账单与报价单不在此列。'
        : 'Open-Item Account Summary (NOT a new invoice) — Please remit referencing the original invoice numbers below. Settled bills and estimates are omitted.');

    var topWrap = document.createElement('div');

    // Header
    var header = document.createElement('div');
    header.className = 'inv-header';
    var brandBox = document.createElement('div');
    brandBox.className = 'inv-brand-box';
    if (unlocked && d.logoDataUrl) {
      var logoImg = document.createElement('img');
      logoImg.className = 'inv-logo-img';
      logoImg.src = d.logoDataUrl;
      logoImg.alt = 'Brand Logo';
      logoImg.style.maxHeight = '54px';
      brandBox.appendChild(logoImg);
    }
    var senderH2 = document.createElement('h2');
    senderH2.className = 'inv-sender-name';
    senderH2.textContent = d.senderName || 'Northstar Independent Studio';
    brandBox.appendChild(senderH2);
    var senderPre = document.createElement('div');
    senderPre.className = 'inv-preline';
    senderPre.textContent = d.senderDetails || '';
    brandBox.appendChild(senderPre);

    var metaBox = document.createElement('div');
    metaBox.className = 'inv-doc-meta';
    var badge = document.createElement('div');
    badge.className = 'inv-doc-badge';
    badge.style.fontSize = '21px';
    badge.textContent = headingText;
    metaBox.appendChild(badge);

    var metaGrid = document.createElement('div');
    metaGrid.className = 'inv-meta-grid';
    function addMetaPair(lbl, val) {
      var s1 = document.createElement('span');
      s1.className = 'inv-meta-label';
      s1.textContent = lbl;
      var s2 = document.createElement('span');
      s2.className = 'inv-meta-val';
      s2.textContent = val;
      metaGrid.appendChild(s1);
      metaGrid.appendChild(s2);
    }
    addMetaPair(isZh ? '对账日期:' : 'Statement Date:', stmt.statementDate || todayIso);
    addMetaPair(isZh ? '结算币种:' : 'Currency:', stmt.currency);
    addMetaPair(isZh ? '未结笔数:' : 'Open Invoices:', String(stmt.openItems.length));
    addMetaPair(isZh ? '数据来源:' : 'Source:', state.stmt.useDemo ? 'Worked Example ($170 Demo)' : 'Local Studio Ledger');
    metaBox.appendChild(metaGrid);

    header.appendChild(brandBox);
    header.appendChild(metaBox);
    topWrap.appendChild(header);

    var noticeDiv = document.createElement('div');
    noticeDiv.className = 'inv-stmt-notice';
    noticeDiv.textContent = noticeText;
    topWrap.appendChild(noticeDiv);

    // Parties & Total Outstanding Box
    var parties = document.createElement('div');
    parties.className = 'inv-parties';
    var clientCol = document.createElement('div');
    var kicker1 = document.createElement('div');
    kicker1.className = 'inv-section-kicker';
    kicker1.textContent = isZh ? '对账客户 (Statement For)' : 'Statement For (Single Client)';
    var cNameEl = document.createElement('div');
    cNameEl.className = 'inv-client-name';
    cNameEl.textContent = stmt.clientName || 'Select a Client';
    var cDetEl = document.createElement('div');
    cDetEl.className = 'inv-preline';
    cDetEl.textContent = stmt.clientDetails || '';
    clientCol.appendChild(kicker1);
    clientCol.appendChild(cNameEl);
    clientCol.appendChild(cDetEl);

    var sumHighlight = document.createElement('div');
    sumHighlight.className = 'inv-summary-highlight';
    var kicker2 = document.createElement('div');
    kicker2.className = 'inv-section-kicker';
    kicker2.style.marginBottom = '2px';
    kicker2.textContent = isZh ? '当前未结总额' : 'Total Outstanding';
    var hiAmt = document.createElement('div');
    hiAmt.className = 'inv-highlight-amt';
    hiAmt.textContent = (stmt.status === 'DUPLICATE_INVOICE_CONFLICT' || stmt.status === 'MISSING_INVOICE_NUMBER')
      ? (isZh ? '⚠️ 需先消除重号' : '⚠️ Resolve Conflict')
      : stmt.formattedTotalOutstanding;
    var hiSub = document.createElement('div');
    hiSub.style.fontSize = '11.5px';
    hiSub.style.color = '#64748b';
    hiSub.style.marginTop = '2px';
    hiSub.textContent = stmt.confirmedBalancesCurrent
      ? (isZh ? '✓ 已确认截至对账日收款已入账' : '✓ Balances confirmed current by sender')
      : (isZh ? '待勾选确认收款余额后方可打印导出' : 'Pending sender balance confirmation checkbox');
    sumHighlight.appendChild(kicker2);
    sumHighlight.appendChild(hiAmt);
    sumHighlight.appendChild(hiSub);

    parties.appendChild(clientCol);
    parties.appendChild(sumHighlight);
    topWrap.appendChild(parties);

    // Table or Conflict Alert
    if (stmt.status === 'DUPLICATE_INVOICE_CONFLICT' || stmt.status === 'MISSING_INVOICE_NUMBER') {
      var warnBox = document.createElement('div');
      warnBox.className = 'stmt-conflict-box';
      warnBox.textContent = stmt.status === 'MISSING_INVOICE_NUMBER'
        ? 'Action required: One or more invoices for this client have a blank Invoice #. Assign unique invoice numbers before issuing a statement.'
        : 'Action required: Multiple saved versions exist for Invoice ' + stmt.duplicateConflicts.map(function (d) { return d.invNumber; }).join(', ') + '. Resolve which version is current in the left panel so no invoice is counted twice.';
      topWrap.appendChild(warnBox);
    } else {
      var tbl = document.createElement('table');
      tbl.className = 'inv-table';
      var thead = document.createElement('thead');
      var hr = document.createElement('tr');
      var cols = isZh
        ? [['原发票编号', ''], ['开票日期', ''], ['到期日', ''], ['发票总额', 'num'], ['已付金额', 'num'], ['待付尾款', 'num']]
        : [['Invoice #', ''], ['Issue Date', ''], ['Due Date', ''], ['Invoice Total', 'num'], ['Paid to Date', 'num'], ['Remaining Balance', 'num']];
      for (var hc = 0; hc < cols.length; hc++) {
        var th = document.createElement('th');
        th.textContent = cols[hc][0];
        if (cols[hc][1]) th.className = cols[hc][1];
        hr.appendChild(th);
      }
      thead.appendChild(hr);
      tbl.appendChild(thead);

      var tbody = document.createElement('tbody');
      if (stmt.openItems.length === 0) {
        var emptyTr = document.createElement('tr');
        var emptyTd = document.createElement('td');
        emptyTd.colSpan = 6;
        emptyTd.style.textAlign = 'center';
        emptyTd.style.color = '#64748b';
        emptyTd.textContent = isZh ? '当前客户在该币种下无未结清账单（余额 $0.00）。' : 'No unpaid invoices for this client and currency ($0.00 outstanding).';
        emptyTr.appendChild(emptyTd);
        tbody.appendChild(emptyTr);
      } else {
        for (var rIdx = 0; rIdx < stmt.openItems.length; rIdx++) {
          var rowItem = stmt.openItems[rIdx];
          var tr = document.createElement('tr');

          var tdInv = document.createElement('td');
          var stInv = document.createElement('strong');
          stInv.textContent = rowItem.invNumber;
          tdInv.appendChild(stInv);
          if (rowItem.isOverdue) {
            var ov = document.createElement('span');
            ov.className = 'inv-overdue-pill';
            ov.textContent = isZh ? '逾期' : 'Past Due';
            tdInv.appendChild(ov);
          }

          var tdIssue = document.createElement('td');
          tdIssue.textContent = rowItem.issueDate || '—';

          var tdDue = document.createElement('td');
          tdDue.textContent = rowItem.dueDate || '—';

          var tdTot = document.createElement('td');
          tdTot.className = 'num';
          tdTot.textContent = formatMoney(rowItem.total, stmt.currency);

          var tdPaid = document.createElement('td');
          tdPaid.className = 'num';
          tdPaid.textContent = formatMoney(rowItem.amountPaid, stmt.currency);

          var tdRem = document.createElement('td');
          tdRem.className = 'num';
          var stRem = document.createElement('strong');
          stRem.textContent = formatMoney(rowItem.remainingBalance, stmt.currency);
          tdRem.appendChild(stRem);

          tr.appendChild(tdInv);
          tr.appendChild(tdIssue);
          tr.appendChild(tdDue);
          tr.appendChild(tdTot);
          tr.appendChild(tdPaid);
          tr.appendChild(tdRem);
          tbody.appendChild(tr);
        }
      }
      tbl.appendChild(tbody);
      topWrap.appendChild(tbl);

      var totWrap = document.createElement('div');
      totWrap.className = 'inv-totals-wrap';
      var totBox = document.createElement('div');
      totBox.className = 'inv-totals-box';
      var totRow = document.createElement('div');
      totRow.className = 'inv-tot-row grand';
      var lblSpan = document.createElement('span');
      lblSpan.textContent = isZh ? '未结清应付合计' : 'Total Outstanding';
      var valSpan = document.createElement('span');
      valSpan.textContent = stmt.formattedTotalOutstanding;
      totRow.appendChild(lblSpan);
      totRow.appendChild(valSpan);
      totBox.appendChild(totRow);
      totWrap.appendChild(totBox);
      topWrap.appendChild(totWrap);
    }

    var botWrap = document.createElement('div');
    var botGrid = document.createElement('div');
    botGrid.className = 'inv-bottom-grid';
    var notesCol = document.createElement('div');
    notesCol.className = 'inv-notes-col';
    if (d.paymentInfo) {
      var pk = document.createElement('div');
      pk.className = 'inv-section-kicker';
      pk.textContent = isZh ? '收款账户与汇款说明' : 'Remittance & Payment Instructions';
      var pp = document.createElement('div');
      pp.className = 'inv-preline';
      pp.style.marginBottom = '10px';
      pp.textContent = d.paymentInfo;
      notesCol.appendChild(pk);
      notesCol.appendChild(pp);
    }
    botGrid.appendChild(notesCol);
    botWrap.appendChild(botGrid);

    if (!unlocked || !d.hideFooter) {
      var ftr = document.createElement('div');
      ftr.className = 'inv-footer-brand';
      ftr.textContent = (DOC_LABELS[d.docLang] || DOC_LABELS.en).freeFooter;
      botWrap.appendChild(ftr);
    }

    paperEl.appendChild(topWrap);
    paperEl.appendChild(botWrap);
  }

  function getActiveUnbilledTimeEntries() {
    if (state.unb.useDemo) {
      return state.unb.includeConflictDemo
        ? [SAMPLE_UNBILLED_CONFLICT_ROW, SAMPLE_UNBILLED_TIMESHEET[1], SAMPLE_UNBILLED_TIMESHEET[2], SAMPLE_UNBILLED_TIMESHEET[3]]
        : state.unb.timeEntries;
    }
    return state.unb.timeEntries;
  }

  function renderUnbilledPaperDom(paperEl) {
    while (paperEl.firstChild) paperEl.removeChild(paperEl.firstChild);
    var unlocked = isPro();
    var d = state.doc;
    var isZh = d.docLang === 'zh';
    var effectiveAccent = unlocked ? (d.accentColor || '#1e3a8a') : '#1e3a8a';
    paperEl.style.setProperty('--inv-accent', effectiveAccent);
    paperEl.classList.toggle('paper-letter', state.paper === 'letter');

    var res = evaluateUnbilledHours(getActiveUnbilledTimeEntries(), state.unb.registerEntries, {
      clientName: state.unb.clientName
    });

    var topWrap = document.createElement('div');
    var header = document.createElement('div');
    header.className = 'inv-header';

    var brandBox = document.createElement('div');
    brandBox.className = 'inv-brand-box';
    var sName = document.createElement('h2');
    sName.className = 'inv-sender-name';
    sName.textContent = d.senderName || 'Your Studio / Name';
    brandBox.appendChild(sName);

    var metaBox = document.createElement('div');
    metaBox.className = 'inv-doc-meta';
    var badge = document.createElement('div');
    badge.className = 'inv-doc-badge';
    badge.style.fontSize = '19px';
    badge.textContent = isZh ? '未开票工时核查单' : 'UNBILLED HOURS CHECK';
    metaBox.appendChild(badge);

    header.appendChild(brandBox);
    header.appendChild(metaBox);
    topWrap.appendChild(header);

    var noticeDiv = document.createElement('div');
    noticeDiv.className = 'inv-stmt-notice';
    noticeDiv.textContent = isZh
      ? '预览仅做工时核对，绝不改动登记簿；即使历史发票尚未回款，其已登记工时也会自动从下一张账单中剔除。'
      : 'Preview changes nothing: entries recorded on an issued invoice (even if unpaid) and non-billable rows are excluded from your next draft.';
    topWrap.appendChild(noticeDiv);

    var parties = document.createElement('div');
    parties.className = 'inv-parties';
    var cCol = document.createElement('div');
    var k1 = document.createElement('div');
    k1.className = 'inv-section-kicker';
    k1.textContent = isZh ? '核查客户 (Single Client)' : 'Client (Isolated)';
    var cn = document.createElement('div');
    cn.className = 'inv-client-name';
    cn.textContent = res.clientName || '—';
    cCol.appendChild(k1);
    cCol.appendChild(cn);

    var hiBox = document.createElement('div');
    hiBox.className = 'inv-summary-highlight';
    var k2 = document.createElement('div');
    k2.className = 'inv-section-kicker';
    k2.textContent = isZh ? '可计入下一张发票工时' : 'Unbilled Draft Hours';
    var hiAmt = document.createElement('div');
    hiAmt.className = 'inv-highlight-amt';
    hiAmt.textContent = res.status === 'READY' ? res.formattedUnbilled : (isZh ? '⚠️ 需人工复核冲突' : '⚠️ Review Conflict');
    hiBox.appendChild(k2);
    hiBox.appendChild(hiAmt);
    parties.appendChild(cCol);
    parties.appendChild(hiBox);
    topWrap.appendChild(parties);

    if (res.status !== 'READY') {
      var wBox = document.createElement('div');
      wBox.className = 'stmt-conflict-box';
      wBox.textContent = res.issues.map(function (x) { return '[' + x.entryId + '] ' + x.detail; }).join(' ');
      topWrap.appendChild(wBox);
    } else {
      var tbl = document.createElement('table');
      tbl.className = 'inv-table';
      var thead = document.createElement('thead');
      var hr = document.createElement('tr');
      var cols = [['Entry ID', ''], ['Date', ''], ['Task / Status', ''], ['Minutes', 'num'], ['Outcome', '']];
      for (var c = 0; c < cols.length; c++) {
        var th = document.createElement('th');
        th.textContent = cols[c][0];
        if (cols[c][1]) th.className = cols[c][1];
        hr.appendChild(th);
      }
      thead.appendChild(hr);
      tbl.appendChild(thead);

      var tbody = document.createElement('tbody');
      function appendRow(idTxt, dateTxt, descTxt, minVal, outTxt, highlight) {
        var tr = document.createElement('tr');
        var td0 = document.createElement('td');
        var st = document.createElement('strong');
        st.textContent = idTxt;
        td0.appendChild(st);
        var td1 = document.createElement('td');
        td1.textContent = dateTxt || '—';
        var td2 = document.createElement('td');
        td2.textContent = descTxt || '—';
        var td3 = document.createElement('td');
        td3.className = 'num';
        td3.textContent = String(minVal) + 'm (' + (minVal / 60).toFixed(2) + 'h)';
        var td4 = document.createElement('td');
        td4.textContent = outTxt;
        td4.style.fontWeight = highlight ? '800' : '600';
        td4.style.color = highlight ? '#059669' : '#64748b';
        tr.appendChild(td0);
        tr.appendChild(td1);
        tr.appendChild(td2);
        tr.appendChild(td3);
        tr.appendChild(td4);
        tbody.appendChild(tr);
      }
      res.unbilledRows.forEach(function (r) {
        appendRow(r.entryId, r.date, r.description, r.minutes, 'INCLUDE ON NEXT INVOICE', true);
      });
      res.excludedBilledRows.forEach(function (r) {
        appendRow(r.entryId, r.date, r.description, r.minutes, 'Excluded (Billed on ' + r.invoiceNumber + ')', false);
      });
      res.excludedNonBillableRows.forEach(function (r) {
        appendRow(r.entryId, r.date, r.description, r.minutes, 'Excluded (Non-Billable)', false);
      });
      tbl.appendChild(tbody);
      topWrap.appendChild(tbl);
    }

    var botWrap = document.createElement('div');
    if (!unlocked || !d.hideFooter) {
      var ftr = document.createElement('div');
      ftr.className = 'inv-footer-brand';
      ftr.textContent = (DOC_LABELS[d.docLang] || DOC_LABELS.en).freeFooter;
      botWrap.appendChild(ftr);
    }
    paperEl.appendChild(topWrap);
    paperEl.appendChild(botWrap);
  }

  function getActiveOverlapRows() {
    return (state.ov.feedARows || []).concat(state.ov.feedBRows || []);
  }

  function renderOverlapPaperDom(paperEl) {
    while (paperEl.firstChild) paperEl.removeChild(paperEl.firstChild);
    var unlocked = isPro();
    var d = state.doc;
    var isZh = d.docLang === 'zh';
    var effectiveAccent = unlocked ? (d.accentColor || '#1e3a8a') : '#1e3a8a';
    paperEl.style.setProperty('--inv-accent', effectiveAccent);
    paperEl.classList.toggle('paper-letter', state.paper === 'letter');

    var res = evaluateBillableTimeOverlaps(getActiveOverlapRows());

    var topWrap = document.createElement('div');
    var header = document.createElement('div');
    header.className = 'inv-header';

    var brandBox = document.createElement('div');
    brandBox.className = 'inv-brand-box';
    var senderH2 = document.createElement('h2');
    senderH2.className = 'inv-sender-name';
    senderH2.textContent = isZh ? '跨客户计费工时重叠预检报告' : 'Cross-Client Billable Time Overlap Review';
    brandBox.appendChild(senderH2);
    var subMeta = document.createElement('div');
    subMeta.className = 'inv-preline';
    subMeta.textContent = isZh
      ? ('已核查计费行：' + res.checkedBillableCount + ' · 相接临界不误报：' + res.touchingBoundaryCount + ' · 非计费剔除：' + res.excludedNonBillableRows.length)
      : ('Billable Rows Checked: ' + res.checkedBillableCount + ' · Touching Boundaries Ignored: ' + res.touchingBoundaryCount + ' · Non-Billable Excluded: ' + res.excludedNonBillableRows.length);
    brandBox.appendChild(subMeta);

    var docMeta = document.createElement('div');
    docMeta.className = 'inv-doc-meta';
    var badge = document.createElement('div');
    badge.className = 'inv-doc-badge';
    badge.textContent = isZh ? '只读时段核查清单' : 'READ-ONLY OVERLAP CHECK';
    docMeta.appendChild(badge);
    var noteEl = document.createElement('div');
    noteEl.style.fontSize = '11px';
    noteEl.style.color = '#64748b';
    noteEl.style.marginTop = '4px';
    noteEl.textContent = isZh ? '绝不修改原始日志、不自动扣减工时、不生成账单' : 'Never edits logs, subtracts time, sets charges, or issues invoices';
    docMeta.appendChild(noteEl);

    header.appendChild(brandBox);
    header.appendChild(docMeta);
    topWrap.appendChild(header);

    var notice = document.createElement('div');
    notice.className = 'stmt-Excluded-note';
    notice.style.background = res.status === 'REVIEW_INPUT_ISSUES' ? '#fef2f2' : (res.overlaps.length > 0 ? '#fffbeb' : '#ecfdf5');
    notice.style.borderLeft = '4px solid ' + (res.status === 'REVIEW_INPUT_ISSUES' ? '#ef4444' : (res.overlaps.length > 0 ? '#d97706' : '#059669'));
    notice.style.padding = '9px 12px';
    notice.style.borderRadius = '8px';
    notice.style.fontSize = '12px';
    notice.style.margin = '12px 0';
    notice.textContent = isZh
      ? '提示说明：发现钟点重叠仅代表发账单前值得复核（并非认定计费违规）；首尾相接（如 10:15 结束紧接 10:15 开始）共享 0 分钟，绝不误报。'
      : 'Review Guidance: A flagged interval prompts pre-invoice review (not proof of improper billing). Touching boundaries (end == start, e.g., 10:15 followed by 10:15) share 0 minutes and are never flagged.';
    topWrap.appendChild(notice);

    if (res.issues.length > 0) {
      var errBox = document.createElement('div');
      errBox.className = 'stmt-conflict-box';
      errBox.style.display = 'block';
      errBox.style.marginBottom = '12px';
      var errTitle = document.createElement('strong');
      errTitle.textContent = isZh
        ? '⚠️ 存在缺失或歧义时间戳 / 重复行号（绝不按时长盲猜起止时间）：'
        : '⚠️ Ambiguous or Incomplete Input Flagged (Never Guessed from Duration):';
      errBox.appendChild(errTitle);
      res.issues.forEach(function (iss) {
        var line = document.createElement('div');
        line.style.marginTop = '4px';
        line.textContent = '• [' + iss.code + '] ' + iss.detail;
        errBox.appendChild(line);
      });
      topWrap.appendChild(errBox);
    }

    var tbl = document.createElement('table');
    tbl.className = 'inv-table';
    var thead = document.createElement('thead');
    var hr = document.createElement('tr');
    var cols = isZh
      ? ['重叠钟点区间', '重叠时长', '记录 1 (行号 · 客户 · 原区间)', '记录 2 (行号 · 客户 · 原区间)', '类型']
      : ['Shared Clock Window', 'Overlap', 'Row 1 (ID · Client · Span)', 'Row 2 (ID · Client · Span)', 'Scope'];
    cols.forEach(function (c) {
      var th = document.createElement('th');
      th.textContent = c;
      hr.appendChild(th);
    });
    thead.appendChild(hr);
    tbl.appendChild(thead);

    var tbody = document.createElement('tbody');
    if (res.overlaps.length === 0) {
      var trEmpty = document.createElement('tr');
      var tdEmpty = document.createElement('td');
      tdEmpty.colSpan = 5;
      tdEmpty.style.fontWeight = '700';
      tdEmpty.style.color = res.issues.length > 0 ? '#b91c1c' : '#059669';
      tdEmpty.textContent = res.issues.length > 0
        ? (isZh ? '请先修正上方缺失/歧义时间戳或重复 RowID 后再完成核查。' : 'Resolve the ambiguous/missing input rows above first to complete the overlap check.')
        : (isZh ? '✓ 未发现任何计费钟点重叠。' : '✓ 0 overlapping billable clock intervals found.');
      trEmpty.appendChild(tdEmpty);
      tbody.appendChild(trEmpty);
    } else {
      res.overlaps.forEach(function (ov) {
        var tr = document.createElement('tr');
        var cells = [
          ov.sharedWindow,
          ov.formattedOverlap,
          ov.rowIdA + ' · ' + ov.clientA + ' (' + ov.intervalA + ')',
          ov.rowIdB + ' · ' + ov.clientB + ' (' + ov.intervalB + ')',
          ov.scope === 'CROSS_CLIENT' ? (isZh ? '跨客户重叠' : 'Cross-Client') : (isZh ? '同客户重叠' : 'Same-Client')
        ];
        cells.forEach(function (val, idx) {
          var td = document.createElement('td');
          if (idx <= 1) {
            td.style.fontWeight = '800';
            td.style.color = '#b45309';
          }
          td.textContent = val;
          tr.appendChild(td);
        });
        tbody.appendChild(tr);
      });
    }
    tbl.appendChild(tbody);
    topWrap.appendChild(tbl);

    var botWrap = document.createElement('div');
    if (!unlocked || !d.hideFooter) {
      var ftr = document.createElement('div');
      ftr.className = 'inv-footer-brand';
      ftr.textContent = (DOC_LABELS[d.docLang] || DOC_LABELS.en).freeFooter;
      botWrap.appendChild(ftr);
    }
    paperEl.appendChild(topWrap);
    paperEl.appendChild(botWrap);
  }

  function renderProgressPaperDom(paperEl) {
    while (paperEl.firstChild) paperEl.removeChild(paperEl.firstChild);
    var unlocked = isPro();
    var d = state.doc;
    var isZh = d.docLang === 'zh';
    var effectiveAccent = unlocked ? (d.accentColor || '#1e3a8a') : '#1e3a8a';
    paperEl.style.setProperty('--inv-accent', effectiveAccent);
    paperEl.classList.toggle('paper-letter', state.paper === 'letter');

    var res = evaluateProgressQuoteAllowance(state.pq.quoteRows, state.pq.historyRows, state.pq.draftRows);

    var topWrap = document.createElement('div');
    var header = document.createElement('div');
    header.className = 'inv-header';
    var brandDiv = document.createElement('div');
    var titleH2 = document.createElement('h2');
    titleH2.className = 'inv-sender-name';
    titleH2.textContent = d.senderName || 'Studio';
    brandDiv.appendChild(titleH2);
    var subPre = document.createElement('div');
    subPre.className = 'inv-sender-meta';
    subPre.textContent = isZh
      ? '固定总价报价单分期进度额度核查表（只读核查单 · 绝不自动修改或发送发票）'
      : 'Pre-Send Fixed-Price Quote Progress Allowance Check Sheet (Read-Only · Never Edits or Sends Invoices)';
    brandDiv.appendChild(subPre);

    var rightDiv = document.createElement('div');
    rightDiv.className = 'inv-doc-badge-wrap';
    var badge = document.createElement('div');
    badge.className = 'inv-doc-type-badge';
    badge.textContent = isZh ? '报价分期核查单' : 'QUOTE ALLOWANCE CHECK';
    rightDiv.appendChild(badge);
    var metaLine = document.createElement('div');
    metaLine.className = 'inv-doc-meta';
    metaLine.textContent = (isZh ? '基准报价单: ' : 'Accepted Quote: ') + (res.quoteId || '—') + ' (' + res.currency + ' Pre-Tax)';
    rightDiv.appendChild(metaLine);

    header.appendChild(brandDiv);
    header.appendChild(rightDiv);
    topWrap.appendChild(header);

    if (res.reviewIssues.length > 0) {
      var holdBanner = document.createElement('div');
      holdBanner.style.cssText = 'background:#fef2f2;border:1.5px solid #fca5a5;color:#7f1d1d;padding:10px 12px;border-radius:8px;margin-bottom:12px;font-size:12px;';
      var holdTitle = document.createElement('strong');
      holdTitle.textContent = isZh
        ? ('🛑 已拦截人工复核（共 ' + res.reviewIssues.length + ' 项：漏映射 LineID / 贷项冲红 / 改版报价不自动猜测）：')
        : ('🛑 Held for Review (' + res.reviewIssues.length + ' item(s) — unmapped LineIDs, credit notes & changed quotes are never guessed):');
      holdBanner.appendChild(holdTitle);
      res.reviewIssues.forEach(function (iss) {
        var line = document.createElement('div');
        line.style.marginTop = '4px';
        line.textContent = '• [' + iss.code + '] ' + iss.detail;
        holdBanner.appendChild(line);
      });
      topWrap.appendChild(holdBanner);
    } else if (res.projectMasksLineOverage) {
      var maskBanner = document.createElement('div');
      maskBanner.style.cssText = 'background:#fffbeb;border:1.5px solid #fcd34d;color:#78350f;padding:10px 12px;border-radius:8px;margin-bottom:12px;font-size:12px;font-weight:600;';
      maskBanner.textContent = isZh
        ? ('⚠️ 总价掩盖分项超额预警：项目累计 (' + res.formattedProjectCumulativeAfterDraft + ') 仍低于总报价 (' + res.formattedTotalQuoted + ')，但单行已超出核准额度 ' + res.formattedTotalOverbilled + '！')
        : ('⚠️ Project-Total Trap Caught: Project cumulative (' + res.formattedProjectCumulativeAfterDraft + ' of ' + res.formattedTotalQuoted + ') looks under budget, but hides a ' + res.formattedTotalOverbilled + ' deliverable-line overage!');
      topWrap.appendChild(maskBanner);
    }

    var kpiBar = document.createElement('div');
    kpiBar.style.cssText = 'display:flex;justify-content:space-between;flex-wrap:wrap;gap:8px;padding:10px 12px;border-radius:8px;background:#eff6ff;border:1px solid #bfdbfe;margin-bottom:12px;font-size:12px;';
    var kpiL = document.createElement('strong');
    kpiL.textContent = (isZh ? '报价总额: ' : 'Accepted Quote: ') + res.formattedTotalQuoted +
      (isZh ? ' · 已发消耗: ' : ' · Issued Consumed: ') + res.formattedTotalIssuedConsumed +
      (isZh ? ' · 本次拟开: ' : ' · Proposed Draft: ') + res.formattedTotalProposedDraft;
    var kpiR = document.createElement('strong');
    kpiR.style.color = (res.status === 'READY_WITHIN_ALLOWANCE') ? '#047857' : '#b91c1c';
    kpiR.textContent = res.status === 'HOLD_FOR_REVIEW'
      ? (isZh ? '状态：待人工复核' : 'STATUS: HOLD FOR REVIEW')
      : (res.overbilledLineCount > 0
        ? ((isZh ? '分项超额: ' : 'EXCESS FLAGGED: ') + res.formattedTotalOverbilled)
        : ((isZh ? '开票后剩余可开: ' : 'REMAINING AFTER DRAFT: ') + res.formattedTotalRemainingAfterDraft));
    kpiBar.appendChild(kpiL);
    kpiBar.appendChild(kpiR);
    topWrap.appendChild(kpiBar);

    var tbl = document.createElement('table');
    tbl.className = 'inv-items-table';
    var thead = document.createElement('thead');
    var hr = document.createElement('tr');
    var hdrs = isZh
      ? ['行编码与交付项', '核准税前额', '已发消耗', '本次前可用', '拟开草稿', '结果/超额']
      : ['Line ID & Deliverable', 'Quoted Pre-Tax', 'Issued Billed', 'Avail. Before', 'Next Draft', 'After / Excess'];
    hdrs.forEach(function (lbl, idx) {
      var th = document.createElement('th');
      if (idx >= 1) th.className = 'num';
      th.textContent = lbl;
      hr.appendChild(th);
    });
    thead.appendChild(hr);
    tbl.appendChild(thead);

    var tbody = document.createElement('tbody');
    res.lineResults.forEach(function (lr) {
      var tr = document.createElement('tr');
      if (lr.overbilledExcessMinor > 0) tr.style.background = '#fef2f2';
      var outLabel = res.status === 'HOLD_FOR_REVIEW'
        ? 'HOLD FOR REVIEW'
        : (lr.overbilledExcessMinor > 0
          ? ('⚠️ OVER BY ' + lr.formattedOverbilledExcess)
          : ('✓ ' + lr.formattedRemainingAfterDraft + ' left'));
      var cols = [
        lr.lineId + ' · ' + lr.deliverable,
        lr.formattedQuoted,
        lr.formattedIssuedConsumed,
        lr.formattedAvailableBeforeDraft,
        lr.formattedProposedDraft,
        outLabel
      ];
      cols.forEach(function (val, cIdx) {
        var td = document.createElement('td');
        if (cIdx >= 1) td.className = 'num';
        if (cIdx === 0 || cIdx === 5) td.style.fontWeight = '700';
        if (cIdx === 5 && lr.overbilledExcessMinor > 0) td.style.color = '#b91c1c';
        if (cIdx === 5 && lr.overbilledExcessMinor === 0 && res.status === 'READY_WITHIN_ALLOWANCE') td.style.color = '#047857';
        td.textContent = val;
        tr.appendChild(td);
      });
      tbody.appendChild(tr);
    });
    tbl.appendChild(tbody);
    topWrap.appendChild(tbl);

    if (res.excludedDraftOrVoidRows.length > 0) {
      var exNote = document.createElement('div');
      exNote.style.cssText = 'margin-top:10px;font-size:11.5px;color:#475569;';
      exNote.textContent = (isZh ? '已自动忽略未发送草稿/作废行（不扣减额度）：' : 'Excluded unsent draft/void rows ($0 consumed): ') +
        res.excludedDraftOrVoidRows.map(function (x) { return x.docId + ' [' + x.status + ' ' + x.formattedAmount + ']'; }).join(', ');
      topWrap.appendChild(exNote);
    }

    var disc = document.createElement('div');
    disc.style.cssText = 'margin-top:12px;font-size:11px;color:#64748b;';
    disc.textContent = isZh
      ? '免责声明：仅供发单前操作核对参考（不构成法律、税务、财务或会计准则意见），不会修改或发送任何账单。'
      : 'Operational check sheet only (Not Legal, Tax, Financial, or Accounting Advice). Does not edit or send invoices.';
    topWrap.appendChild(disc);

    var botWrap = document.createElement('div');
    if (!unlocked || !d.hideFooter) {
      var ftr = document.createElement('div');
      ftr.className = 'inv-footer-brand';
      ftr.textContent = (DOC_LABELS[d.docLang] || DOC_LABELS.en).freeFooter;
      botWrap.appendChild(ftr);
    }
    paperEl.appendChild(topWrap);
    paperEl.appendChild(botWrap);
  }

  function updateInvoicePreview() {
    if (state.previewMode === 'statement') {
      renderStatementPaperDom($('invoicePaper'));
      return;
    }
    if (state.previewMode === 'unbilled') {
      renderUnbilledPaperDom($('invoicePaper'));
      return;
    }
    if (state.previewMode === 'overlap') {
      renderOverlapPaperDom($('invoicePaper'));
      return;
    }
    if (state.previewMode === 'progress') {
      renderProgressPaperDom($('invoicePaper'));
      return;
    }
    if (state.previewMode === 'retainer') {
      renderRetainerPaperDom($('invoicePaper'));
      return;
    }
    var unlocked = isPro();
    var d = state.doc;
    var labels = DOC_LABELS[d.docLang] || DOC_LABELS.en;
    var totals = calculateTotals(d);
    var paperEl = $('invoicePaper');

    var effectiveAccent = unlocked ? (d.accentColor || '#1e3a8a') : '#1e3a8a';
    paperEl.style.setProperty('--inv-accent', effectiveAccent);
    paperEl.classList.toggle('paper-letter', state.paper === 'letter');

    var docHeading = labels[d.docType] || labels.invoice;
    var logoHtml = (unlocked && d.logoDataUrl)
      ? '<img class="inv-logo-img" src="' + escapeHtml(d.logoDataUrl) + '" alt="Brand Logo" style="max-height:54px;" />'
      : '';

    var highlightTitle = d.docType === 'receipt' ? labels.amountPaidBox : (d.docType === 'quote' ? labels.quoteTotalBox : labels.amountDueBox);
    var highlightValue = d.docType === 'receipt'
      ? formatMoney(totals.amountPaid > 0 ? totals.amountPaid : totals.total, d.currency)
      : (d.docType === 'quote' ? formatMoney(totals.total, d.currency) : formatMoney(totals.balanceDue, d.currency));

    var rowsHtml = '';
    for (var i = 0; i < d.items.length; i++) {
      var it = d.items[i];
      rowsHtml += '<tr>' +
        '<td><strong>' + escapeHtml(it.desc || '—') + '</strong></td>' +
        '<td class="num">' + escapeHtml(it.qty) + '</td>' +
        '<td class="num">' + escapeHtml(formatMoney(it.rate, d.currency)) + '</td>' +
        '<td class="num"><strong>' + escapeHtml(formatMoney(totals.lineAmounts[i], d.currency)) + '</strong></td>' +
        '</tr>';
    }

    var totalsRowsHtml = '<div class="inv-tot-row"><span>' + escapeHtml(labels.subtotal) + '</span><span>' + formatMoney(totals.subtotal, d.currency) + '</span></div>';
    if (totals.roundingAdjustment !== 0) {
      totalsRowsHtml = '<div class="inv-tot-row"><span>' + escapeHtml(labels.rounding) + '</span><span>' + (totals.roundingAdjustment < 0 ? '-' : '') + formatMoney(Math.abs(totals.roundingAdjustment), d.currency) + '</span></div>' + totalsRowsHtml;
    }
    if (totals.discountAmount > 0) {
      var discSuffix = d.discountType === 'percent' ? ' (' + d.discountValue + '%)' : '';
      totalsRowsHtml += '<div class="inv-tot-row"><span>' + escapeHtml(labels.discount + discSuffix) + '</span><span>-' + formatMoney(totals.discountAmount, d.currency) + '</span></div>';
    }
    if (Number(d.taxRate) > 0 || (d.taxLabel && d.taxLabel.indexOf('Reverse') !== -1)) {
      totalsRowsHtml += '<div class="inv-tot-row"><span>' + escapeHtml((d.taxLabel || 'Tax') + ' (' + (Number(d.taxRate) || 0) + '%)') + '</span><span>' + formatMoney(totals.taxAmount, d.currency) + '</span></div>';
    }
    totalsRowsHtml += '<div class="inv-tot-row grand"><span>' + escapeHtml(labels.total) + '</span><span>' + formatMoney(totals.total, d.currency) + '</span></div>';
    if (totals.amountPaid > 0 || d.docType === 'receipt') {
      totalsRowsHtml += '<div class="inv-tot-row"><span>' + escapeHtml(labels.paid) + '</span><span>-' + formatMoney(totals.amountPaid, d.currency) + '</span></div>';
      totalsRowsHtml += '<div class="inv-tot-row balance"><span>' + escapeHtml(labels.balance) + '</span><span>' + formatMoney(totals.balanceDue, d.currency) + '</span></div>';
    }

    var qrHtml = '';
    if (unlocked && d.qrUrl && d.qrUrl.trim().length > 0) {
      var svgMarkup = generateQRSvg(d.qrUrl.trim(), effectiveAccent);
      if (svgMarkup) {
        qrHtml = '<div class="inv-qr-box">' +
          '<div class="inv-qr-svg-wrap">' + svgMarkup + '</div>' +
          '<div class="inv-qr-caption"><strong style="display:block;color:#0f172a;margin-bottom:3px;">' + escapeHtml(d.qrCaption || 'Scan to Pay Online') + '</strong>' +
          '<span>' + escapeHtml(d.qrUrl.trim()) + '</span></div></div>';
      }
    }

    var showCraftLeafFooter = !unlocked || !d.hideFooter;
    var footerHtml = showCraftLeafFooter
      ? '<div class="inv-footer-brand">' + escapeHtml(labels.freeFooter) + '</div>'
      : '';

    paperEl.innerHTML =
      '<div>' +
        '<div class="inv-header">' +
          '<div class="inv-brand-box">' +
            logoHtml +
            '<h2 class="inv-sender-name">' + escapeHtml(d.senderName || 'Your Studio / Name') + '</h2>' +
            '<div class="inv-preline">' + escapeHtml(d.senderDetails) + '</div>' +
          '</div>' +
          '<div class="inv-doc-meta">' +
            '<div class="inv-doc-badge">' + escapeHtml(docHeading) + '</div>' +
            '<div class="inv-meta-grid">' +
              '<span class="inv-meta-label">' + escapeHtml(labels.docNo) + ':</span><span class="inv-meta-val">' + escapeHtml(d.invNumber) + '</span>' +
              '<span class="inv-meta-label">' + escapeHtml(labels.issueDate) + ':</span><span class="inv-meta-val">' + escapeHtml(d.issueDate) + '</span>' +
              '<span class="inv-meta-label">' + escapeHtml(labels.dueDate) + ':</span><span class="inv-meta-val">' + escapeHtml(d.dueDate) + '</span>' +
              '<span class="inv-meta-label">' + escapeHtml(labels.terms) + ':</span><span class="inv-meta-val">' + escapeHtml(d.terms) + '</span>' +
            '</div>' +
          '</div>' +
        '</div>' +

        '<div class="inv-parties">' +
          '<div>' +
            '<div class="inv-section-kicker">' + escapeHtml(labels.billTo) + '</div>' +
            '<div class="inv-client-name">' + escapeHtml(d.clientName || 'Client Name') + '</div>' +
            '<div class="inv-preline">' + escapeHtml(d.clientDetails) + '</div>' +
          '</div>' +
          '<div class="inv-summary-highlight">' +
            '<div class="inv-section-kicker" style="margin-bottom:2px;">' + escapeHtml(highlightTitle) + '</div>' +
            '<div class="inv-highlight-amt">' + escapeHtml(highlightValue) + '</div>' +
            '<div style="font-size:11.5px;color:#64748b;margin-top:2px;">' + escapeHtml(d.currency + ' · ' + d.terms) + '</div>' +
          '</div>' +
        '</div>' +

        '<table class="inv-table">' +
          '<thead><tr>' +
            '<th>' + escapeHtml(labels.colDesc) + '</th>' +
            '<th class="num" style="width:88px;">' + escapeHtml(labels.colQty) + '</th>' +
            '<th class="num" style="width:116px;">' + escapeHtml(labels.colRate) + '</th>' +
            '<th class="num" style="width:124px;">' + escapeHtml(labels.colAmt) + '</th>' +
          '</tr></thead>' +
          '<tbody>' + rowsHtml + '</tbody>' +
        '</table>' +

        '<div class="inv-totals-wrap"><div class="inv-totals-box">' + totalsRowsHtml + '</div></div>' +
      '</div>' +

      '<div>' +
        '<div class="inv-bottom-grid">' +
          '<div class="inv-notes-col">' +
            (d.paymentInfo ? '<div class="inv-section-kicker">' + escapeHtml(labels.payHeading) + '</div><div class="inv-preline" style="margin-bottom:10px;">' + escapeHtml(d.paymentInfo) + '</div>' : '') +
            (d.notes ? '<div class="inv-section-kicker">' + escapeHtml(labels.notesHeading) + '</div><div class="inv-preline">' + escapeHtml(d.notes) + '</div>' : '') +
          '</div>' +
          qrHtml +
        '</div>' +
        footerHtml +
      '</div>';

    saveDraft();
    renderHeldDocBar();
  }

  function syncStatementControls() {
    var entries = getActiveStatementEntries();
    var clients = listStatementClients(entries);
    var clientSel = $('stmtClientSelect');
    var curSel = $('stmtCurrencySelect');
    if (!clientSel || !curSel) return;

    while (clientSel.firstChild) clientSel.removeChild(clientSel.firstChild);
    if (!clients.length) {
      var emptyOpt = document.createElement('option');
      emptyOpt.value = '';
      emptyOpt.textContent = state.lang === 'zh' ? '暂无台账客户' : 'No clients in ledger';
      clientSel.appendChild(emptyOpt);
    } else {
      var foundClient = null;
      for (var i = 0; i < clients.length; i++) {
        if (normalizeClientKey(clients[i].clientName) === normalizeClientKey(state.stmt.clientName)) {
          foundClient = clients[i];
          break;
        }
      }
      if (!foundClient) {
        foundClient = clients[0];
        state.stmt.clientName = foundClient.clientName;
      }
      for (var c = 0; c < clients.length; c++) {
        var opt = document.createElement('option');
        opt.value = clients[c].clientName;
        opt.textContent = clients[c].clientName;
        if (normalizeClientKey(clients[c].clientName) === foundClient.clientKey) opt.selected = true;
        clientSel.appendChild(opt);
      }

      while (curSel.firstChild) curSel.removeChild(curSel.firstChild);
      var availCurs = foundClient.currencies.length ? foundClient.currencies : ['USD'];
      if (availCurs.indexOf(state.stmt.currency) === -1) {
        state.stmt.currency = availCurs[0];
      }
      for (var k = 0; k < availCurs.length; k++) {
        var cOpt = document.createElement('option');
        cOpt.value = availCurs[k];
        cOpt.textContent = (CURRENCIES[availCurs[k]] && CURRENCIES[availCurs[k]].label) || availCurs[k];
        if (availCurs[k] === state.stmt.currency) cOpt.selected = true;
        curSel.appendChild(cOpt);
      }
    }

    if ($('stmtDateInput')) $('stmtDateInput').value = state.stmt.statementDate || todayIso;
    if ($('stmtConfirmBalancesChk')) $('stmtConfirmBalancesChk').checked = !!state.stmt.confirmedBalancesCurrent;

    var stmt = computeOpenItemStatement(entries, {
      clientName: state.stmt.clientName,
      currency: state.stmt.currency,
      statementDate: state.stmt.statementDate || todayIso,
      resolvedDuplicates: state.stmt.resolvedDuplicates,
      confirmedBalancesCurrent: state.stmt.confirmedBalancesCurrent
    });

    var exclEl = $('stmtExcludedBanner');
    if (exclEl) {
      var ex = stmt.excludedCounts;
      exclEl.textContent = state.lang === 'zh'
        ? ('自动隔离与过滤：已结清 ' + ex.settled + ' 笔 · 报价单 ' + ex.quotes + ' 笔 · 其他客户 ' + ex.otherClients + ' 笔' + (state.stmt.useDemo ? '（当前展示 $170 演示数据）' : '（本地台账）'))
        : ('Auto-excluded: ' + ex.settled + ' settled · ' + ex.quotes + ' quote(s) · ' + ex.otherClients + ' other-client bill(s)' + (state.stmt.useDemo ? ' ($170 worked demo active)' : ' (your local ledger)'));
    }

    var confBox = $('stmtConflictBox');
    if (confBox) {
      while (confBox.firstChild) confBox.removeChild(confBox.firstChild);
      if (stmt.duplicateConflicts.length > 0) {
        confBox.style.display = 'block';
        var title = document.createElement('strong');
        title.textContent = state.lang === 'zh'
          ? '⚠️ 检测到重复发票编号（必须由您指定保留哪一版，禁止重复累加）：'
          : '⚠️ Duplicate saved versions detected (pick 1 authoritative record so it is never counted twice):';
        confBox.appendChild(title);

        stmt.duplicateConflicts.forEach(function (dup) {
          dup.candidates.forEach(function (cand) {
            var optRow = document.createElement('div');
            optRow.className = 'stmt-conflict-option';
            var desc = document.createElement('span');
            desc.textContent = cand.invNumber + ' · ' + cand.status + ' · Paid ' + formatMoney(cand.amountPaid, stmt.currency) + ' / Rem ' + formatMoney(cand.remainingBalance, stmt.currency);
            var pickBtn = document.createElement('button');
            pickBtn.type = 'button';
            pickBtn.className = 'btn btn-xs btn-primary';
            pickBtn.textContent = state.lang === 'zh' ? '以此版为准' : 'Use This Version';
            pickBtn.addEventListener('click', function () {
              state.stmt.resolvedDuplicates[dup.invKey] = cand.id;
              syncStatementControls();
              updateInvoicePreview();
            });
            optRow.appendChild(desc);
            optRow.appendChild(pickBtn);
            confBox.appendChild(optRow);
          });
        });
      } else {
        confBox.style.display = 'none';
      }
    }
  }

  function syncUnbilledControls() {
    var tEntries = getActiveUnbilledTimeEntries();
    var clients = listTimesheetClients(tEntries);
    var cSel = $('unbClientSelect');
    if (!cSel) return;
    while (cSel.firstChild) cSel.removeChild(cSel.firstChild);
    if (clients.length > 0 && clients.indexOf(state.unb.clientName) === -1) {
      state.unb.clientName = clients[0];
    }
    for (var i = 0; i < clients.length; i++) {
      var opt = document.createElement('option');
      opt.value = clients[i];
      opt.textContent = clients[i];
      if (clients[i] === state.unb.clientName) opt.selected = true;
      cSel.appendChild(opt);
    }
    if ($('unbConfirmInvInput')) $('unbConfirmInvInput').value = state.unb.confirmInv || 'INV-2026-112';
    if ($('unbConfirmDateInput')) $('unbConfirmDateInput').value = state.unb.confirmDate || todayIso;

    var res = evaluateUnbilledHours(tEntries, state.unb.registerEntries, { clientName: state.unb.clientName });
    if ($('unbExcludedBanner')) {
      $('unbExcludedBanner').textContent = state.lang === 'zh'
        ? ('待开票草稿：' + res.formattedUnbilled + ' · 已剔除已开票 ' + res.excludedBilledRows.length + ' 笔 · 非计费 ' + res.excludedNonBillableRows.length + ' 笔 · 其他客户 ' + res.otherClientCount + ' 笔')
        : ('Draft ready: ' + res.formattedUnbilled + ' · Excluded: ' + res.excludedBilledRows.length + ' billed · ' + res.excludedNonBillableRows.length + ' non-billable · ' + res.otherClientCount + ' other-client');
    }
    var cBox = $('unbConflictBox');
    if (cBox) {
      while (cBox.firstChild) cBox.removeChild(cBox.firstChild);
      if (res.issues.length > 0) {
        cBox.style.display = 'block';
        res.issues.forEach(function (iss) {
          var div = document.createElement('div');
          div.textContent = '⚠️ [' + iss.entryId + '] ' + iss.detail;
          cBox.appendChild(div);
        });
      } else {
        cBox.style.display = 'none';
      }
    }
    if ($('unbStatusMsg')) {
      $('unbStatusMsg').textContent = state.unb.statusMsg || '';
    }
  }

  function syncOverlapControls() {
    var res = evaluateBillableTimeOverlaps(getActiveOverlapRows());
    if ($('ovSummaryBanner')) {
      if (res.status === 'REVIEW_INPUT_ISSUES') {
        $('ovSummaryBanner').textContent = state.lang === 'zh'
          ? ('⚠️ 发现 ' + res.issues.length + ' 项输入歧义/缺失行，请先修正后再依赖零重叠结论')
          : ('⚠️ ' + res.issues.length + ' input hygiene issue(s) flagged — never guessed from durations');
      } else if (res.overlaps.length > 0) {
        $('ovSummaryBanner').textContent = state.lang === 'zh'
          ? ('🔎 提示复核：' + res.overlaps.length + ' 处重叠区间（共 ' + res.formattedUnionOverlap + '）· 相接临界忽略 ' + res.touchingBoundaryCount + ' 处')
          : ('🔎 Flagged for review: ' + res.overlaps.length + ' interval(s) (' + res.formattedUnionOverlap + ') · Touching ignored: ' + res.touchingBoundaryCount);
      } else {
        $('ovSummaryBanner').textContent = state.lang === 'zh'
          ? ('✓ 已核查 ' + res.checkedBillableCount + ' 笔计费记录：0 重叠（相接临界忽略 ' + res.touchingBoundaryCount + ' 处）')
          : ('✓ ' + res.checkedBillableCount + ' billable rows checked: 0 overlaps (' + res.touchingBoundaryCount + ' touching ignored)');
      }
    }
    var iBox = $('ovIssueBox');
    if (iBox) {
      while (iBox.firstChild) iBox.removeChild(iBox.firstChild);
      if (res.issues.length > 0) {
        iBox.style.display = 'block';
        res.issues.forEach(function (iss) {
          var div = document.createElement('div');
          div.textContent = '⚠️ [' + iss.code + '] ' + iss.detail;
          iBox.appendChild(div);
        });
      } else {
        iBox.style.display = 'none';
      }
    }
  }

  function syncProgressControls() {
    var res = evaluateProgressQuoteAllowance(state.pq.quoteRows, state.pq.historyRows, state.pq.draftRows);
    if ($('pqSummaryBanner')) {
      if (res.status === 'HOLD_FOR_REVIEW') {
        $('pqSummaryBanner').textContent = state.lang === 'zh'
          ? ('🛑 已挂起人工复核（共 ' + res.reviewIssues.length + ' 项：漏映射 LineID / 贷项冲红 / 多版本报价不猜测）')
          : ('🛑 Held for review (' + res.reviewIssues.length + ' item(s): unmapped LineIDs, credit notes, or changed quotes)');
      } else if (res.overbilledLineCount > 0) {
        $('pqSummaryBanner').textContent = state.lang === 'zh'
          ? ('⚠️ 分项超额拦截：' + res.overbilledLineCount + ' 行超出报价额度 ' + res.formattedTotalOverbilled + '（项目累计 ' + res.formattedProjectCumulativeAfterDraft + ' / ' + res.formattedTotalQuoted + '）')
          : ('⚠️ Flagged: ' + res.overbilledLineCount + ' line(s) over quote by ' + res.formattedTotalOverbilled + ' (project at ' + res.formattedProjectCumulativeAfterDraft + ' of ' + res.formattedTotalQuoted + ')');
      } else {
        $('pqSummaryBanner').textContent = state.lang === 'zh'
          ? ('✓ 全部 ' + res.lineResults.length + ' 行在核准额度内 · 本次后剩余可开 ' + res.formattedTotalRemainingAfterDraft)
          : ('✓ All ' + res.lineResults.length + ' quote line(s) within allowance · ' + res.formattedTotalRemainingAfterDraft + ' remaining after draft');
      }
    }
    var pBox = $('pqIssueBox');
    if (pBox) {
      while (pBox.firstChild) pBox.removeChild(pBox.firstChild);
      if (res.reviewIssues.length > 0) {
        pBox.style.display = 'block';
        res.reviewIssues.forEach(function (iss) {
          var div = document.createElement('div');
          div.textContent = '⚠️ [' + iss.code + '] ' + iss.detail;
          pBox.appendChild(div);
        });
      } else {
        pBox.style.display = 'none';
      }
    }
  }

  function syncRetainerControls() {
    if ($('retRolloverMonths')) $('retRolloverMonths').value = String(state.retainer.rolloverMonths);
    if ($('retRolloverCap')) $('retRolloverCap').value = String(state.retainer.rolloverCapHours === null || state.retainer.rolloverCapHours === undefined ? '' : state.retainer.rolloverCapHours);
    if ($('retOverageRate')) $('retOverageRate').value = String(state.retainer.overageRateUsd);
    var res = computeRetainerFifoRollover(state.retainer.rows, state.retainer);
    if ($('retSummaryBanner')) {
      if (res.status !== 'READY') {
        $('retSummaryBanner').textContent = '🛑 Held for review (' + res.holds.length + ' input issue(s) — resolve before invoicing overages)';
      } else if (res.summary.naiveOverstatementMins > 0) {
        $('retSummaryBanner').textContent =
          '⚠️ FIFO Balance: ' + retFmtHours(res.summary.endingFifoMins) + 'h remaining · ' +
          retFmtHours(res.summary.totalExpiredMins) + 'h expired · ' +
          retFmtHours(res.summary.totalOverageMins) + 'h overage ($' + retFmtMoney(res.summary.totalOverageCents) +
          ') — Naive cumulative overstates by +' + retFmtHours(res.summary.naiveOverstatementMins) + 'h';
      } else {
        $('retSummaryBanner').textContent =
          '✓ FIFO Balance: ' + retFmtHours(res.summary.endingFifoMins) + 'h remaining · ' +
          retFmtHours(res.summary.totalOverageMins) + 'h overage ($' + retFmtMoney(res.summary.totalOverageCents) + ')';
      }
    }
    var rBox = $('retIssueBox');
    if (rBox) {
      while (rBox.firstChild) rBox.removeChild(rBox.firstChild);
      if (res.holds.length > 0) {
        rBox.style.display = 'block';
        res.holds.forEach(function (h) {
          var d = document.createElement('div');
          d.textContent = '⚠️ [' + h.code + '] ' + h.ref + ': ' + h.detail;
          rBox.appendChild(d);
        });
      } else {
        rBox.style.display = 'none';
      }
    }
  }

  function renderRetainerPaperDom(paperEl) {
    if (!paperEl) return;
    while (paperEl.firstChild) paperEl.removeChild(paperEl.firstChild);
    var res = computeRetainerFifoRollover(state.retainer.rows, state.retainer);
    var wrap = document.createElement('div');
    wrap.style.padding = '28px';
    wrap.style.color = '#0f172a';

    var h2 = document.createElement('h2');
    h2.style.margin = '0 0 6px';
    h2.style.fontSize = '20px';
    h2.textContent = 'MONTHLY RETAINER FIFO ROLLOVER & EXPIRY STATEMENT';
    wrap.appendChild(h2);

    var meta = document.createElement('p');
    meta.style.margin = '0 0 14px';
    meta.style.fontSize = '12.5px';
    meta.style.color = '#475569';
    meta.textContent =
      'Policy: ' + res.rolloverMonths + '-month FIFO rollover window' +
      (res.rolloverCapHours !== null ? ' · Max carryover cap ' + res.rolloverCapHours + 'h' : ' · No carryover cap') +
      ' · Overage rate $' + retFmtMoney(res.overageRateCents) + '/hr · Prepared ' + todayIso;
    wrap.appendChild(meta);

    if (res.status !== 'READY') {
      var holdP = document.createElement('p');
      holdP.style.padding = '10px 12px';
      holdP.style.background = '#fef2f2';
      holdP.style.color = '#991b1b';
      holdP.style.borderRadius = '8px';
      holdP.style.fontWeight = '700';
      holdP.textContent = 'HOLD FOR REVIEW — ' + res.holds.map(function (h) { return h.code + ': ' + h.detail; }).join(' | ');
      wrap.appendChild(holdP);
      paperEl.appendChild(wrap);
      return;
    }

    var tbl = document.createElement('table');
    tbl.style.width = '100%';
    tbl.style.borderCollapse = 'collapse';
    tbl.style.fontSize = '12px';
    var thead = document.createElement('thead');
    var htr = document.createElement('tr');
    ['Month', 'Included', 'Logged', 'FIFO Draw', 'Expired', 'Capped', 'Overage', 'FIFO End', 'Naive End'].forEach(function (lbl) {
      var th = document.createElement('th');
      th.style.textAlign = 'left';
      th.style.padding = '7px 6px';
      th.style.borderBottom = '2px solid #cbd5e1';
      th.style.background = '#f1f5f9';
      th.textContent = lbl;
      htr.appendChild(th);
    });
    thead.appendChild(htr);
    tbl.appendChild(thead);

    var tb = document.createElement('tbody');
    res.months.forEach(function (m) {
      var tr = document.createElement('tr');
      [
        m.month,
        retFmtHours(m.includedMins) + 'h',
        retFmtHours(m.loggedMins) + 'h',
        m.drawBreakdown,
        retFmtHours(m.expiredMins) + 'h',
        retFmtHours(m.cappedMins) + 'h',
        retFmtHours(m.overageMins) + 'h ($' + retFmtMoney(m.overageCents) + ')',
        retFmtHours(m.endingFifoMins) + 'h',
        retFmtHours(m.naiveBalanceMins) + 'h'
      ].forEach(function (val, idx) {
        var td = document.createElement('td');
        td.style.padding = '7px 6px';
        td.style.borderBottom = '1px solid #e2e8f0';
        if (idx === 0 || idx === 7) td.style.fontWeight = '700';
        td.textContent = val;
        tr.appendChild(td);
      });
      tb.appendChild(tr);
    });
    tbl.appendChild(tb);
    wrap.appendChild(tbl);

    var foot = document.createElement('p');
    foot.style.margin = '14px 0 0';
    foot.style.fontSize = '11.5px';
    foot.style.color = '#64748b';
    foot.textContent =
      'Summary: FIFO Ending Balance = ' + retFmtHours(res.summary.endingFifoMins) + 'h | Expired = ' +
      retFmtHours(res.summary.totalExpiredMins) + 'h | Capped = ' + retFmtHours(res.summary.totalCappedMins) +
      'h | Billable Overage = ' + retFmtHours(res.summary.totalOverageMins) + 'h ($' + retFmtMoney(res.summary.totalOverageCents) +
      '). Operational balance statement only — not legal contract drafting or payment collection.';
    wrap.appendChild(foot);
    paperEl.appendChild(wrap);
  }

  function renderCrmPanel() {
    var listEl = $('crmSavedList');
    listEl.innerHTML = '';
    var unlocked = isPro();

    $('crmTabClients').classList.toggle('active', state.crmTab === 'clients');
    $('crmTabCatalog').classList.toggle('active', state.crmTab === 'catalog');
    $('crmTabLedger').classList.toggle('active', state.crmTab === 'ledger');
    if ($('crmTabStatement')) $('crmTabStatement').classList.toggle('active', state.crmTab === 'statement');
    if ($('crmTabUnbilled')) $('crmTabUnbilled').classList.toggle('active', state.crmTab === 'unbilled');
    if ($('crmTabOverlap')) $('crmTabOverlap').classList.toggle('active', state.crmTab === 'overlap');
    if ($('crmTabProgress')) $('crmTabProgress').classList.toggle('active', state.crmTab === 'progress');
    if ($('crmTabRetainer')) $('crmTabRetainer').classList.toggle('active', state.crmTab === 'retainer');

    $('crmActionsClients').style.display = state.crmTab === 'clients' ? 'flex' : 'none';
    $('crmActionsCatalog').style.display = state.crmTab === 'catalog' ? 'flex' : 'none';
    $('crmActionsLedger').style.display = state.crmTab === 'ledger' ? 'flex' : 'none';
    if ($('crmStatementPane')) $('crmStatementPane').style.display = state.crmTab === 'statement' ? 'block' : 'none';
    if ($('crmUnbilledPane')) $('crmUnbilledPane').style.display = state.crmTab === 'unbilled' ? 'block' : 'none';
    if ($('crmOverlapPane')) $('crmOverlapPane').style.display = state.crmTab === 'overlap' ? 'block' : 'none';
    if ($('crmProgressPane')) $('crmProgressPane').style.display = state.crmTab === 'progress' ? 'block' : 'none';
    if ($('crmRetainerPane')) $('crmRetainerPane').style.display = state.crmTab === 'retainer' ? 'block' : 'none';
    listEl.style.display = (state.crmTab === 'statement' || state.crmTab === 'unbilled' || state.crmTab === 'overlap' || state.crmTab === 'progress' || state.crmTab === 'retainer') ? 'none' : 'flex';

    if (state.crmTab === 'statement') {
      if (!state.stmt.useDemo && !crmData.ledger.length) {
        state.stmt.useDemo = true;
      } else if (unlocked && crmData.ledger.length > 0 && state.stmt.useDemo === undefined) {
        state.stmt.useDemo = false;
      }
      syncStatementControls();
      return;
    }

    if (state.crmTab === 'unbilled') {
      syncUnbilledControls();
      return;
    }

    if (state.crmTab === 'overlap') {
      syncOverlapControls();
      return;
    }

    if (state.crmTab === 'progress') {
      syncProgressControls();
      return;
    }

    if (state.crmTab === 'retainer') {
      syncRetainerControls();
      return;
    }

    if (state.crmTab === 'clients') {
      crmData.clients.forEach(function (c, idx) {
        var row = document.createElement('div');
        row.className = 'crm-row';
        row.innerHTML = '<div class="crm-row-meta"><span class="crm-row-title">' + escapeHtml(c.name) + '</span>' +
          '<span class="crm-row-sub">' + escapeHtml((c.details || '').split('\n')[0]) + '</span></div>';
        var btns = document.createElement('div');
        btns.style.display = 'flex';
        btns.style.gap = '4px';

        var loadB = document.createElement('button');
        loadB.type = 'button';
        loadB.className = 'btn btn-xs';
        loadB.textContent = unlocked ? (state.lang === 'zh' ? '填入' : 'Fill') : '🔒 Pro';
        loadB.addEventListener('click', function () {
          if (!isPro()) { openUnlockModal(); return; }
          state.doc.clientName = c.name;
          state.doc.clientDetails = c.details;
          syncInputsFromDoc();
          updateInvoicePreview();
        });

        var delB = document.createElement('button');
        delB.type = 'button';
        delB.className = 'icon-del-btn';
        delB.textContent = '×';
        delB.addEventListener('click', function () {
          if (!isPro()) { openUnlockModal(); return; }
          crmData.clients.splice(idx, 1);
          persistCrm();
          renderCrmPanel();
        });
        btns.appendChild(loadB);
        btns.appendChild(delB);
        row.appendChild(btns);
        listEl.appendChild(row);
      });
    } else if (state.crmTab === 'catalog') {
      crmData.catalog.forEach(function (it, idx) {
        var row = document.createElement('div');
        row.className = 'crm-row';
        row.innerHTML = '<div class="crm-row-meta"><span class="crm-row-title">' + escapeHtml(it.desc) + '</span>' +
          '<span class="crm-row-sub">' + escapeHtml(it.qty + ' × ' + it.rate) + '</span></div>';
        var btns = document.createElement('div');
        btns.style.display = 'flex';
        btns.style.gap = '4px';

        var insB = document.createElement('button');
        insB.type = 'button';
        insB.className = 'btn btn-xs';
        insB.textContent = unlocked ? (state.lang === 'zh' ? '+ 插入' : '+ Insert') : '🔒 Pro';
        insB.addEventListener('click', function () {
          if (!isPro()) { openUnlockModal(); return; }
          state.doc.items.push({ desc: it.desc, qty: it.qty, rate: it.rate });
          renderLineItemEditors();
          updateInvoicePreview();
        });

        var delB = document.createElement('button');
        delB.type = 'button';
        delB.className = 'icon-del-btn';
        delB.textContent = '×';
        delB.addEventListener('click', function () {
          if (!isPro()) { openUnlockModal(); return; }
          crmData.catalog.splice(idx, 1);
          persistCrm();
          renderCrmPanel();
        });
        btns.appendChild(insB);
        btns.appendChild(delB);
        row.appendChild(btns);
        listEl.appendChild(row);
      });
    } else {
      if (!crmData.ledger.length) {
        var empty = document.createElement('div');
        empty.style.fontSize = '12px';
        empty.style.color = '#64748b';
        empty.style.padding = '6px';
        empty.textContent = state.lang === 'zh'
          ? '暂无归档发票，点击上方按钮可将当前账单存入本地历史台账。'
          : 'No saved ledger entries yet — click "+ Save Invoice to Ledger" above to track billing.';
        listEl.appendChild(empty);
      }
      crmData.ledger.forEach(function (entry, idx) {
        var row = document.createElement('div');
        row.className = 'crm-row';
        row.innerHTML = '<div class="crm-row-meta"><span class="crm-row-title">' + escapeHtml(entry.invNumber + ' · ' + entry.clientName) + '</span>' +
          '<span class="crm-row-sub">' + escapeHtml(entry.issueDate + ' · ' + formatMoney(entry.total, entry.currency) + ' · [' + entry.status + ']') + '</span></div>';
        var btns = document.createElement('div');
        btns.style.display = 'flex';
        btns.style.gap = '4px';

        var loadB = document.createElement('button');
        loadB.type = 'button';
        loadB.className = 'btn btn-xs';
        loadB.textContent = state.lang === 'zh' ? '载入' : 'Load';
        loadB.addEventListener('click', function () {
          if (!isPro()) { openUnlockModal(); return; }
          if (entry.snapshot) {
            holdDoc(state.doc);
            state.doc = docFromLedgerEntry(entry);
            syncInputsFromDoc();
            updateInvoicePreview();
          }
        });

        var statusB = document.createElement('button');
        statusB.type = 'button';
        statusB.className = 'btn btn-xs';
        statusB.textContent = entry.status === 'PAID' ? '✓ Paid' : 'Mark Paid';
        statusB.addEventListener('click', function () {
          if (!isPro()) { openUnlockModal(); return; }
          entry.status = entry.status === 'PAID' ? 'SENT' : 'PAID';
          persistCrm();
          renderCrmPanel();
        });

        var delLedgerB = document.createElement('button');
        delLedgerB.type = 'button';
        delLedgerB.className = 'icon-del-btn';
        delLedgerB.textContent = '×';
        delLedgerB.addEventListener('click', function () {
          if (!isPro()) { openUnlockModal(); return; }
          crmData.ledger.splice(idx, 1);
          persistCrm();
          renderCrmPanel();
        });

        btns.appendChild(loadB);
        btns.appendChild(statusB);
        btns.appendChild(delLedgerB);
        row.appendChild(btns);
        listEl.appendChild(row);
      });
    }
  }

  function exportLedgerCsv() {
    if (!isPro()) {
      openUnlockModal();
      return;
    }
    var rows = [];
    if (crmData.ledger.length > 0) {
      rows = crmData.ledger;
    } else {
      var tot = calculateTotals(state.doc);
      rows = [{
        invNumber: state.doc.invNumber,
        docType: state.doc.docType,
        status: state.doc.docType === 'receipt' ? 'PAID' : 'OPEN',
        issueDate: state.doc.issueDate,
        dueDate: state.doc.dueDate,
        clientName: state.doc.clientName,
        currency: state.doc.currency,
        subtotal: tot.subtotal,
        discount: tot.discountAmount,
        tax: tot.taxAmount,
        total: tot.total,
        amountPaid: tot.amountPaid,
        balanceDue: tot.balanceDue
      }];
    }
    function csvCell(v) {
      var s = String(v == null ? '' : v).replace(/"/g, '""');
      return '"' + s + '"';
    }
    var lines = ['InvoiceNumber,Type,Status,IssueDate,DueDate,Client,Currency,Subtotal,Discount,Tax,Total,AmountPaid,BalanceDue'];
    rows.forEach(function (r) {
      lines.push([
        r.invNumber, r.docType, r.status, r.issueDate, r.dueDate, r.clientName,
        r.currency, r.subtotal, r.discount, r.tax, r.total, r.amountPaid, r.balanceDue
      ].map(csvCell).join(','));
    });
    var blob = new Blob(['\uFEFF' + lines.join('\r\n')], { type: 'text/csv;charset=utf-8;' });
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url;
    a.download = 'craftleaf-invoice-ledger-' + todayIso + '.csv';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
  }

  function updateProUI() {
    var unlocked = isPro();
    var dict = I18N[state.lang];
    var topBtn = $('openProModalBtn');
    topBtn.textContent = unlocked ? dict.unlockedBtn : dict.unlockBtn;
    topBtn.classList.toggle('unlocked', unlocked);

    var cfg = (root.CRAFTLEAF_MONETIZATION && root.CRAFTLEAF_MONETIZATION.products) || {};
    var invCfg = cfg.invoicePro || {};
    var allCfg = cfg.allAccessPass || {};
    var buyEl = $('buyProCta');
    if (buyEl) {
      var targetInvUrl = state.lang === 'zh' ? String(invCfg.checkoutUrlZh || invCfg.checkoutUrlEn || '').trim() : String(invCfg.checkoutUrlEn || '').trim();
      if (targetInvUrl) {
        buyEl.href = targetInvUrl;
        buyEl.style.display = '';
      } else {
        buyEl.style.display = 'none';
      }
    }
    var allEl = $('buyAllAccessCta');
    if (allEl) {
      var targetAllUrl = state.lang === 'zh' ? String(allCfg.checkoutUrlZh || '').trim() : String(allCfg.checkoutUrlEn || '').trim();
      if (targetAllUrl) {
        allEl.href = targetAllUrl;
        allEl.style.display = '';
      } else {
        allEl.style.display = 'none';
      }
    }

    var tips = (root.CRAFTLEAF_MONETIZATION && root.CRAFTLEAF_MONETIZATION.tips) || {};
    var tipLink = $('studioTipLink');
    if (tipLink) {
      tipLink.href = (state.lang === 'zh' ? (tips.afdianUrl || tips.stripeTipUrl) : (tips.stripeTipUrl || tips.kofiUrl)) || '#';
    }
  }

  function applyLanguage() {
    var dict = I18N[state.lang];
    document.documentElement.lang = state.lang === 'zh' ? 'zh-CN' : 'en';
    var nodes = document.querySelectorAll('[data-i18n]');
    for (var i = 0; i < nodes.length; i++) {
      var k = nodes[i].getAttribute('data-i18n');
      if (dict[k]) nodes[i].textContent = dict[k];
    }
    $('langToggleBtn').textContent = state.lang === 'zh' ? 'English / EN' : '中文 / EN';

    // Populate template selector
    var tplSel = $('templateSelect');
    tplSel.innerHTML = '';
    Object.keys(TEMPLATES).forEach(function (tk) {
      var opt = document.createElement('option');
      opt.value = tk;
      opt.textContent = state.lang === 'zh' ? TEMPLATES[tk].nameZh : TEMPLATES[tk].nameEn;
      if (tk === state.templateKey) opt.selected = true;
      tplSel.appendChild(opt);
    });

    if (root.CraftLeafSDK && typeof root.CraftLeafSDK.renderAffiliateBar === 'function') {
      root.CraftLeafSDK.renderAffiliateBar($('invoiceAffiliateMount'), 'print-craft', state.lang);
    }

    updateProUI();
    renderLineItemEditors();
    renderCrmPanel();
    updateInvoicePreview();
  }

  var proModalOpener = null;

  function openUnlockModal() {
    if (!$('proModal').classList.contains('open')) proModalOpener = document.activeElement;
    $('proModal').classList.add('open');
    $('licenseMsg').textContent = '';
    $('licenseMsg').className = 'modal-msg';
    if (root.CraftLeafSDK) {
      root.CraftLeafSDK.renderStorageNotice($('buyProCta').parentNode, state.lang, function () { $('licenseMsg').textContent = ''; });
    }
    setTimeout(function () { $('licenseKeyInput').focus(); }, 50);
  }

  function closeUnlockModal() {
    if (!$('proModal').classList.contains('open')) return;
    $('proModal').classList.remove('open');
    if (proModalOpener && proModalOpener.focus) proModalOpener.focus();
    proModalOpener = null;
  }

  function prepareVectorPrint() {
    var pageStyle = $('dynamicInvoicePageStyle');
    if (!pageStyle) {
      pageStyle = document.createElement('style');
      pageStyle.id = 'dynamicInvoicePageStyle';
      document.head.appendChild(pageStyle);
    }
    var sizeCss = state.paper === 'letter' ? 'letter portrait' : 'A4 portrait';
    pageStyle.textContent = '@media print { @page { size: ' + sizeCss + '; margin: 10mm; } }';
    document.body.classList.add('print-invoice-only');
  }

  function triggerStatementPrint() {
    if (!state.stmt.useDemo && !isPro()) {
      openUnlockModal();
      return;
    }
    var stmt = computeOpenItemStatement(getActiveStatementEntries(), {
      clientName: state.stmt.clientName,
      currency: state.stmt.currency,
      statementDate: state.stmt.statementDate || todayIso,
      resolvedDuplicates: state.stmt.resolvedDuplicates,
      confirmedBalancesCurrent: state.stmt.confirmedBalancesCurrent
    });
    if (stmt.status === 'DUPLICATE_INVOICE_CONFLICT' || stmt.status === 'MISSING_INVOICE_NUMBER') {
      alert(state.lang === 'zh'
        ? '存在重复或缺失的发票编号，请先在左侧面板选择保留版本后再打印对账单。'
        : 'Please resolve duplicate or missing invoice numbers in the Open Statement panel before printing.');
      return;
    }
    if (!stmt.confirmedBalancesCurrent) {
      alert(state.lang === 'zh'
        ? '请先勾选“我已确认截至对账日收到的款项均已登记”，再打印或导出未结对账单。'
        : 'Please check the confirmation box verifying all payments through the Statement Date are recorded before printing.');
      return;
    }
    if (!isPro()) {
      openUnlockModal();
      return;
    }
    prepareVectorPrint();
    window.print();
  }

  function exportOpenStatementCsvAction() {
    if (!isPro()) {
      openUnlockModal();
      return;
    }
    var stmt = computeOpenItemStatement(getActiveStatementEntries(), {
      clientName: state.stmt.clientName,
      currency: state.stmt.currency,
      statementDate: state.stmt.statementDate || todayIso,
      resolvedDuplicates: state.stmt.resolvedDuplicates,
      confirmedBalancesCurrent: state.stmt.confirmedBalancesCurrent
    });
    if (stmt.status === 'DUPLICATE_INVOICE_CONFLICT' || stmt.status === 'MISSING_INVOICE_NUMBER') {
      alert(state.lang === 'zh' ? '请先消除重复发票编号冲突。' : 'Please resolve duplicate invoice numbers first.');
      return;
    }
    if (!stmt.confirmedBalancesCurrent) {
      alert(state.lang === 'zh' ? '请先勾选余额确认框。' : 'Please confirm balances are current first.');
      return;
    }
    var csvOut = exportStatementCsvString(stmt);
    var blob = new Blob(['\uFEFF' + csvOut], { type: 'text/csv;charset=utf-8;' });
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url;
    var safeSlug = String(stmt.clientName || 'client').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'client';
    a.download = 'open-item-statement-' + safeSlug + '-' + stmt.currency.toLowerCase() + '-' + (stmt.statementDate || todayIso) + '.csv';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
  }

  function triggerVectorPrint() {
    if (state.previewMode === 'statement') {
      triggerStatementPrint();
      return;
    }
    prepareVectorPrint();
    window.print();
    if (typeof window !== 'undefined' && window.CraftLeafSDK && window.CraftLeafSDK.showValueMomentPrompt && !isPro()) {
      window.CraftLeafSDK.showValueMomentPrompt({
        lang: state.lang,
        titleZh: '🧾 矢量商业 PDF 已就绪（100% 本地隐私生成）！',
        titleEn: '🧾 Crisp Vector Invoice PDF Ready (100% Local)!',
        bodyZh: '需要本地保存多位常客抬头、去页脚品牌白标或内嵌收款二维码？一次买断终身解锁 Invoice Pro！',
        bodyEn: 'Save recurring client profiles locally, remove footer branding & embed payment QR codes with Invoice Pro!',
        proUrl: 'https://stardustdemo.gumroad.com/l/invoice-studio-pro?wanted=true',
        proLabelZh: '✨ 解锁白标+客户库 ($9)',
        proLabelEn: '✨ Unlock CRM Pro ($9)'
      });
    }
  }

  function init() {
    var hasUrlTemplate = false;
    var startInStatementMode = false;
    var startInUnbilledMode = false;
    var startInOverlapMode = false;
    var startInProgressMode = false;
    var startInRetainerMode = false;
    try {
      var params = new URLSearchParams(window.location.search || '');
      if (params.get('template')) {
        state.templateKey = resolveTemplateKey(params.get('template'));
        hasUrlTemplate = true;
      }
      if (params.get('mode') === 'statement') {
        startInStatementMode = true;
      } else if (params.get('mode') === 'unbilled') {
        startInUnbilledMode = true;
      } else if (params.get('mode') === 'overlap') {
        startInOverlapMode = true;
      } else if (params.get('mode') === 'progress') {
        startInProgressMode = true;
      } else if (params.get('mode') === 'retainer') {
        startInRetainerMode = true;
      }
      var savedLang = null;
      try { savedLang = localStorage.getItem('craftleaf_lang'); } catch (_e2) {}
      if (params.get('lang') === 'zh' || params.get('lang') === 'en') {
        state.lang = params.get('lang');
      } else if (savedLang === 'zh' || savedLang === 'en') {
        state.lang = savedLang;
      }
    } catch (_e) {}

    // Populate currency options
    var curSel = $('currencySelect');
    Object.keys(CURRENCIES).forEach(function (ck) {
      var opt = document.createElement('option');
      opt.value = ck;
      opt.textContent = CURRENCIES[ck].label;
      curSel.appendChild(opt);
    });

    applyTemplateToDoc(state.templateKey);

    pristineDoc = JSON.stringify(state.doc);

    heldDoc = readStoredDoc(HELD_LS_KEY);
    heldStored = !!heldDoc;
    var savedDoc = readStoredDoc(DRAFT_LS_KEY);
    if (savedDoc && !hasUrlTemplate) {
      state.doc = savedDoc;
      pristineDoc = null;
    } else if (savedDoc) {
      holdDoc(savedDoc);
    }

    // Bind events
    $('langToggleBtn').addEventListener('click', function () {
      state.lang = state.lang === 'en' ? 'zh' : 'en';
      try { localStorage.setItem('craftleaf_lang', state.lang); } catch (_e) {}
      applyLanguage();
    });

    $('templateSelect').addEventListener('change', function (e) {
      holdDoc(state.doc);
      applyTemplateToDoc(e.target.value);
      pristineDoc = JSON.stringify(state.doc);
      syncInputsFromDoc();
      updateInvoicePreview();
    });

    if ($('heldDocBar')) {
      $('heldDocRestoreBtn').addEventListener('click', restoreHeldDoc);
      $('heldDocDiscardBtn').addEventListener('click', discardHeldDoc);
    }

    $('paperSelect').addEventListener('change', function (e) {
      state.paper = e.target.value === 'letter' ? 'letter' : 'a4';
      updateInvoicePreview();
    });

    $('printPdfBtn').addEventListener('click', triggerVectorPrint);
    window.addEventListener('beforeprint', prepareVectorPrint);
    window.addEventListener('afterprint', function () {
      document.body.classList.remove('print-invoice-only');
    });

    function bindField(elId, prop, isNum) {
      $(elId).addEventListener('input', function (e) {
        state.doc[prop] = isNum ? (Number(e.target.value) || 0) : e.target.value;
        if (prop === 'currency') renderLineItemEditors();
        updateInvoicePreview();
      });
    }

    bindField('docTypeSelect', 'docType', false);
    bindField('docLangSelect', 'docLang', false);
    bindField('currencySelect', 'currency', false);
    bindField('invNumInput', 'invNumber', false);
    bindField('issueDateInput', 'issueDate', false);
    bindField('dueDateInput', 'dueDate', false);
    bindField('senderNameInput', 'senderName', false);
    bindField('senderDetailsInput', 'senderDetails', false);
    bindField('clientNameInput', 'clientName', false);
    bindField('clientDetailsInput', 'clientDetails', false);
    bindField('discTypeSelect', 'discountType', false);
    bindField('discValInput', 'discountValue', true);
    bindField('taxLabelInput', 'taxLabel', false);
    bindField('taxRateInput', 'taxRate', true);
    bindField('amtPaidInput', 'amountPaid', true);
    bindField('termsInput', 'terms', false);
    bindField('payInfoInput', 'paymentInfo', false);
    bindField('notesInput', 'notes', false);

    $('addItemBtn').addEventListener('click', function () {
      state.doc.items.push({ desc: 'Additional Consulting / Deliverable', qty: 1, rate: 100 });
      renderLineItemEditors();
      updateInvoicePreview();
    });

    // Pro Branding & QR bindings (gated smoothly with modal prompt)
    var dots = document.querySelectorAll('.accent-dot');
    for (var d = 0; d < dots.length; d++) {
      dots[d].addEventListener('click', function (ev) {
        if (!isPro()) { openUnlockModal(); return; }
        var col = ev.currentTarget.getAttribute('data-color') || '#1e3a8a';
        state.doc.accentColor = col;
        $('customColorPicker').value = col;
        for (var j = 0; j < dots.length; j++) {
          dots[j].classList.toggle('active', dots[j].getAttribute('data-color') === col);
        }
        updateInvoicePreview();
      });
    }

    $('customColorPicker').addEventListener('input', function (e) {
      if (!isPro()) { openUnlockModal(); return; }
      state.doc.accentColor = e.target.value;
      updateInvoicePreview();
    });

    var logoFile = $('logoFileInput');
    $('uploadLogoBtn').addEventListener('click', function () {
      if (!isPro()) { openUnlockModal(); return; }
      logoFile.click();
    });
    logoFile.addEventListener('change', function (e) {
      if (!e.target.files || !e.target.files[0]) return;
      var reader = new FileReader();
      reader.onload = function (ev) {
        state.doc.logoDataUrl = ev.target.result;
        updateInvoicePreview();
      };
      reader.readAsDataURL(e.target.files[0]);
    });
    $('clearLogoBtn').addEventListener('click', function () {
      state.doc.logoDataUrl = '';
      updateInvoicePreview();
    });

    $('hideFooterChk').addEventListener('change', function (e) {
      if (!isPro()) {
        e.target.checked = false;
        openUnlockModal();
        return;
      }
      state.doc.hideFooter = e.target.checked;
      updateInvoicePreview();
    });

    $('qrUrlInput').addEventListener('focus', function () {
      if (!isPro()) openUnlockModal();
    });
    bindField('qrUrlInput', 'qrUrl', false);
    bindField('qrCaptionInput', 'qrCaption', false);

    // CRM Tabs & Actions
    $('crmTabClients').addEventListener('click', function () { state.crmTab = 'clients'; state.previewMode = 'invoice'; renderCrmPanel(); updateInvoicePreview(); });
    $('crmTabCatalog').addEventListener('click', function () { state.crmTab = 'catalog'; state.previewMode = 'invoice'; renderCrmPanel(); updateInvoicePreview(); });
    $('crmTabLedger').addEventListener('click', function () { state.crmTab = 'ledger'; state.previewMode = 'invoice'; renderCrmPanel(); updateInvoicePreview(); });
    if ($('crmTabStatement')) {
      $('crmTabStatement').addEventListener('click', function () {
        state.crmTab = 'statement';
        state.previewMode = 'statement';
        if (isPro() && crmData.ledger.length > 0) {
          state.stmt.useDemo = false;
        }
        renderCrmPanel();
        updateInvoicePreview();
      });
    }

    if ($('loadStmtDemoBtn')) {
      $('loadStmtDemoBtn').addEventListener('click', function () {
        state.stmt.useDemo = true;
        state.stmt.includeDupDemo = false;
        state.stmt.resolvedDuplicates = {};
        state.stmt.clientName = 'Acme Product Labs Inc.';
        state.stmt.currency = 'USD';
        state.previewMode = 'statement';
        syncStatementControls();
        updateInvoicePreview();
      });
    }
    if ($('toggleStmtDupDemoBtn')) {
      $('toggleStmtDupDemoBtn').addEventListener('click', function () {
        state.stmt.useDemo = true;
        state.stmt.includeDupDemo = !state.stmt.includeDupDemo;
        state.stmt.resolvedDuplicates = {};
        state.stmt.clientName = 'Acme Product Labs Inc.';
        state.stmt.currency = 'USD';
        state.previewMode = 'statement';
        syncStatementControls();
        updateInvoicePreview();
      });
    }
    if ($('stmtClientSelect')) {
      $('stmtClientSelect').addEventListener('change', function (e) {
        state.stmt.clientName = e.target.value;
        state.stmt.confirmedBalancesCurrent = false;
        syncStatementControls();
        updateInvoicePreview();
      });
    }
    if ($('stmtCurrencySelect')) {
      $('stmtCurrencySelect').addEventListener('change', function (e) {
        state.stmt.currency = e.target.value;
        state.stmt.confirmedBalancesCurrent = false;
        syncStatementControls();
        updateInvoicePreview();
      });
    }
    if ($('stmtDateInput')) {
      $('stmtDateInput').addEventListener('input', function (e) {
        state.stmt.statementDate = e.target.value || todayIso;
        syncStatementControls();
        updateInvoicePreview();
      });
    }
    if ($('stmtConfirmBalancesChk')) {
      $('stmtConfirmBalancesChk').addEventListener('change', function (e) {
        state.stmt.confirmedBalancesCurrent = !!e.target.checked;
        updateInvoicePreview();
      });
    }
    if ($('printStmtPdfBtn')) $('printStmtPdfBtn').addEventListener('click', triggerStatementPrint);
    if ($('exportStmtCsvBtn')) $('exportStmtCsvBtn').addEventListener('click', exportOpenStatementCsvAction);
    if ($('backToInvoiceViewBtn')) {
      $('backToInvoiceViewBtn').addEventListener('click', function () {
        state.previewMode = 'invoice';
        state.crmTab = 'ledger';
        renderCrmPanel();
        updateInvoicePreview();
      });
    }

    if ($('crmTabUnbilled')) {
      $('crmTabUnbilled').addEventListener('click', function () {
        state.crmTab = 'unbilled';
        state.previewMode = 'unbilled';
        renderCrmPanel();
        updateInvoicePreview();
      });
    }
    if ($('loadUnbDemoBtn')) {
      $('loadUnbDemoBtn').addEventListener('click', function () {
        state.unb.useDemo = true;
        state.unb.includeConflictDemo = false;
        state.unb.timeEntries = SAMPLE_UNBILLED_TIMESHEET.slice();
        state.unb.registerEntries = SAMPLE_UNBILLED_REGISTER.slice();
        state.unb.clientName = 'Acme Product Labs Inc.';
        state.unb.statusMsg = '';
        state.previewMode = 'unbilled';
        syncUnbilledControls();
        updateInvoicePreview();
      });
    }
    if ($('toggleUnbConflictBtn')) {
      $('toggleUnbConflictBtn').addEventListener('click', function () {
        state.unb.useDemo = true;
        state.unb.includeConflictDemo = !state.unb.includeConflictDemo;
        state.unb.statusMsg = '';
        state.previewMode = 'unbilled';
        syncUnbilledControls();
        updateInvoicePreview();
      });
    }
    if ($('importUnbTimeCsvBtn') && $('unbTimeCsvFileInput')) {
      $('importUnbTimeCsvBtn').addEventListener('click', function () {
        if (!isPro()) { openUnlockModal(); return; }
        $('unbTimeCsvFileInput').click();
      });
      $('unbTimeCsvFileInput').addEventListener('change', function (e) {
        if (!e.target.files || !e.target.files[0]) return;
        var rd = new FileReader();
        rd.onload = function (ev) {
          state.unb.useDemo = false;
          state.unb.includeConflictDemo = false;
          state.unb.timeEntries = parseTimesheetCsv(String(ev.target.result || ''));
          state.unb.statusMsg = '';
          syncUnbilledControls();
          updateInvoicePreview();
          e.target.value = '';
        };
        rd.readAsText(e.target.files[0]);
      });
    }
    if ($('importUnbRegCsvBtn') && $('unbRegCsvFileInput')) {
      $('importUnbRegCsvBtn').addEventListener('click', function () {
        if (!isPro()) { openUnlockModal(); return; }
        $('unbRegCsvFileInput').click();
      });
      $('unbRegCsvFileInput').addEventListener('change', function (e) {
        if (!e.target.files || !e.target.files[0]) return;
        var rd = new FileReader();
        rd.onload = function (ev) {
          state.unb.useDemo = false;
          state.unb.includeConflictDemo = false;
          state.unb.registerEntries = parseRegisterCsv(String(ev.target.result || ''));
          state.unb.statusMsg = '';
          syncUnbilledControls();
          updateInvoicePreview();
          e.target.value = '';
        };
        rd.readAsText(e.target.files[0]);
      });
    }
    if ($('unbClientSelect')) {
      $('unbClientSelect').addEventListener('change', function (e) {
        state.unb.clientName = e.target.value;
        state.unb.statusMsg = '';
        syncUnbilledControls();
        updateInvoicePreview();
      });
    }
    if ($('unbConfirmInvInput')) {
      $('unbConfirmInvInput').addEventListener('input', function (e) {
        state.unb.confirmInv = e.target.value;
      });
    }
    if ($('unbConfirmDateInput')) {
      $('unbConfirmDateInput').addEventListener('input', function (e) {
        state.unb.confirmDate = e.target.value || todayIso;
      });
    }
    if ($('confirmUnbilledBtn')) {
      $('confirmUnbilledBtn').addEventListener('click', function () {
        if (!state.unb.useDemo && !isPro()) { openUnlockModal(); return; }
        var cRes = confirmInvoicedEntries(getActiveUnbilledTimeEntries(), state.unb.registerEntries, {
          clientName: state.unb.clientName,
          invoiceNumber: state.unb.confirmInv,
          confirmedDate: state.unb.confirmDate || todayIso
        });
        if (!cRes.ok) {
          alert(state.lang === 'zh' ? ('无法确认写入登记簿：' + cRes.reason) : ('Cannot confirm invoice onto register: ' + cRes.reason));
          return;
        }
        state.unb.registerEntries = cRes.updatedRegister;
        state.unb.statusMsg = state.lang === 'zh'
          ? ('✓ 已将 ' + cRes.addedCount + ' 笔工时（' + cRes.addedMinutes + ' 分钟）登记至 ' + cRes.invoiceNumber + '；再次比对现显示 0 分钟未开票！')
          : ('✓ Confirmed ' + cRes.addedCount + ' entry (' + cRes.addedMinutes + ' min) onto ' + cRes.invoiceNumber + '. Repeat import now yields 0 min!');
        syncUnbilledControls();
        updateInvoicePreview();
      });
    }
    if ($('exportUnbRegCsvBtn')) {
      $('exportUnbRegCsvBtn').addEventListener('click', function () {
        if (!isPro()) { openUnlockModal(); return; }
        var csvRaw = serializeRegisterCsv(state.unb.registerEntries);
        var blob = new Blob(['\uFEFF' + csvRaw], { type: 'text/csv;charset=utf-8;' });
        var url = URL.createObjectURL(blob);
        var a = document.createElement('a');
        a.href = url;
        a.download = 'billed-entry-register-' + todayIso + '.csv';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
      });
    }
    if ($('pushUnbilledToInvoiceBtn')) {
      $('pushUnbilledToInvoiceBtn').addEventListener('click', function () {
        var res = evaluateUnbilledHours(getActiveUnbilledTimeEntries(), state.unb.registerEntries, { clientName: state.unb.clientName });
        if (res.status !== 'READY' || res.unbilledRows.length === 0) {
          alert(state.lang === 'zh' ? '当前无无冲突的待开票工时可填入。' : 'No conflict-free unbilled rows to copy onto invoice.');
          return;
        }
        var defaultRate = (state.doc.items[0] && Number(state.doc.items[0].rate)) || 150;
        holdDoc(state.doc);
        state.doc.clientName = res.clientName;
        state.doc.items = res.unbilledRows.map(function (r) {
          return {
            desc: '[' + r.entryId + '] ' + (r.description || 'Logged billable work') + (r.date ? ' (' + r.date + ')' : ''),
            qty: Math.round((r.minutes / 60) * 100) / 100,
            rate: defaultRate
          };
        });
        state.previewMode = 'invoice';
        syncInputsFromDoc();
        updateInvoicePreview();
      });
    }
    if ($('backFromUnbilledBtn')) {
      $('backFromUnbilledBtn').addEventListener('click', function () {
        state.previewMode = 'invoice';
        state.crmTab = 'clients';
        renderCrmPanel();
        updateInvoicePreview();
      });
    }

    if ($('crmTabOverlap')) {
      $('crmTabOverlap').addEventListener('click', function () {
        state.crmTab = 'overlap';
        state.previewMode = 'overlap';
        renderCrmPanel();
        updateInvoicePreview();
      });
    }
    if ($('loadOvWorkedBtn')) {
      $('loadOvWorkedBtn').addEventListener('click', function () {
        state.ov.useDemo = true;
        state.ov.feedARows = SAMPLE_OVERLAP_WORKED_ROWS.slice();
        state.ov.feedBRows = [];
        state.previewMode = 'overlap';
        syncOverlapControls();
        updateInvoicePreview();
      });
    }
    if ($('loadOvNestedBtn')) {
      $('loadOvNestedBtn').addEventListener('click', function () {
        state.ov.useDemo = true;
        state.ov.feedARows = SAMPLE_OVERLAP_NESTED_ROWS.slice();
        state.ov.feedBRows = [];
        state.previewMode = 'overlap';
        syncOverlapControls();
        updateInvoicePreview();
      });
    }
    if ($('loadOvAmbigBtn')) {
      $('loadOvAmbigBtn').addEventListener('click', function () {
        state.ov.useDemo = true;
        state.ov.feedARows = SAMPLE_OVERLAP_AMBIGUOUS_ROWS.slice();
        state.ov.feedBRows = [];
        state.previewMode = 'overlap';
        syncOverlapControls();
        updateInvoicePreview();
      });
    }
    if ($('importOvCsvABtn') && $('ovCsvAFileInput')) {
      $('importOvCsvABtn').addEventListener('click', function () {
        if (!isPro()) { openUnlockModal(); return; }
        $('ovCsvAFileInput').click();
      });
      $('ovCsvAFileInput').addEventListener('change', function (e) {
        if (!e.target.files || !e.target.files[0]) return;
        var rd = new FileReader();
        rd.onload = function (ev) {
          state.ov.useDemo = false;
          state.ov.feedARows = parseOverlapLogCsv(String(ev.target.result || ''), '', 'Log A');
          syncOverlapControls();
          updateInvoicePreview();
          e.target.value = '';
        };
        rd.readAsText(e.target.files[0]);
      });
    }
    if ($('importOvCsvBBtn') && $('ovCsvBFileInput')) {
      $('importOvCsvBBtn').addEventListener('click', function () {
        if (!isPro()) { openUnlockModal(); return; }
        $('ovCsvBFileInput').click();
      });
      $('ovCsvBFileInput').addEventListener('change', function (e) {
        if (!e.target.files || !e.target.files[0]) return;
        var rd = new FileReader();
        rd.onload = function (ev) {
          state.ov.useDemo = false;
          state.ov.feedBRows = parseOverlapLogCsv(String(ev.target.result || ''), '', 'Log B');
          syncOverlapControls();
          updateInvoicePreview();
          e.target.value = '';
        };
        rd.readAsText(e.target.files[0]);
      });
    }
    if ($('exportOvReportCsvBtn')) {
      $('exportOvReportCsvBtn').addEventListener('click', function () {
        if (!state.ov.useDemo && !isPro()) { openUnlockModal(); return; }
        var csvRaw = serializeOverlapReportCsv(evaluateBillableTimeOverlaps(getActiveOverlapRows()));
        var blob = new Blob(['\uFEFF' + csvRaw], { type: 'text/csv;charset=utf-8;' });
        var url = URL.createObjectURL(blob);
        var a = document.createElement('a');
        a.href = url;
        a.download = 'billable-time-overlap-review-' + todayIso + '.csv';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
      });
    }
    if ($('printOvReportBtn')) {
      $('printOvReportBtn').addEventListener('click', function () {
        if (!state.ov.useDemo && !isPro()) { openUnlockModal(); return; }
        prepareVectorPrint();
        window.print();
      });
    }
    if ($('backFromOverlapBtn')) {
      $('backFromOverlapBtn').addEventListener('click', function () {
        state.previewMode = 'invoice';
        state.crmTab = 'clients';
        renderCrmPanel();
        updateInvoicePreview();
      });
    }

    if ($('crmTabProgress')) {
      $('crmTabProgress').addEventListener('click', function () {
        state.crmTab = 'progress';
        state.previewMode = 'progress';
        renderCrmPanel();
        updateInvoicePreview();
      });
    }
    if ($('loadPqOver50Btn')) {
      $('loadPqOver50Btn').addEventListener('click', function () {
        state.pq.useDemo = true;
        state.pq.quoteRows = SAMPLE_PROGRESS_QUOTE.slice();
        state.pq.historyRows = SAMPLE_PROGRESS_HISTORY.slice();
        state.pq.draftRows = SAMPLE_PROGRESS_DRAFT_OVER.slice();
        state.previewMode = 'progress';
        syncProgressControls();
        updateInvoicePreview();
      });
    }
    if ($('loadPqCleanBtn')) {
      $('loadPqCleanBtn').addEventListener('click', function () {
        state.pq.useDemo = true;
        state.pq.quoteRows = SAMPLE_PROGRESS_QUOTE.slice();
        state.pq.historyRows = SAMPLE_PROGRESS_HISTORY.slice();
        state.pq.draftRows = SAMPLE_PROGRESS_DRAFT_CLEAN.slice();
        state.previewMode = 'progress';
        syncProgressControls();
        updateInvoicePreview();
      });
    }
    if ($('loadPqHoldBtn')) {
      $('loadPqHoldBtn').addEventListener('click', function () {
        state.pq.useDemo = true;
        state.pq.quoteRows = SAMPLE_PROGRESS_QUOTE.slice();
        state.pq.historyRows = SAMPLE_PROGRESS_HOLD_HISTORY.slice();
        state.pq.draftRows = SAMPLE_PROGRESS_DRAFT_CLEAN.slice();
        state.previewMode = 'progress';
        syncProgressControls();
        updateInvoicePreview();
      });
    }
    function bindPqCsvLoader(btnId, inpId, applyFn) {
      if ($(btnId) && $(inpId)) {
        $(btnId).addEventListener('click', function () {
          if (!isPro()) { openUnlockModal(); return; }
          $(inpId).click();
        });
        $(inpId).addEventListener('change', function (e) {
          if (!e.target.files || !e.target.files[0]) return;
          var rd = new FileReader();
          rd.onload = function (ev) {
            state.pq.useDemo = false;
            applyFn(String(ev.target.result || ''));
            syncProgressControls();
            updateInvoicePreview();
            e.target.value = '';
          };
          rd.readAsText(e.target.files[0]);
        });
      }
    }
    bindPqCsvLoader('importPqQuoteCsvBtn', 'pqQuoteCsvFileInput', function (txt) {
      state.pq.quoteRows = parseAcceptedQuoteCsvPq(txt);
    });
    bindPqCsvLoader('importPqHistCsvBtn', 'pqHistCsvFileInput', function (txt) {
      state.pq.historyRows = parseProgressInvoiceCsvPq(txt, 'HISTORY');
    });
    bindPqCsvLoader('importPqDraftCsvBtn', 'pqDraftCsvFileInput', function (txt) {
      state.pq.draftRows = parseProgressInvoiceCsvPq(txt, 'PROPOSED_DRAFT');
    });
    if ($('exportPqCheckCsvBtn')) {
      $('exportPqCheckCsvBtn').addEventListener('click', function () {
        if (!state.pq.useDemo && !isPro()) { openUnlockModal(); return; }
        var csvRaw = serializeProgressCheckCsv(evaluateProgressQuoteAllowance(state.pq.quoteRows, state.pq.historyRows, state.pq.draftRows));
        var blob = new Blob(['\uFEFF' + csvRaw], { type: 'text/csv;charset=utf-8;' });
        var url = URL.createObjectURL(blob);
        var a = document.createElement('a');
        a.href = url;
        a.download = 'progress-quote-allowance-check-' + todayIso + '.csv';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
      });
    }
    if ($('printPqCheckBtn')) {
      $('printPqCheckBtn').addEventListener('click', function () {
        if (!state.pq.useDemo && !isPro()) { openUnlockModal(); return; }
        prepareVectorPrint();
        window.print();
      });
    }
    if ($('backFromProgressBtn')) {
      $('backFromProgressBtn').addEventListener('click', function () {
        state.previewMode = 'invoice';
        state.crmTab = 'clients';
        renderCrmPanel();
        updateInvoicePreview();
      });
    }

    if ($('crmTabRetainer')) {
      $('crmTabRetainer').addEventListener('click', function () {
        state.crmTab = 'retainer';
        state.previewMode = 'retainer';
        renderCrmPanel();
        updateInvoicePreview();
      });
    }
    if ($('loadRetWorkedBtn')) {
      $('loadRetWorkedBtn').addEventListener('click', function () {
        state.retainer.rolloverMonths = 2; state.retainer.rolloverCapHours = ''; state.retainer.overageRateUsd = 120;
        state.retainer.rows = SAMPLE_RETAINER_WORKED.slice();
        state.previewMode = 'retainer';
        syncRetainerControls(); updateInvoicePreview();
      });
    }
    if ($('loadRetCapBtn')) {
      $('loadRetCapBtn').addEventListener('click', function () {
        state.retainer.rolloverMonths = 2; state.retainer.rolloverCapHours = '10'; state.retainer.overageRateUsd = 120;
        state.retainer.rows = SAMPLE_RETAINER_CAP.slice();
        state.previewMode = 'retainer';
        syncRetainerControls(); updateInvoicePreview();
      });
    }
    if ($('loadRetOverageBtn')) {
      $('loadRetOverageBtn').addEventListener('click', function () {
        state.retainer.rolloverMonths = 2; state.retainer.rolloverCapHours = ''; state.retainer.overageRateUsd = 120;
        state.retainer.rows = SAMPLE_RETAINER_OVERAGE.slice();
        state.previewMode = 'retainer';
        syncRetainerControls(); updateInvoicePreview();
      });
    }
    if ($('loadRetHoldBtn')) {
      $('loadRetHoldBtn').addEventListener('click', function () {
        state.retainer.rolloverMonths = 2; state.retainer.rolloverCapHours = ''; state.retainer.overageRateUsd = 120;
        state.retainer.rows = SAMPLE_RETAINER_HOLD.slice();
        state.previewMode = 'retainer';
        syncRetainerControls(); updateInvoicePreview();
      });
    }
    ['retRolloverMonths', 'retRolloverCap', 'retOverageRate'].forEach(function (id) {
      if ($(id)) {
        $(id).addEventListener('input', function () {
          state.retainer.rolloverMonths = $('retRolloverMonths').value;
          state.retainer.rolloverCapHours = $('retRolloverCap').value;
          state.retainer.overageRateUsd = $('retOverageRate').value;
          syncRetainerControls();
          updateInvoicePreview();
        });
      }
    });
    if ($('exportRetCsvBtn')) {
      $('exportRetCsvBtn').addEventListener('click', function () {
        var res = computeRetainerFifoRollover(state.retainer.rows, state.retainer);
        var blob = new Blob(['\uFEFF' + serializeRetainerStatementCsv(res)], { type: 'text/csv;charset=utf-8;' });
        var url = URL.createObjectURL(blob);
        var a = document.createElement('a');
        a.href = url;
        a.download = 'retainer-fifo-balance-statement-' + todayIso + '.csv';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
      });
    }
    if ($('printRetBtn')) {
      $('printRetBtn').addEventListener('click', function () {
        prepareVectorPrint();
        window.print();
      });
    }
    if ($('backFromRetainerBtn')) {
      $('backFromRetainerBtn').addEventListener('click', function () {
        state.previewMode = 'invoice';
        state.crmTab = 'clients';
        renderCrmPanel();
        updateInvoicePreview();
      });
    }

    if ($('importLedgerCsvBtn') && $('ledgerCsvFileInput')) {
      $('importLedgerCsvBtn').addEventListener('click', function () {
        if (!isPro()) { openUnlockModal(); return; }
        $('ledgerCsvFileInput').click();
      });
      $('ledgerCsvFileInput').addEventListener('change', function (e) {
        if (!e.target.files || !e.target.files[0]) return;
        var reader = new FileReader();
        reader.onload = function (ev) {
          var imported = parseLedgerCsv(String(ev.target.result || ''));
          if (imported.length > 0) {
            crmData.ledger = imported.concat(crmData.ledger);
            persistCrm();
            state.stmt.useDemo = false;
            state.stmt.resolvedDuplicates = {};
            state.crmTab = 'statement';
            state.previewMode = 'statement';
            renderCrmPanel();
            updateInvoicePreview();
          }
          e.target.value = '';
        };
        reader.readAsText(e.target.files[0]);
      });
    }

    $('saveClientBtn').addEventListener('click', function () {
      if (!isPro()) { openUnlockModal(); return; }
      if (!state.doc.clientName.trim()) return;
      crmData.clients.unshift({
        id: 'c_' + Date.now(),
        name: state.doc.clientName.trim(),
        details: state.doc.clientDetails
      });
      persistCrm();
      renderCrmPanel();
    });

    $('saveCatalogItemBtn').addEventListener('click', function () {
      if (!isPro()) { openUnlockModal(); return; }
      var first = state.doc.items[0];
      if (!first || !first.desc) return;
      crmData.catalog.unshift({
        id: 'i_' + Date.now(),
        desc: first.desc,
        qty: first.qty,
        rate: first.rate
      });
      persistCrm();
      renderCrmPanel();
    });

    $('saveLedgerBtn').addEventListener('click', function () {
      if (!isPro()) { openUnlockModal(); return; }
      var tot = calculateTotals(state.doc);
      crmData.ledger.unshift({
        id: 'inv_' + Date.now(),
        invNumber: state.doc.invNumber,
        docType: state.doc.docType,
        status: state.doc.docType === 'receipt' ? 'PAID' : 'SENT',
        issueDate: state.doc.issueDate,
        dueDate: state.doc.dueDate,
        clientName: state.doc.clientName || 'Client',
        currency: state.doc.currency,
        subtotal: tot.subtotal,
        discount: tot.discountAmount,
        tax: tot.taxAmount,
        total: tot.total,
        amountPaid: tot.amountPaid,
        balanceDue: tot.balanceDue,
        snapshot: JSON.parse(JSON.stringify(state.doc))
      });
      persistCrm();
      state.crmTab = 'ledger';
      renderCrmPanel();
    });

    $('exportCsvBtn').addEventListener('click', exportLedgerCsv);

    // Pro Modal
    $('openProModalBtn').addEventListener('click', openUnlockModal);
    $('closeProModalBtn').addEventListener('click', closeUnlockModal);
    $('proModal').addEventListener('click', function (e) {
      if (e.target === $('proModal')) closeUnlockModal();
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && $('proModal').classList.contains('open')) closeUnlockModal();
    });

    $('verifyKeyBtn').addEventListener('click', async function () {
      var raw = $('licenseKeyInput').value;
      var msgEl = $('licenseMsg');
      var dict = I18N[state.lang];
      if (!root.CraftLeafSDK) {
        msgEl.textContent = dict.msgNoSdk;
        msgEl.className = 'modal-msg err';
        return;
      }
      var res = await root.CraftLeafSDK.verifyLicense('invoicePro', raw);
      if (res && res.valid) {
        state.doc.hideFooter = true;
        $('hideFooterChk').checked = true;
        msgEl.textContent = res.persisted ? dict.msgSuccess : dict.msgSessionOnly;
        msgEl.className = 'modal-msg ok';
        updateProUI();
        renderCrmPanel();
        updateInvoicePreview();
        if (res.persisted) setTimeout(closeUnlockModal, 1100);
      } else if (res && res.reason === 'network_error') {
        msgEl.textContent = state.lang === 'zh' ? '网络连接失败，请联网后验证 Gumroad 许可证密钥。' : 'Network unreachable — please connect to verify your Gumroad license key.';
        msgEl.className = 'modal-msg err';
      } else {
        msgEl.textContent = dict.msgInvalid;
        msgEl.className = 'modal-msg err';
      }
    });

    if (typeof root.addEventListener === 'function') {
      root.addEventListener('craftleaf:license-updated', function () {
        if (isPro()) {
          state.doc.hideFooter = true;
          if ($('hideFooterChk')) $('hideFooterChk').checked = true;
        }
        updateProUI();
        renderCrmPanel();
        updateInvoicePreview();
      });
    }

    if (window.location.hash === '#unlock-pro' && !isPro()) {
      openUnlockModal();
    }

    syncInputsFromDoc();
    applyLanguage();
    loadCrm(function () {
      if (startInStatementMode) {
        state.crmTab = 'statement';
        state.previewMode = 'statement';
        state.stmt.useDemo = !(isPro() && crmData.ledger.length > 0);
      } else if (startInUnbilledMode) {
        state.crmTab = 'unbilled';
        state.previewMode = 'unbilled';
      } else if (startInOverlapMode) {
        state.crmTab = 'overlap';
        state.previewMode = 'overlap';
      } else if (startInProgressMode) {
        state.crmTab = 'progress';
        state.previewMode = 'progress';
      } else if (startInRetainerMode) {
        state.crmTab = 'retainer';
        state.previewMode = 'retainer';
      }
      renderCrmPanel();
      updateInvoicePreview();
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})(typeof window !== 'undefined' ? window : globalThis);
