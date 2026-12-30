/**
 * CardSheet & Flashcard Print Layout Studio — Interactive Browser Application
 * Connects CardSheetCore + CraftLeafSDK to Live 1:1 mm DOM/SVG Stage, @media print Vector PDF & 300 DPI Canvas PNG.
 */
(function () {
  'use strict';

  var PRODUCT_ID = 'cardsheetPro';
  var KEY_PREFIX = 'CARDPRO';

  var I18N = {
    en: {
      appTitle: 'CardSheet & Flashcard Studio',
      appSub: '100% Local Browser Card Layout · Guillotine Crop Marks · Duplex Calibration',
      tabCards: 'Card & Flashcard Sheets',
      tabDelta: 'Playtest Deck Delta',
      tab3d: '3D Standees & Tuckbox',
      portalLink: '← All Studio Tools',
      unlockBtn: '🔓 Unlock Pro ($9)',
      unlockedBtn: '✨ Pro Unlocked',
      secPaper: '1. Paper & Card Size Preset',
      lblPaper: 'Paper Size',
      lblOrient: 'Sheet Orientation',
      orientPortrait: 'Portrait',
      orientLandscape: 'Landscape',
      lblPreset: 'Card / Sticker Size Preset',
      lblCustomW: 'Card Width (mm)',
      lblCustomH: 'Card Height (mm)',
      lblRotateCard: 'Rotate Card 90° on Sheet',
      secInput: '2. Deck Content (Text Designer or Images)',
      modeText: '✍️ Flashcard / Card Designer',
      modeImage: '🖼️ Drag & Drop Images',
      lblSamples: 'Instant Sample Decks:',
      sampleVocab: '📚 Vocab Study',
      samplePnp: '⚔️ PnP Relic Deck',
      sampleDnd: '🎲 5e RPG Spells',
      sampleBiz: '💼 Business Cards',
      sampleSticker: '⭐ 50mm Stickers',
      sampleBatch54: '🧩 54-Card Batch (Pro)',
      lblRawDeck: 'Type/Paste Lines (Front | Back | Tag | Icon | Copies) or CSV / TSV / JSON:',
      btnImportCsv: '📂 Import CSV / TSV / JSON',
      btnClearDeck: 'Reset Sample',
      lblTheme: 'Card Visual Style',
      themeStudy: 'Clean Study Flashcard',
      themeTabletop: 'Tabletop Double-Frame',
      themeParchment: 'RPG Grimoire Parchment',
      themeMinimal: 'Minimal Business / Contact',
      themeBadge: 'Token / Sticker Badge',
      lblBackStyle: 'Card Back Content',
      backStyleDef: 'Per-Card Back Text / Definition',
      backStyleCrest: 'Unified Deck Crest Card Back',
      backStyleLowInk: 'Unified Low-Ink Eco Crest',
      lblCrestText: 'Unified Back Crest Title',
      lblFontScale: 'Typography Scale',
      dropFrontTitle: 'Drop Front Card Images Here (PNG / JPG / WebP / SVG)',
      dropFrontSub: 'Click or drag multiple card fronts — auto-paginated in filename order',
      dropBackTitle: 'Optional: Drop Shared Back Image (1 file) or Matched Backs (N files)',
      dropBackSub: '1 image = universal deck back; multiple images = matched 1-to-1 per card',
      btnClearImgs: 'Clear Uploaded Images',
      secMarks: '3. Shared Guillotine Crop Marks & Bleed',
      lblMarkStyle: 'Cut Guide Style',
      markGuillotine: 'Shared Margin Guillotine Ticks (8 Straight Cuts!)',
      markHairline: 'Full Through-Grid Hairlines',
      markCorners: 'Corner Crosshairs Only',
      markNone: 'No Crop Marks',
      lblGap: 'Gap Between Cards (mm)',
      lblBleed: 'Artwork Bleed (mm)',
      lblMargin: 'Printer Safe Margin (mm)',
      lblCardBorder: 'Print Inner Card Border',
      secDuplex: '4. Duplex Mirroring & Printer Offset Calibration',
      lblEnableDuplex: 'Generate Mirrored Duplex Back Sheets',
      lblFlipEdge: 'Printer Duplex Flip Axis',
      flipLong: 'Long-Edge Flip (Horizontal Mirror · Standard)',
      flipShort: 'Short-Edge Flip (Vertical Mirror + 180°)',
      lblPageOrder: 'Multi-Page Export Sequence',
      orderInterleaved: 'Interleaved (Front 1 → Back 1 → Front 2…)',
      orderGrouped: 'Grouped (All Fronts → All Backs)',
      lblOffsetX: 'Back Horizontal Shift (±X mm)',
      lblOffsetY: 'Back Vertical Shift (±Y mm)',
      btnResetOffset: 'Zero (0.0 mm)',
      duplexTip: '💡 Hold a test print against a window: if the back shifts left by 1.2mm, set +1.2mm X above for sub-millimeter alignment!',
      sec3dMode: '3D Tabletop Paper Craft Generator',
      secDelta: 'Playtest Revision Delta (Pull List + Duplex Replacements)',
      deltaIntro: 'Compare Last Printed vs. Next revision locally by stable card ID, front/back PNGs, and copy counts — pull stale backs or extra copies and print ONLY what changed.',
      btnDeltaSample: '🧪 Lantern & Map Demo',
      btnDeltaAmbig: '⚠️ Test Ambiguous IDs',
      lblDeltaLast: 'Last Printed Manifest (id,name,front,back,copies):',
      lblDeltaNext: 'Next Revision Manifest (id,name,front,back,copies):',
      btnDownloadPullTxt: '📋 Download Sleeve Pull List (.txt)',
      subStandee: '🧍 Folded Paper Standees',
      subTuckbox: '📦 Parametric Deck Tuckbox',
      lblStandeeSize: 'Standee Base & Height Preset',
      standeeSmall: 'Small Creature (24 × 36 mm)',
      standeeMed: 'Medium 1-Inch Grid Hero (28 × 46 mm)',
      standeeLarge: 'Large Boss / Mecha (45 × 62 mm)',
      lblTuckW: 'Card Width (mm)',
      lblTuckH: 'Card Height (mm)',
      lblTuckCount: 'Deck Card Count',
      lblTuckGsm: 'Cardstock Thickness',
      gsm200: '200gsm Matte Cardstock (0.25mm/card)',
      gsm250: '250–300gsm Pro Core (0.31mm/card)',
      gsmSleeved: 'Sleeved Cards 60–100μm (0.46mm/card)',
      lblTuckTitle: 'Box Cover & Spine Title',
      lblTuckSub: 'Box Subtitle / Specs',
      btnPrintPdf: '🖨️ Print / Save Vector PDF',
      btnExportPng: '🖼️ Export 300 DPI PNG',
      btnExportSvg: '📐 Download 1:1 SVG Die-Line',
      lblZoom: 'Preview Zoom:',
      pnpBadge: '🎲 FROM OUR INDIE TABLETOP STUDIO',
      pnpTitle: 'Love Print-and-Play? Try Our 3 Original 2-Player Strategy Board Games!',
      pnpDesc: 'Play instant solo matches vs. built-in AI right in your browser, or grab the bilingual A4 + US Letter + Low-Ink Print-and-Play Trilogy Bundle.',
      pnpPlayBtn: '▶️ Play Free vs. AI in Browser',
      pnpBuyBtn: '📦 Get PnP Trilogy Bundle',
      seoGuidesTitle: '📘 Popular Print & Layout Use-Case Guides',
      modalTitle: 'Unlock CardSheet Studio Pro — Lifetime License',
      modalSubtitle: 'One-time $9.00 purchase (or Studio All-Access Pass). 100% local privacy, zero subscriptions.',
      modalFeat1: 'Unlimited Multi-Page Batch Deck Export (CSV / TSV / JSON / 54+ card decks auto-paginated)',
      modalFeat2: 'Duplex Back-Page Mirroring + 0.1mm Offset Calibration & Playtest Deck Delta Reprinter',
      modalFeat3: '3D Folded A-Frame Paper Standees & Custom Parametric Deck Tuckbox SVG/PDF Export',
      btnBuyPro: 'Buy CardSheet Pro Key ($9.00)',
      btnBuyAllAccess: 'Get Studio All-Access Pass ($19)',
      lblHaveKey: 'Already have a Gumroad License Key?',
      btnActivateKey: 'Activate Pro',
      btnPrintFree1Sheet: 'Or Print Free Single Front Sheet (Page 1 Only)',
      keySessionOnly: 'Pro unlocked for this visit. This browser is not saving site data, so keep your key and enter it again next time.',
      keyNoSdk: 'Activation did not load. Reload the page and try again.',
      keySuccess: '✅ License verified! All Pro batch, duplex calibration & 3D features are permanently unlocked.',
      keyInvalid: '❌ Invalid license key checksum. Check format XXXXXXXX-XXXX-XXXX-XXXX-XXXXXXXXXXXX.',
      freeBadgeNote: 'Free Tier: 1 Front Sheet unlimited prints · Pro ($9): Unlimited Batch + Duplex Calibration + 3D Tuckbox'
    },
    zh: {
      appTitle: 'CardSheet 卡牌与闪卡拼版工坊',
      appSub: '100% 浏览器纯本地排版 · 共线直刀裁切线 · 双面打印毫米级纠偏',
      tabCards: '卡牌 / 单词闪卡拼版',
      tabDelta: '测试版增量换牌',
      tab3d: '3D 折纸立牌与卡盒刀版',
      portalLink: '← 返回工坊全部工具',
      unlockBtn: '🔓 解锁专业版 ($9)',
      unlockedBtn: '✨ 专业版已激活',
      secPaper: '1. 打印纸张与标准尺寸预设',
      lblPaper: '纸张规格',
      lblOrient: '纸张方向',
      orientPortrait: '竖版 (Portrait)',
      orientLandscape: '横版 (Landscape)',
      lblPreset: '卡牌 / 闪卡 / 名片 / 贴纸预设',
      lblCustomW: '卡片宽度 (mm)',
      lblCustomH: '卡片高度 (mm)',
      lblRotateCard: '单卡在纸面旋转 90° 排布',
      secInput: '2. 卡组内容输入（文本闪卡生成 / 拖拽图片）',
      modeText: '✍️ 文本/单词闪卡设计器',
      modeImage: '🖼️ 拖拽正背面卡图',
      lblSamples: '一键载入体验卡组：',
      sampleVocab: '📚 双语单词闪卡',
      samplePnp: '⚔️ 微缩桌游卡组',
      sampleDnd: '🎲 跑团法术物品卡',
      sampleBiz: '💼 极简双面名片',
      sampleSticker: '⭐ 50mm 方形贴纸',
      sampleBatch54: '🧩 54张全套卡组 (Pro)',
      lblRawDeck: '输入或粘贴文本（正面 | 背面 | 标签 | 图标 | 份数）或直接粘贴 CSV / TSV / JSON：',
      btnImportCsv: '📂 批量导入 CSV / TSV / JSON',
      btnClearDeck: '恢复默认示例',
      lblTheme: '卡面视觉主题',
      themeStudy: '清爽背诵闪卡风',
      themeTabletop: '经典双线桌游边框',
      themeParchment: '复古羊皮纸法术书',
      themeMinimal: '极简商务名片风',
      themeBadge: '桌游指示物贴纸徽章',
      lblBackStyle: '卡牌背面内容模式',
      backStyleDef: '每张独立背面释义 / 详情文本',
      backStyleCrest: '统一深色桌游牌背纹章',
      backStyleLowInk: '统一省墨线框桌游牌背',
      lblCrestText: '统一牌背中央标题',
      lblFontScale: '字号缩放比例',
      dropFrontTitle: '拖拽正面卡图到此（支持多选 PNG / JPG / WebP / SVG）',
      dropFrontSub: '点击选择或拖入多张图片，全部在本地内存处理，绝不上传服务器',
      dropBackTitle: '可选：拖入牌背图片（1 张=全局通用牌背；多张=按文件名一一对应）',
      dropBackSub: '配合双面镜像与毫米级偏移校准，家用打印机也能正反严丝合缝',
      btnClearImgs: '清空已选图片',
      secMarks: '3. 共线直刀裁剪线与出血留白',
      lblMarkStyle: '裁切辅助线样式',
      markGuillotine: '外边距共线直刀线（3×3 仅需 8 刀裁完！）',
      markHairline: '全贯通极细辅助线',
      markCorners: '四角十字裁切标',
      markNone: '隐藏裁切线',
      lblGap: '卡片间距 Gap (mm)',
      lblBleed: '画面出血边 Bleed (mm)',
      lblMargin: '打印机安全留白 (mm)',
      lblCardBorder: '绘制卡面内边框线',
      secDuplex: '4. 双面自动镜像与打印机毫米级偏移校准',
      lblEnableDuplex: '开启双面打印背面镜像页',
      lblFlipEdge: '打印机双面翻转轴向',
      flipLong: '长边翻转（水平左右镜像 · 竖版标准双面）',
      flipShort: '短边翻转（上下垂直镜像 + 180°旋转）',
      lblPageOrder: '多页输出排列顺序',
      orderInterleaved: '正反交替（正1 → 背1 → 正2 · 自动双面直出）',
      orderGrouped: '正反分组（全部正面 → 全部背面 · 手动翻面）',
      lblOffsetX: '背面水平纠偏 (±X mm)',
      lblOffsetY: '背面垂直纠偏 (±Y mm)',
      btnResetOffset: '归零 (0.0 mm)',
      duplexTip: '💡 校准秘诀：先打 1 张测试页对着窗户透光观察，若背面偏左 1.2mm，只需将上方 X 设为 +1.2mm 即可零误差对齐！',
      sec3dMode: '3D 折纸桌游立牌与参数化卡盒生成器',
      secDelta: '桌游原型版本对比（抽牌清单 + 双面增量补印页）',
      deltaIntro: '基于稳定卡牌 ID、正背面 PNG 字节指纹与张数对比上一印次与新版——精准列出需从牌套抽出的旧卡并仅排印变更卡面。',
      btnDeltaSample: '🧪 载入提灯与地图示例',
      btnDeltaAmbig: '⚠️ 测试重号/缺号拦截',
      lblDeltaLast: '上一印次清单 (id,name,front,back,copies)：',
      lblDeltaNext: '新版卡表清单 (id,name,front,back,copies)：',
      btnDownloadPullTxt: '📋 下载抽牌更换核对单 (.txt)',
      subStandee: '🧍 折叠三角桌游立牌',
      subTuckbox: '📦 参数化卡盒展开刀版',
      lblStandeeSize: '立牌底座与高度规格',
      standeeSmall: '小型怪物/随从 (24 × 36 mm)',
      standeeMed: '标准 1英寸跑团格子英雄 (28 × 46 mm)',
      standeeLarge: '大型 Boss / 机甲立牌 (45 × 62 mm)',
      lblTuckW: '内部卡牌宽度 (mm)',
      lblTuckH: '内部卡牌高度 (mm)',
      lblTuckCount: '收纳卡牌张数',
      lblTuckGsm: '卡纸克重与牌套厚度',
      gsm200: '200g 哑粉/白卡裸牌 (0.25mm/张)',
      gsm250: '250–300g 专业蓝芯卡纸 (0.31mm/张)',
      gsmSleeved: '已套磨砂牌套卡牌 (0.46mm/张)',
      lblTuckTitle: '卡盒封面与侧脊主标题',
      lblTuckSub: '卡盒副标题 / 容量标注',
      btnPrintPdf: '🖨️ 矢量打印 / 导出 PDF',
      btnExportPng: '🖼️ 导出 300 DPI 高清拼版图',
      btnExportSvg: '📐 下载 1:1 矢量 SVG 刀版',
      lblZoom: '画布缩放：',
      pnpBadge: '🎲 青叶像素独立桌游推荐',
      pnpTitle: '喜欢打印即玩 (PnP)？来体验我们原创的 3 款双人策略桌面游戏！',
      pnpDesc: '无需下载即可在浏览器免费挑战内置 AI 陪练，支持一键获取中英双语 A4 + US Letter + 省墨版完整打印典藏合集。',
      pnpPlayBtn: '▶️ 免费在线试玩 (AI 陪练)',
      pnpBuyBtn: '📦 获取三部曲完整打印包',
      seoGuidesTitle: '📘 热门卡牌拼版与双面打印专题指南',
      modalTitle: '解锁 CardSheet Studio Pro 专业版（一次买断永久可用）',
      modalSubtitle: '仅需 $9.00 一次性激活码买断，美元付款（Gumroad，支持银行卡/PayPal），或工坊全通证；零订阅，100% 本地隐私运行。',
      modalFeat1: '无限页数批量套版导出（支持 CSV / TSV / JSON 与 54+ 张全套桌游卡组自动分页）',
      modalFeat2: '双面打印自动镜像 + 0.1mm 偏移校准 & 原型测牌增量换牌补印工坊',
      modalFeat3: '3D 折纸桌游立牌（背面自动倒置对齐）与自定义牌厚参数化卡盒 SVG/PDF 刀版导出',
      btnBuyPro: '获取 CardSheet Pro 激活码 ($9，美元付款)',
      btnBuyAllAccess: '获取工坊全产品通证 ($19 / ¥69)',
      lblHaveKey: '已获取 Gumroad License Key 许可证密钥？在此粘贴立即解锁：',
      btnActivateKey: '立即激活专业版',
      btnPrintFree1Sheet: '先免费打印单页正面（仅导出第 1 页正面）',
      keySessionOnly: 'Pro 已在本次打开期间激活。此浏览器无法保存本站数据，请保留激活码，下次打开时重新输入。',
      keyNoSdk: '激活组件未能加载，请刷新页面后重试。',
      keySuccess: '✅ 激活码校验通过！批量多页、双面毫米校准与 3D 立牌卡盒导出已永久解锁。',
      keyInvalid: '❌ 激活码格式或校验和无效，请核对 XXXXXXXX-XXXX-XXXX-XXXX-XXXXXXXXXXXX。',
      freeBadgeNote: '免费版：单页正面高清拼版与共线裁切线永久免费 · Pro版：解锁无限批量分页 + 双面偏移校准 + 3D立牌卡盒'
    }
  };

  var state = {
    lang: 'en',
    workspaceTab: 'cards', // 'cards' | '3d-studio'
    sub3dMode: 'standee',  // 'standee' | 'tuckbox'
    paperId: 'a4',
    orientation: 'portrait',
    presetId: 'poker',
    customWMm: 63.5,
    customHMm: 88.9,
    rotateCards: false,
    inputMode: 'text', // 'text' | 'image'
    activeSample: 'vocab',
    rawDeckText: CardSheetCore.SAMPLE_DECKS.vocab.rawText,
    theme: 'study',
    backStyle: 'def', // 'def' | 'crest' | 'low-ink'
    crestText: '📚 ACTIVE RECALL',
    fontScale: 100,
    uploadedFronts: [], // [{ name, dataUrl, imgEl }]
    uploadedBacks: [],  // [{ name, dataUrl, imgEl }]
    markStyle: 'guillotine', // 'guillotine' | 'hairline' | 'corners' | 'none'
    gapMm: 0,
    bleedMm: 0,
    safeMarginMm: 5.0,
    showInnerBorder: true,
    includeBacks: false,
    flipEdge: 'long',
    pageOrder: 'interleaved',
    offsetXMm: 0,
    offsetYMm: 0,
    standeeSize: 'medium',
    tuckCardW: 63.5,
    tuckCardH: 88.9,
    tuckCount: 54,
    tuckThickness: 0.31,
    tuckTitle: 'RELIC DUEL',
    tuckSubtitle: '54 Cards · 63.5×88.9mm PnP Edition',
    deltaLastText: CardSheetCore.SAMPLE_PLAYTEST_REVISIONS.lastPrintedCsv,
    deltaNextText: CardSheetCore.SAMPLE_PLAYTEST_REVISIONS.nextCsv,
    deltaLastImages: {},
    deltaNextImages: {},
    deltaStrictFiles: false,
    zoom: 0.72,
    freeSinglePageOverride: false
  };

  function $(id) {
    return document.getElementById(id);
  }

  function t(key) {
    var dict = I18N[state.lang] || I18N.en;
    return dict[key] !== undefined ? dict[key] : (I18N.en[key] || key);
  }

  function isProUnlocked() {
    if (window.__CARDSHEET_OFFLINE_PRO_EDITION__ === true) return true;
    if (window.CraftLeafSDK && CraftLeafSDK.isUnlocked(PRODUCT_ID, KEY_PREFIX)) return true;
    return false;
  }

  function getActiveCards() {
    if (state.inputMode === 'image' && state.uploadedFronts.length > 0) {
      var sharedBack = state.uploadedBacks.length === 1 ? state.uploadedBacks[0] : null;
      return state.uploadedFronts.map(function (f, idx) {
        var matchedBack = sharedBack || state.uploadedBacks[idx] || null;
        return {
          id: 'img-card-' + (idx + 1),
          index: idx,
          front: f.name,
          back: '',
          tag: '',
          icon: '',
          frontImg: f.dataUrl,
          frontImgEl: f.imgEl,
          backImg: matchedBack ? matchedBack.dataUrl : null,
          backImgEl: matchedBack ? matchedBack.imgEl : null
        };
      });
    }
    return CardSheetCore.parseDeckInput(state.rawDeckText, 'auto');
  }

  function applyPresetDefaults(presetId, loadRecommendedSample) {
    var p = CardSheetCore.PRESETS[presetId] || CardSheetCore.PRESETS.poker;
    state.presetId = p.id;
    state.orientation = p.defaultOrientation || 'portrait';
    state.gapMm = p.defaultGapMm;
    state.bleedMm = p.defaultBleedMm;
    state.safeMarginMm = p.defaultSafeMarginMm;
    state.rotateCards = false;
    if (p.id !== 'custom') {
      state.customWMm = p.widthMm;
      state.customHMm = p.heightMm;
      state.tuckCardW = p.widthMm;
      state.tuckCardH = p.heightMm;
    }
    if (loadRecommendedSample && p.recommendedSample && CardSheetCore.SAMPLE_DECKS[p.recommendedSample]) {
      loadSampleDeck(p.recommendedSample, false);
    }
    syncFormInputsFromState();
  }

  function loadSampleDeck(sampleId, shouldRender) {
    var samp = CardSheetCore.SAMPLE_DECKS[sampleId];
    if (!samp) return;
    state.activeSample = sampleId;
    state.inputMode = 'text';
    state.rawDeckText = samp.rawText;
    state.theme = samp.theme || 'study';
    state.crestText = samp.backCrest || '⚔️ RELIC DUEL';
    if (sampleId === 'pnp' || sampleId === 'batch54') {
      state.backStyle = 'crest';
    } else {
      state.backStyle = 'def';
    }
    if (sampleId === 'batch54') {
      state.includeBacks = true;
    }
    syncFormInputsFromState();
    if (shouldRender !== false) renderAll();
  }

  function syncFormInputsFromState() {
    if ($('presetSelect')) $('presetSelect').value = state.presetId;
    if ($('customWInput')) $('customWInput').value = state.customWMm;
    if ($('customHInput')) $('customHInput').value = state.customHMm;
    if ($('customDimsRow')) $('customDimsRow').style.display = state.presetId === 'custom' ? 'grid' : 'none';
    if ($('rotateCardCheck')) $('rotateCardCheck').checked = state.rotateCards;
    if ($('deckTextarea')) $('deckTextarea').value = state.rawDeckText;
    if ($('themeSelect')) $('themeSelect').value = state.theme;
    if ($('backStyleSelect')) $('backStyleSelect').value = state.backStyle;
    if ($('crestInput')) $('crestInput').value = state.crestText;
    if ($('fontScaleRange')) $('fontScaleRange').value = state.fontScale;
    if ($('fontScaleVal')) $('fontScaleVal').textContent = state.fontScale + '%';
    if ($('markStyleSelect')) $('markStyleSelect').value = state.markStyle;
    if ($('gapInput')) $('gapInput').value = state.gapMm;
    if ($('gapRange')) $('gapRange').value = state.gapMm;
    if ($('bleedInput')) $('bleedInput').value = state.bleedMm;
    if ($('bleedRange')) $('bleedRange').value = state.bleedMm;
    if ($('marginInput')) $('marginInput').value = state.safeMarginMm;
    if ($('marginRange')) $('marginRange').value = state.safeMarginMm;
    if ($('innerBorderCheck')) $('innerBorderCheck').checked = state.showInnerBorder;
    if ($('duplexCheck')) $('duplexCheck').checked = state.includeBacks;
    if ($('flipEdgeSelect')) $('flipEdgeSelect').value = state.flipEdge;
    if ($('pageOrderSelect')) $('pageOrderSelect').value = state.pageOrder;
    if ($('offsetXRange')) $('offsetXRange').value = state.offsetXMm;
    if ($('offsetXInput')) $('offsetXInput').value = state.offsetXMm;
    if ($('offsetYRange')) $('offsetYRange').value = state.offsetYMm;
    if ($('offsetYInput')) $('offsetYInput').value = state.offsetYMm;
    if ($('standeeSizeSelect')) $('standeeSizeSelect').value = state.standeeSize;
    if ($('tuckWInput')) $('tuckWInput').value = state.tuckCardW;
    if ($('tuckHInput')) $('tuckHInput').value = state.tuckCardH;
    if ($('tuckCountInput')) $('tuckCountInput').value = state.tuckCount;
    if ($('tuckGsmSelect')) $('tuckGsmSelect').value = String(state.tuckThickness);
    if ($('tuckTitleInput')) $('tuckTitleInput').value = state.tuckTitle;
    if ($('tuckSubInput')) $('tuckSubInput').value = state.tuckSubtitle;
    if ($('deltaLastTextarea')) $('deltaLastTextarea').value = state.deltaLastText;
    if ($('deltaNextTextarea')) $('deltaNextTextarea').value = state.deltaNextText;
    if ($('zoomSelect')) $('zoomSelect').value = String(state.zoom);

    // Segmented buttons active states
    setSegActive('paperA4Btn', state.paperId === 'a4');
    setSegActive('paperLetterBtn', state.paperId === 'letter');
    setSegActive('orientPortraitBtn', state.orientation === 'portrait');
    setSegActive('orientLandscapeBtn', state.orientation === 'landscape');
    setSegActive('inputModeTextBtn', state.inputMode === 'text');
    setSegActive('inputModeImgBtn', state.inputMode === 'image');
    setSegActive('tabCardsBtn', state.workspaceTab === 'cards');
    setSegActive('tabDeltaBtn', state.workspaceTab === 'delta');
    setSegActive('tab3dBtn', state.workspaceTab === '3d-studio');
    setSegActive('subStandeeBtn', state.sub3dMode === 'standee');
    setSegActive('subTuckboxBtn', state.sub3dMode === 'tuckbox');

    if ($('textDesignerPane')) $('textDesignerPane').style.display = state.inputMode === 'text' ? 'block' : 'none';
    if ($('imageDropPane')) $('imageDropPane').style.display = state.inputMode === 'image' ? 'block' : 'none';
    if ($('cardsSidebarSections')) $('cardsSidebarSections').style.display = state.workspaceTab === 'cards' ? 'contents' : 'none';
    if ($('deltaSidebarSection')) $('deltaSidebarSection').style.display = state.workspaceTab === 'delta' ? 'block' : 'none';
    if ($('studio3dSidebarSection')) $('studio3dSidebarSection').style.display = state.workspaceTab === '3d-studio' ? 'block' : 'none';
    if ($('standeeControlsPane')) $('standeeControlsPane').style.display = state.sub3dMode === 'standee' ? 'block' : 'none';
    if ($('tuckboxControlsPane')) $('tuckboxControlsPane').style.display = state.sub3dMode === 'tuckbox' ? 'block' : 'none';
    if ($('exportSvgBtn')) $('exportSvgBtn').style.display = (state.workspaceTab === '3d-studio' && state.sub3dMode === 'tuckbox') ? 'inline-flex' : 'none';
  }

  function setSegActive(id, active) {
    var el = $(id);
    if (!el) return;
    if (active) el.classList.add('active');
    else el.classList.remove('active');
  }

  function updateDynamicPrintPageRule(paperId, orientation) {
    var paper = CardSheetCore.PAPERS[paperId] || CardSheetCore.PAPERS.a4;
    var sizeCss = orientation === 'landscape' ? paper.cssSizeLandscape : paper.cssSizePortrait;
    var wMm = orientation === 'landscape' ? paper.heightMm : paper.widthMm;
    var hMm = orientation === 'landscape' ? paper.widthMm : paper.heightMm;
    var st = $('dynamicPageStyle');
    if (!st) {
      st = document.createElement('style');
      st.id = 'dynamicPageStyle';
      document.head.appendChild(st);
    }
    st.textContent = '@page { size: ' + sizeCss + '; margin: 0; }\n' +
      '@media print { .print-sheet { width: ' + wMm + 'mm !important; height: ' + hMm + 'mm !important; } }';
  }

  function buildSheetGuidesSvg(page, grid) {
    var w = grid.paperWMm;
    var h = grid.paperHMm;
    var style = state.markStyle;
    var parts = [
      '<svg class="sheet-guides-svg" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + w + ' ' + h + '">'
    ];

    if (style !== 'none') {
      var vCuts = page.verticalCutsMm || [];
      var hCuts = page.horizontalCutsMm || [];
      var strokeColor = '#0f172a';
      var strokeW = 0.24;

      var topTickStart = 1.2;
      var topTickEnd = Math.max(2.6, Math.min(grid.originYMm - 1.2, 8.5));
      var botTickEnd = h - 1.2;
      var botTickStart = Math.min(h - 2.6, Math.max(h - grid.originYMm + 1.2, h - 8.5));

      var leftTickStart = 1.2;
      var leftTickEnd = Math.max(2.6, Math.min(grid.originXMm - 1.2, 8.5));
      var rightTickEnd = w - 1.2;
      var rightTickStart = Math.min(w - 2.6, Math.max(w - grid.originXMm + 1.2, w - 8.5));

      if (style === 'guillotine' || style === 'hairline') {
        for (var i = 0; i < vCuts.length; i++) {
          var x = vCuts[i];
          if (grid.originYMm >= 2.2) {
            parts.push('<line x1="' + x + '" y1="' + topTickStart + '" x2="' + x + '" y2="' + topTickEnd + '" stroke="' + strokeColor + '" stroke-width="' + strokeW + '" />');
            parts.push('<line x1="' + x + '" y1="' + botTickStart + '" x2="' + x + '" y2="' + botTickEnd + '" stroke="' + strokeColor + '" stroke-width="' + strokeW + '" />');
          } else {
            parts.push('<line x1="' + x + '" y1="0" x2="' + x + '" y2="2.5" stroke="' + strokeColor + '" stroke-width="' + strokeW + '" />');
            parts.push('<line x1="' + x + '" y1="' + (h - 2.5) + '" x2="' + x + '" y2="' + h + '" stroke="' + strokeColor + '" stroke-width="' + strokeW + '" />');
          }
          if (style === 'hairline') {
            parts.push('<line x1="' + x + '" y1="' + topTickEnd + '" x2="' + x + '" y2="' + botTickStart + '" stroke="#94a3b8" stroke-width="0.16" stroke-dasharray="1.5,1.5" />');
          }
        }

        for (var j = 0; j < hCuts.length; j++) {
          var y = hCuts[j];
          if (grid.originXMm >= 2.2) {
            parts.push('<line x1="' + leftTickStart + '" y1="' + y + '" x2="' + leftTickEnd + '" y2="' + y + '" stroke="' + strokeColor + '" stroke-width="' + strokeW + '" />');
            parts.push('<line x1="' + rightTickStart + '" y1="' + y + '" x2="' + rightTickEnd + '" y2="' + y + '" stroke="' + strokeColor + '" stroke-width="' + strokeW + '" />');
          } else {
            parts.push('<line x1="0" y1="' + y + '" x2="2.5" y2="' + y + '" stroke="' + strokeColor + '" stroke-width="' + strokeW + '" />');
            parts.push('<line x1="' + (w - 2.5) + '" y1="' + y + '" x2="' + w + '" y2="' + y + '" stroke="' + strokeColor + '" stroke-width="' + strokeW + '" />');
          }
          if (style === 'hairline') {
            parts.push('<line x1="' + leftTickEnd + '" y1="' + y + '" x2="' + rightTickStart + '" y2="' + y + '" stroke="#94a3b8" stroke-width="0.16" stroke-dasharray="1.5,1.5" />');
          }
        }
      } else if (style === 'corners') {
        for (var vx = 0; vx < vCuts.length; vx++) {
          for (var hy = 0; hy < hCuts.length; hy++) {
            var cx = vCuts[vx];
            var cy = hCuts[hy];
            parts.push('<line x1="' + (cx - 1.8) + '" y1="' + cy + '" x2="' + (cx + 1.8) + '" y2="' + cy + '" stroke="#334155" stroke-width="0.2" />');
            parts.push('<line x1="' + cx + '" y1="' + (cy - 1.8) + '" x2="' + cx + '" y2="' + (cy + 1.8) + '" stroke="#334155" stroke-width="0.2" />');
          }
        }
      }
    }

    // Duplex Light-Hold Alignment Crosshair Target in top margin when duplex is enabled
    if (state.includeBacks && page.calibrationCrosshair && grid.originYMm >= 6.5) {
      var tx = page.calibrationCrosshair.xMm;
      var ty = page.calibrationCrosshair.yMm;
      var col = page.side === 'back' ? '#6d28d9' : '#0f172a';
      parts.push('<circle cx="' + tx + '" cy="' + ty + '" r="1.8" fill="none" stroke="' + col + '" stroke-width="0.22" />');
      parts.push('<line x1="' + (tx - 3.2) + '" y1="' + ty + '" x2="' + (tx + 3.2) + '" y2="' + ty + '" stroke="' + col + '" stroke-width="0.22" />');
      parts.push('<line x1="' + tx + '" y1="' + (ty - 2.6) + '" x2="' + tx + '" y2="' + (ty + 2.6) + '" stroke="' + col + '" stroke-width="0.22" />');
      for (var mm = -4; mm <= 4; mm++) {
        if (mm === 0) continue;
        parts.push('<line x1="' + (tx + mm) + '" y1="' + (ty - 0.7) + '" x2="' + (tx + mm) + '" y2="' + (ty + 0.7) + '" stroke="' + col + '" stroke-width="0.16" />');
      }
    }

    parts.push('</svg>');
    return parts.join('');
  }

  function escapeHtml(s) {
    return String(s || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function buildCardInnerHtml(card, side, grid) {
    var baseFontPt = Math.max(7.0, Math.min(13.5, Math.min(grid.cardWMm, grid.cardHMm) * 0.145)) * (state.fontScale / 100.0);
    var radiusCss = (grid.bleedMm === 0 && grid.gapMm > 0 && grid.cornerRadiusMm > 0) ? (grid.cornerRadiusMm + 'mm') : '0mm';

    if (side === 'front' && card.frontImg) {
      return '<img class="card-img-fill" src="' + card.frontImg + '" alt="' + escapeHtml(card.front) + '" />';
    }
    if (side === 'back' && card.backImg) {
      return '<img class="card-img-fill" src="' + card.backImg + '" alt="Card Back" />';
    }

    if (side === 'back' && (state.backStyle === 'crest' || state.backStyle === 'low-ink' || (!card.back && state.inputMode === 'image'))) {
      var lowInkCls = state.backStyle === 'low-ink' ? ' low-ink' : '';
      return '<div class="card-crest-back' + lowInkCls + '" style="font-size:' + baseFontPt.toFixed(1) + 'pt;border-radius:' + radiusCss + ';">' +
        '<div style="font-size:1.8em;margin-bottom:4px;">✦</div>' +
        '<div style="font-weight:800;letter-spacing:0.08em;font-size:0.92em;">' + escapeHtml(state.crestText || 'CRAFTLEAF') + '</div>' +
        '</div>';
    }

    var frameCls = state.showInnerBorder ? ' with-frame' : '';
    var themeCls = 'theme-' + (state.theme || 'study');

    if (side === 'front') {
      var showSubOnSingleSide = !state.includeBacks && card.back && state.theme !== 'study';
      return '<div class="card-designed ' + themeCls + frameCls + '" style="font-size:' + baseFontPt.toFixed(1) + 'pt;border-radius:' + radiusCss + ';">' +
        '<div class="card-top-bar">' +
          (card.tag ? '<span class="card-tag-pill">' + escapeHtml(card.tag) + '</span>' : '<span></span>') +
          (card.icon ? '<span class="card-icon-glyph">' + escapeHtml(card.icon) + '</span>' : '') +
        '</div>' +
        '<div class="card-center-body">' +
          '<div class="card-front-heading">' + escapeHtml(card.front) + '</div>' +
          (showSubOnSingleSide ? '<div class="card-front-subhint">' + escapeHtml(card.back) + '</div>' : '') +
        '</div>' +
        '<div class="card-foot-bar">' +
          '<span>#' + (card.index + 1) + '</span>' +
          '<span>' + (state.includeBacks ? 'FRONT' : (grid.cardWMm + '×' + grid.cardHMm + 'mm')) + '</span>' +
        '</div>' +
      '</div>';
    }

    // Back side with per-card definition/answer
    return '<div class="card-designed ' + themeCls + frameCls + '" style="font-size:' + baseFontPt.toFixed(1) + 'pt;border-radius:' + radiusCss + ';">' +
      '<div class="card-top-bar">' +
        '<span class="card-tag-pill">' + escapeHtml(card.front) + '</span>' +
        (card.icon ? '<span class="card-icon-glyph">' + escapeHtml(card.icon) + '</span>' : '') +
      '</div>' +
      '<div class="card-center-body">' +
        '<div class="card-back-definition">' + escapeHtml(card.back || '—') + '</div>' +
      '</div>' +
      '<div class="card-foot-bar">' +
        '<span>#' + (card.index + 1) + ' · BACK</span>' +
        '<span>' + escapeHtml(card.tag || '') + '</span>' +
      '</div>' +
    '</div>';
  }

  function renderCardSheetsStage() {
    var stage = $('sheetStageScroll');
    if (!stage) return;

    var cards = getActiveCards();
    var grid = CardSheetCore.computeSheetGrid({
      paperId: state.paperId,
      orientation: state.orientation,
      presetId: state.presetId,
      customWMm: state.customWMm,
      customHMm: state.customHMm,
      rotateCards: state.rotateCards,
      bleedMm: state.bleedMm,
      gapMm: state.gapMm,
      safeMarginMm: state.safeMarginMm
    });

    updateDynamicPrintPageRule(grid.paperId, grid.orientation);

    var pages = CardSheetCore.computePaginatedSheets(cards, grid, {
      includeBacks: state.includeBacks,
      flipEdge: state.flipEdge,
      pageOrder: state.pageOrder,
      offsetXMm: state.offsetXMm,
      offsetYMm: state.offsetYMm
    });

    // Update sidebar metric banner
    var metricEl = $('gridMetricBanner');
    if (metricEl) {
      if (state.lang === 'zh') {
        metricEl.innerHTML = '<span>📐 ' + grid.cols + '列 × ' + grid.rows + '行 = <strong>' + grid.perSheet + ' 张/页</strong></span>' +
          '<span>✂️ 共线直裁 <strong>' + grid.totalGuillotineCuts + ' 刀</strong> · 共 ' + pages.length + ' 页</span>';
      } else {
        metricEl.innerHTML = '<span>📐 ' + grid.cols + ' × ' + grid.rows + ' = <strong>' + grid.perSheet + ' cards/sheet</strong></span>' +
          '<span>✂️ <strong>' + grid.totalGuillotineCuts + ' straight cuts</strong> · ' + pages.length + ' page(s)</span>';
      }
    }

    var pxPerMmScreen = 3.779527559; // 96 DPI CSS mm
    var scaledWrapperH = Math.round(grid.paperHMm * pxPerMmScreen * state.zoom);
    var scaledWrapperW = Math.round(grid.paperWMm * pxPerMmScreen * state.zoom);

    var proUnlocked = isProUnlocked();
    var html = [];

    for (var pIdx = 0; pIdx < pages.length; pIdx++) {
      var page = pages[pIdx];
      var isProPage = (page.side === 'back') || (page.sheetNumber > 1);
      var sideLabel = page.side === 'front'
        ? (state.lang === 'zh' ? '正面 (Front)' : 'FRONT SIDE')
        : (state.lang === 'zh'
          ? ('镜像背面 (Back · 纠偏 X:' + (page.offsetXMm >= 0 ? '+' : '') + page.offsetXMm + 'mm, Y:' + (page.offsetYMm >= 0 ? '+' : '') + page.offsetYMm + 'mm)')
          : ('MIRRORED BACK (Offset X:' + (page.offsetXMm >= 0 ? '+' : '') + page.offsetXMm + 'mm, Y:' + (page.offsetYMm >= 0 ? '+' : '') + page.offsetYMm + 'mm)'));

      var lockBadge = (!proUnlocked && isProPage)
        ? ' <span class="pro-pill-mini">PRO EXPORT</span>'
        : '';

      var excludeCls = (state.freeSinglePageOverride && pIdx > 0) ? ' print-excluded' : '';

      html.push('<div class="sheet-wrapper' + excludeCls + '" style="min-height:' + (scaledWrapperH + 30) + 'px;min-width:' + scaledWrapperW + 'px;">');
      html.push(
        '<div class="sheet-caption">' +
          '<span>' + (state.lang === 'zh' ? ('第 ' + (pIdx + 1) + ' / ' + pages.length + ' 页（卡组第 ' + page.sheetNumber + ' 张纸）') : ('Page ' + (pIdx + 1) + ' of ' + pages.length + ' (Sheet #' + page.sheetNumber + ')')) + '</span>' +
          '<span class="side-badge ' + page.side + '">' + sideLabel + '</span>' +
          lockBadge +
        '</div>'
      );
      html.push(
        '<div class="print-sheet" data-page-index="' + pIdx + '" style="width:' + grid.paperWMm + 'mm;height:' + grid.paperHMm + 'mm;transform:scale(' + state.zoom + ');">'
      );

      for (var s = 0; s < page.slots.length; s++) {
        var slot = page.slots[s];
        var rotCss = slot.rotateDeg ? ('transform:rotate(' + slot.rotateDeg + 'deg);') : '';
        html.push(
          '<div class="card-cell" style="left:' + slot.cellXMm + 'mm;top:' + slot.cellYMm + 'mm;width:' + grid.cellWMm + 'mm;height:' + grid.cellHMm + 'mm;' + rotCss + '">' +
            '<div class="card-trim-box" style="left:' + grid.bleedMm + 'mm;top:' + grid.bleedMm + 'mm;width:' + grid.cardWMm + 'mm;height:' + grid.cardHMm + 'mm;">' +
              buildCardInnerHtml(slot.card, page.side, grid) +
            '</div>' +
          '</div>'
        );
      }

      html.push(buildSheetGuidesSvg(page, grid));
      html.push('</div></div>');
    }

    stage.innerHTML = html.join('');
    state._lastGrid = grid;
    state._lastPages = pages;
  }

  function render3dStudioStage() {
    var stage = $('sheetStageScroll');
    if (!stage) return;
    var pxPerMmScreen = 3.779527559;
    var proUnlocked = isProUnlocked();

    if (state.sub3dMode === 'standee') {
      var cards = getActiveCards();
      var sheets = CardSheetCore.computeStandeeLayout(cards, {
        paperId: state.paperId,
        sizePreset: state.standeeSize
      });
      var sh0 = sheets[0];
      updateDynamicPrintPageRule(state.paperId, 'portrait');

      var scaledH = Math.round(sh0.paperHMm * pxPerMmScreen * state.zoom);
      var scaledW = Math.round(sh0.paperWMm * pxPerMmScreen * state.zoom);
      var html = [];

      for (var p = 0; p < sheets.length; p++) {
        var sh = sheets[p];
        html.push('<div class="sheet-wrapper" style="min-height:' + (scaledH + 30) + 'px;min-width:' + scaledW + 'px;">');
        html.push(
          '<div class="sheet-caption">' +
            '<span>' + (state.lang === 'zh'
              ? ('3D 折叠桌游立牌拼版 · 第 ' + sh.sheetNumber + ' 页（每页 ' + sh.perSheet + ' 枚，反面已自动 180° 倒置对齐折痕）')
              : ('3D Folded A-Frame Standees · Sheet ' + sh.sheetNumber + ' (' + sh.perSheet + '/sheet · Back auto-inverted 180° across mountain fold)')) +
            '</span>' +
            (!proUnlocked ? '<span class="pro-pill-mini">PRO EXPORT</span>' : '') +
          '</div>'
        );
        html.push('<div class="print-sheet" style="width:' + sh.paperWMm + 'mm;height:' + sh.paperHMm + 'mm;transform:scale(' + state.zoom + ');">');

        for (var i = 0; i < sh.slots.length; i++) {
          var sl = sh.slots[i];
          var c = sl.card;
          html.push(
            '<div style="position:absolute;left:' + sl.xMm + 'mm;top:' + sl.yMm + 'mm;width:' + sh.stripWMm + 'mm;height:' + sh.stripHMm + 'mm;border:0.35mm solid #0f172a;background:#ffffff;font-size:7.5pt;overflow:hidden;">' +
              // Glue tab
              '<div style="height:' + sh.glueMm + 'mm;border-bottom:0.3mm dashed #2563eb;background:repeating-linear-gradient(45deg,#f8fafc,#f8fafc 2mm,#e2e8f0 2mm,#e2e8f0 3mm);display:flex;align-items:center;justify-content:center;font-size:6pt;font-weight:700;color:#475569;">GLUE TAB</div>' +
              // Inverted Back Panel
              '<div style="height:' + sh.bodyHMm + 'mm;border-bottom:0.45mm dash-dot #dc2626;border-bottom:0.4mm dashed #dc2626;transform:rotate(180deg);display:flex;flex-direction:column;align-items:center;justify-content:center;padding:2mm;text-align:center;">' +
                (c.frontImg
                  ? '<img src="' + c.frontImg + '" style="max-width:100%;max-height:100%;object-fit:contain;" />'
                  : ('<div style="font-size:15pt;margin-bottom:1.5mm;">' + escapeHtml(c.icon || '🛡️') + '</div><div style="font-weight:800;line-height:1.15;">' + escapeHtml(c.front) + '</div><div style="font-size:6pt;color:#64748b;margin-top:1mm;">BACK</div>')) +
              '</div>' +
              // Upright Front Panel
              '<div style="height:' + sh.bodyHMm + 'mm;border-bottom:0.3mm dashed #2563eb;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:2mm;text-align:center;">' +
                (c.frontImg
                  ? '<img src="' + c.frontImg + '" style="max-width:100%;max-height:100%;object-fit:contain;" />'
                  : ('<div style="font-size:15pt;margin-bottom:1.5mm;">' + escapeHtml(c.icon || '🛡️') + '</div><div style="font-weight:800;line-height:1.15;">' + escapeHtml(c.front) + '</div><div style="font-size:6pt;color:#475569;margin-top:1mm;">' + escapeHtml(c.tag || 'HERO') + '</div>')) +
              '</div>' +
              // Bottom Base Flap
              '<div style="height:' + sh.baseMm + 'mm;background:#f8fafc;display:flex;align-items:center;justify-content:center;font-size:6pt;color:#64748b;font-weight:700;">BASE (' + sh.bodyWMm + '×' + sh.baseMm + 'mm)</div>' +
            '</div>'
          );
        }

        html.push('</div></div>');
      }
      stage.innerHTML = html.join('');
      state._lastTuckGeom = null;
    } else {
      // Parametric Tuckbox SVG Die-Line
      var geom = CardSheetCore.computeTuckboxGeometry({
        paperId: state.paperId,
        cardWMm: state.tuckCardW,
        cardHMm: state.tuckCardH,
        cardCount: state.tuckCount,
        cardThicknessMm: state.tuckThickness,
        title: state.tuckTitle,
        subtitle: state.tuckSubtitle
      });
      updateDynamicPrintPageRule(geom.paperId, geom.orientation);
      var svgMarkup = CardSheetCore.renderTuckboxSvg(geom, state.lang);
      state._lastTuckGeom = geom;
      state._lastTuckSvg = svgMarkup;

      var tScaledH = Math.round(geom.sheetHMm * pxPerMmScreen * state.zoom);
      var tScaledW = Math.round(geom.sheetWMm * pxPerMmScreen * state.zoom);
      var fitNote = geom.fitsSingleSheet
        ? (state.lang === 'zh' ? '✅ 完美适配单张纸打印' : '✅ Fits single sheet at 100% scale')
        : (state.lang === 'zh' ? '⚠️ 展开图超出当前纸张，建议减小牌数或使用更大纸张' : '⚠️ Net exceeds single sheet — reduce card count or print on A3');

      var tuckMetric = $('tuckMetricBanner');
      if (tuckMetric) {
        tuckMetric.innerHTML = '<span>📦 ' + geom.boxWMm + ' × ' + geom.boxHMm + ' × <strong>' + geom.boxDMm + ' mm</strong></span>' +
          '<span>' + fitNote + '</span>';
      }

      stage.innerHTML =
        '<div class="sheet-wrapper" style="min-height:' + (tScaledH + 30) + 'px;min-width:' + tScaledW + 'px;">' +
          '<div class="sheet-caption">' +
            '<span>' + (state.lang === 'zh'
              ? ('1:1 参数化卡盒刀版（盒体 ' + geom.boxWMm + '×' + geom.boxHMm + '×' + geom.boxDMm + 'mm · 展开净尺寸 ' + geom.netWMm + '×' + geom.netHMm + 'mm）')
              : ('1:1 Parametric Tuckbox Die-Line (Box ' + geom.boxWMm + '×' + geom.boxHMm + '×' + geom.boxDMm + 'mm · Unfolded ' + geom.netWMm + '×' + geom.netHMm + 'mm)')) +
            '</span>' +
            (!proUnlocked ? '<span class="pro-pill-mini">PRO EXPORT</span>' : '') +
          '</div>' +
          '<div class="print-sheet" style="width:' + geom.sheetWMm + 'mm;height:' + geom.sheetHMm + 'mm;transform:scale(' + state.zoom + ');">' +
            svgMarkup +
          '</div>' +
        '</div>';
    }
  }

  function applyI18nToDom() {
    document.documentElement.lang = state.lang === 'zh' ? 'zh-CN' : 'en';
    var nodes = document.querySelectorAll('[data-i18n]');
    for (var i = 0; i < nodes.length; i++) {
      var key = nodes[i].getAttribute('data-i18n');
      nodes[i].textContent = t(key);
    }

    // Populate localized preset options
    var presetSel = $('presetSelect');
    if (presetSel) {
      var curVal = state.presetId;
      var keys = Object.keys(CardSheetCore.PRESETS);
      var optsHtml = '';
      for (var k = 0; k < keys.length; k++) {
        var pr = CardSheetCore.PRESETS[keys[k]];
        var label = state.lang === 'zh' ? pr.nameZh : pr.nameEn;
        optsHtml += '<option value="' + pr.id + '"' + (pr.id === curVal ? ' selected' : '') + '>' + escapeHtml(label) + '</option>';
      }
      presetSel.innerHTML = optsHtml;
    }

    // Lang switch button text
    if ($('langToggleBtn')) {
      $('langToggleBtn').textContent = state.lang === 'zh' ? '🌐 English' : '🌐 中文界面';
    }

    // Pro status header button
    var proBtn = $('headerProBtn');
    if (proBtn) {
      if (isProUnlocked()) {
        proBtn.textContent = t('unlockedBtn');
        proBtn.classList.add('unlocked');
      } else {
        proBtn.textContent = t('unlockBtn');
        proBtn.classList.remove('unlocked');
      }
    }

    // Render Affiliate Bar via CraftLeafSDK
    if (window.CraftLeafSDK && $('affiliateSupplyMount')) {
      CraftLeafSDK.renderAffiliateBar($('affiliateSupplyMount'), 'print-craft', state.lang);
    }

    // Update PnP Cross-sell pricing & URLs from CRAFTLEAF_MONETIZATION
    var cfg = (window.CraftLeafSDK && CraftLeafSDK.getConfig()) || {};
    var pnp = (cfg.products && cfg.products.pnpTrilogyBundle) || {};
    var creatorKit = (cfg.products && cfg.products.tabletopCreatorKit) || {};
    var proCfg = (cfg.products && cfg.products[PRODUCT_ID]) || {};
    var allCfg = (cfg.products && cfg.products.allAccessPass) || {};

    // #70 & #41/#42/#46: Show English 3-card preflight worked example & $12.99 Creator Kit CTA strictly in EN mode
    if ($('preflightWorkedSection')) {
      $('preflightWorkedSection').style.display = state.lang === 'zh' ? 'none' : '';
    }
    if ($('creatorKitPreflightLink')) {
      var kitUrl = state.lang === 'zh' ? '' : String(creatorKit.gumroadUrl || creatorKit.itchUrl || '').trim();
      if (kitUrl) {
        $('creatorKitPreflightLink').href = kitUrl;
        $('creatorKitPreflightLink').style.display = '';
      } else {
        $('creatorKitPreflightLink').style.display = 'none';
      }
    }

    if ($('pnpBundleLink')) {
      var pnpZhUrl = window.CraftLeafSDK ? CraftLeafSDK.zhBuyUrl(pnp) : '';
      var pnpHref = state.lang === 'zh'
        ? (pnpZhUrl || '../play/index.html')
        : (pnp.gumroadUrl || pnp.itchUrl || '../play/index.html');
      $('pnpBundleLink').href = pnpHref;
      if (state.lang === 'zh' && !pnpZhUrl) {
        $('pnpBundleLink').textContent = '▶ 在线试玩《星厨对决》';
      } else if (state.lang === 'zh') {
        $('pnpBundleLink').textContent = '📦 爱发电获取（' + (pnp.priceCny || '¥6.9') + ' 起）';
      } else {
        var pnpPrice = state.lang === 'zh' ? (pnp.priceCny || '¥6.9') : (pnp.priceUsd || '$4.99');
        $('pnpBundleLink').textContent = t('pnpBuyBtn') + ' (' + pnpPrice + ')';
      }
    }

    if ($('modalBuyProLink')) {
      var proZhUrl = String(proCfg.checkoutUrlZh || '').trim();
      // #9: without a CNY checkout the Chinese view sells the Gumroad USD key, labelled as such
      var proUsd = state.lang !== 'zh' || !proZhUrl;
      var checkoutPro = proUsd ? String(proCfg.checkoutUrlEn || '').trim() : proZhUrl;
      if (checkoutPro && checkoutPro.indexOf('#unlock-pro') === -1) {
        $('modalBuyProLink').href = checkoutPro;
        $('modalBuyProLink').style.display = '';
        var proPrice = proUsd ? (proCfg.priceUsd || '$9.00') + (state.lang === 'zh' ? '，美元付款 · Gumroad，支持银行卡/PayPal' : '') : (proCfg.priceCny || '¥29.9');
        $('modalBuyProLink').textContent = (state.lang === 'zh' ? '购买 CardSheet Pro 激活码 (' : 'Buy CardSheet Pro Key (') + proPrice + ')';
      } else {
        $('modalBuyProLink').style.display = 'none';
      }
    }

    if ($('modalBuyAllLink')) {
      var checkoutAll = state.lang === 'zh' ? String(allCfg.checkoutUrlZh || '').trim() : String(allCfg.checkoutUrlEn || '').trim();
      if (checkoutAll) {
        $('modalBuyAllLink').href = checkoutAll;
        $('modalBuyAllLink').style.display = '';
      } else {
        $('modalBuyAllLink').style.display = 'none';
      }
    }
  }

  function clearDom(el) {
    while (el && el.firstChild) el.removeChild(el.firstChild);
  }

  function renderDeltaStage() {
    var stage = $('sheetStageScroll');
    if (!stage) return;

    var delta = CardSheetCore.comparePlaytestDecks(state.deltaLastText, state.deltaNextText, {
      lastImageMap: Object.keys(state.deltaLastImages).length ? state.deltaLastImages : null,
      nextImageMap: Object.keys(state.deltaNextImages).length ? state.deltaNextImages : null,
      strictFiles: state.deltaStrictFiles
    });
    state._lastDelta = delta;

    var summaryBanner = $('deltaSummaryBanner');
    var errBox = $('deltaErrorBox');
    var pullBox = $('deltaPullListBox');
    clearDom(summaryBanner);
    clearDom(errBox);
    clearDom(pullBox);

    if (delta.status !== 'READY') {
      if (summaryBanner) {
        var bSpan = document.createElement('span');
        bSpan.textContent = state.lang === 'zh'
          ? ('⚠️ 发现 ' + delta.errors.length + ' 处卡牌 ID 缺失或冲突（拒绝猜测匹配）')
          : ('⚠️ ' + delta.errors.length + ' Ambiguous / Missing Card ID Error(s) — Comparison Paused');
        summaryBanner.appendChild(bSpan);
      }
      if (errBox) {
        errBox.style.display = 'block';
        delta.errors.forEach(function (er) {
          var p = document.createElement('div');
          p.style.marginBottom = '4px';
          p.textContent = '• ' + er.message;
          errBox.appendChild(p);
        });
      }
      if (pullBox) {
        var waitNote = document.createElement('div');
        waitNote.style.color = '#64748b';
        waitNote.textContent = state.lang === 'zh'
          ? '修复上方缺失或重复的卡牌 ID 后，将自动生成物理抽牌清单与双面补印排版。'
          : 'Fix the duplicate or missing IDs above to unlock the physical pull list & duplex replacement sheet.';
        pullBox.appendChild(waitNote);
      }
      clearDom(stage);
      var stageErr = document.createElement('div');
      stageErr.className = 'delta-print-banner';
      stageErr.style.borderColor = '#f87171';
      stageErr.textContent = state.lang === 'zh'
        ? '⚠️ 检测到重复或空白卡牌 ID：为防止抽错实体牌套中的卡牌，系统已暂停生成补印页，请在左侧修正唯一 ID。'
        : '⚠️ Ambiguous Card IDs Detected: CardSheet refuses to guess which physical cards match when IDs are blank or duplicated. Fix the manifest IDs on the left to generate your replacement sheet.';
      stage.appendChild(stageErr);
      state._lastPages = [];
      return;
    }

    if (errBox) errBox.style.display = 'none';
    if (summaryBanner) {
      var s1 = document.createElement('span');
      s1.textContent = state.lang === 'zh'
        ? ('🧤 需从牌套抽出: ' + delta.totalToPull + ' 张 · 保留不动: ' + delta.totalKeepInSleeves + ' 张')
        : ('🧤 Pull from sleeves: ' + delta.totalToPull + ' · Keep untouched: ' + delta.totalKeepInSleeves);
      var s2 = document.createElement('span');
      s2.textContent = state.lang === 'zh'
        ? ('🖨️ 仅需双面补印: ' + delta.totalToPrint + ' 张（省去重裁 ' + delta.copiesSavedVsFullReprint + ' 张！）')
        : ('🖨️ Print ONLY: ' + delta.totalToPrint + ' duplex pair(s) (saves cutting ' + delta.copiesSavedVsFullReprint + '!)');
      summaryBanner.appendChild(s1);
      summaryBanner.appendChild(s2);
    }

    if (pullBox) {
      var pHead = document.createElement('strong');
      pHead.textContent = state.lang === 'zh'
        ? ('第一步 · 从旧版牌套抽出的卡牌 (' + delta.totalToPull + ' 张)：')
        : ('Step 1 — Physical Cards to Pull from Sleeves (' + delta.totalToPull + '):');
      pullBox.appendChild(pHead);

      if (!delta.pullList.length) {
        var nonePull = document.createElement('div');
        nonePull.style.color = '#059669';
        nonePull.textContent = state.lang === 'zh' ? '✓ 无需抽出任何旧牌（仅新增或无变动）！' : '✓ Pull 0 cards — all existing sleeved cards stay valid!';
        pullBox.appendChild(nonePull);
      } else {
        delta.pullList.forEach(function (item) {
          var row = document.createElement('div');
          row.className = 'delta-pull-item';
          var top = document.createElement('strong');
          top.textContent = 'PULL ' + item.pullCount + '× [' + item.displayId + '] ' + item.name;
          var sub = document.createElement('div');
          sub.style.color = '#475569';
          sub.style.fontSize = '11px';
          sub.textContent = item.detail;
          row.appendChild(top);
          row.appendChild(sub);
          pullBox.appendChild(row);
        });
      }
    }

    // Render Step 2: Mirrored Duplex Replacement Sheet containing ONLY delta.printCards!
    var grid = CardSheetCore.computeSheetGrid({
      paperId: state.paperId,
      orientation: state.orientation,
      presetId: state.presetId,
      customWMm: state.customWMm,
      customHMm: state.customHMm,
      rotateCards: state.rotateCards,
      bleedMm: state.bleedMm,
      gapMm: state.gapMm,
      safeMarginMm: state.safeMarginMm
    });
    updateDynamicPrintPageRule(grid.paperId, grid.orientation);
    state._lastGrid = grid;

    if (!delta.printCards.length) {
      clearDom(stage);
      var zeroPrint = document.createElement('div');
      zeroPrint.className = 'delta-print-banner';
      zeroPrint.textContent = state.lang === 'zh'
        ? ('✅ 零补印需求：完成左侧抽牌 (' + delta.totalToPull + ' 张) 后，牌套内剩余卡牌已 100% 匹配新版（顺序调整不触发重印）！')
        : ('✅ Zero Cards to Print: Pull ' + delta.totalToPull + ' card(s) per Step 1 and print NONE — all remaining sleeved cards already match the Next revision!');
      stage.appendChild(zeroPrint);
      state._lastPages = [];
      return;
    }

    var savedBackStyle = state.backStyle;
    state.backStyle = 'def';
    var savedIncludeBacks = state.includeBacks;
    state.includeBacks = true;

    var pages = CardSheetCore.computePaginatedSheets(delta.printCards, grid, {
      includeBacks: true,
      flipEdge: state.flipEdge,
      pageOrder: state.pageOrder,
      offsetXMm: state.offsetXMm,
      offsetYMm: state.offsetYMm
    });
    state._lastPages = pages;

    var pxPerMmScreen = 3.779527559;
    var scaledWrapperH = Math.round(grid.paperHMm * pxPerMmScreen * state.zoom);
    var scaledWrapperW = Math.round(grid.paperWMm * pxPerMmScreen * state.zoom);
    var proUnlocked = isProUnlocked();

    var html = [];
    html.push(
      '<div class="delta-print-banner no-print">' +
        '<strong>' + (state.lang === 'zh' ? '第二步 · 双面镜像增量补印排版：' : 'Step 2 — Duplex Replacement & Addition Sheet:') + '</strong> ' +
        (state.lang === 'zh'
          ? ('共排入 <strong>' + delta.totalToPrint + ' 张</strong>变更/新增正反配对卡（已自动跳过 ' + delta.copiesSavedVsFullReprint + ' 张未变卡牌；背面即使单独改动也会整对重印）。')
          : ('Contains ONLY <strong>' + delta.totalToPrint + ' matched front/back replacement &amp; addition pair(s)</strong> (skipping ' + delta.copiesSavedVsFullReprint + ' unchanged sleeved copies; back-only changes automatically reprint matched pairs).')) +
      '</div>'
    );

    for (var pIdx = 0; pIdx < pages.length; pIdx++) {
      var page = pages[pIdx];
      var sideLabel = page.side === 'front'
        ? (state.lang === 'zh' ? '增量正面 (Delta Front)' : 'DELTA REPLACEMENTS · FRONT')
        : (state.lang === 'zh' ? '镜像背面 (Mirrored Delta Back)' : 'MIRRORED DELTA BACK');
      var lockBadge = !proUnlocked ? ' <span class="pro-pill-mini">PRO EXPORT</span>' : '';

      html.push('<div class="sheet-wrapper" style="min-height:' + (scaledWrapperH + 30) + 'px;min-width:' + scaledWrapperW + 'px;">');
      html.push(
        '<div class="sheet-caption">' +
          '<span>' + (state.lang === 'zh' ? ('补印页 ' + (pIdx + 1) + ' / ' + pages.length) : ('Delta Page ' + (pIdx + 1) + ' of ' + pages.length + ' (Sheet #' + page.sheetNumber + ')')) + '</span>' +
          '<span class="side-badge ' + page.side + '">' + sideLabel + '</span>' +
          lockBadge +
        '</div>'
      );
      html.push('<div class="print-sheet" data-page-index="' + pIdx + '" style="width:' + grid.paperWMm + 'mm;height:' + grid.paperHMm + 'mm;transform:scale(' + state.zoom + ');">');
      for (var s = 0; s < page.slots.length; s++) {
        var slot = page.slots[s];
        var rotCss = slot.rotateDeg ? ('transform:rotate(' + slot.rotateDeg + 'deg);') : '';
        html.push(
          '<div class="card-cell" style="left:' + slot.cellXMm + 'mm;top:' + slot.cellYMm + 'mm;width:' + grid.cellWMm + 'mm;height:' + grid.cellHMm + 'mm;' + rotCss + '">' +
            '<div class="card-trim-box" style="left:' + grid.bleedMm + 'mm;top:' + grid.bleedMm + 'mm;width:' + grid.cardWMm + 'mm;height:' + grid.cardHMm + 'mm;">' +
              buildCardInnerHtml(slot.card, page.side, grid) +
            '</div>' +
          '</div>'
        );
      }
      html.push(buildSheetGuidesSvg(page, grid));
      html.push('</div></div>');
    }

    stage.innerHTML = html.join('');
    state.backStyle = savedBackStyle;
    state.includeBacks = savedIncludeBacks;
  }

  function renderAll() {
    applyI18nToDom();
    state._lastPages = [];
    if (state.workspaceTab === '3d-studio') {
      render3dStudioStage();
    } else if (state.workspaceTab === 'delta') {
      renderDeltaStage();
    } else {
      renderCardSheetsStage();
    }
    updatePngButton();
  }

  /** Standees print or save as PDF only; more than one page downloads as one ZIP. */
  function updatePngButton() {
    var btn = $('exportPngBtn');
    if (!btn) return;
    btn.style.display = (state.workspaceTab === '3d-studio' && state.sub3dMode === 'standee') ? 'none' : '';
    var count = (state._lastPages || []).length;
    if (count > 1) btn.textContent = t('btnExportPng') + (state.lang === 'zh' ? '（' + count + ' 页，ZIP）' : ' (' + count + ' pages, ZIP)');
  }

  function requiresProForCurrentExport() {
    if (isProUnlocked()) return false;
    if (state.workspaceTab === '3d-studio' || state.workspaceTab === 'delta') return true;
    var pages = state._lastPages || [];
    if (state.includeBacks) return true;
    if (pages.length > 1) return true;
    return false;
  }

  var proModalOpener = null;

  function openProModal(showFreeSingleSheetFallback) {
    var modal = $('proModalBackdrop');
    if (!modal) return;
    if (!modal.classList.contains('open')) proModalOpener = document.activeElement;
    if ($('freeFallbackPrintBtn')) {
      $('freeFallbackPrintBtn').style.display = (showFreeSingleSheetFallback && state.workspaceTab === 'cards') ? 'inline-flex' : 'none';
    }
    function showUnlockedState() {
      $('licenseStatusMsg').textContent = isProUnlocked() ? t(window.CraftLeafSDK && CraftLeafSDK.hasUnsavedLicense() ? 'keySessionOnly' : 'keySuccess') : '';
      $('licenseStatusMsg').style.color = '#059669';
    }
    if (window.CraftLeafSDK) CraftLeafSDK.renderStorageNotice($('modalBuyProLink').parentNode, state.lang, showUnlockedState);
    showUnlockedState();
    modal.classList.add('open');
    setTimeout(function () {
      if ($('licenseKeyInput')) $('licenseKeyInput').focus();
    }, 50);
  }

  function closeProModal() {
    var modal = $('proModalBackdrop');
    if (!modal || !modal.classList.contains('open')) return;
    modal.classList.remove('open');
    if (proModalOpener && proModalOpener.focus) proModalOpener.focus();
    proModalOpener = null;
  }

  function triggerVectorPrint(forceSingleFrontOnly) {
    if (state.workspaceTab === 'delta' && state._lastDelta && state._lastDelta.status !== 'READY') {
      alert(state.lang === 'zh' ? '请先修复左侧卡牌清单中的重复或缺失 ID。' : 'Please fix ambiguous or missing card IDs in the manifest before printing.');
      return;
    }
    if (!forceSingleFrontOnly && requiresProForCurrentExport()) {
      openProModal(true);
      return;
    }
    if (forceSingleFrontOnly) {
      state.freeSinglePageOverride = true;
      renderCardSheetsStage();
    } else {
      state.freeSinglePageOverride = false;
    }
    setTimeout(function () {
      window.print();
      if (state.freeSinglePageOverride) {
        state.freeSinglePageOverride = false;
        renderCardSheetsStage();
      }
    }, 60);
  }

  function wrapCanvasText(ctx, text, x, y, maxWidth, lineHeight, maxLines) {
    var raw = String(text || '');
    if (!raw) return y;
    // Tokenize mixed CJK + Latin gracefully
    var tokens = raw.match(/[\u4e00-\u9fff\u3040-\u30ff]|[^\s\u4e00-\u9fff\u3040-\u30ff]+|\s+/g) || [raw];
    var lines = [];
    var line = '';
    for (var i = 0; i < tokens.length; i++) {
      var test = line + tokens[i];
      if (ctx.measureText(test).width > maxWidth && line.trim().length > 0) {
        lines.push(line.trim());
        line = tokens[i].trimStart ? tokens[i].trimStart() : tokens[i];
        if (maxLines && lines.length >= maxLines) break;
      } else {
        line = test;
      }
    }
    if (line.trim().length > 0 && (!maxLines || lines.length < maxLines)) {
      lines.push(line.trim());
    }
    var startY = y - ((lines.length - 1) * lineHeight) / 2.0;
    for (var l = 0; l < lines.length; l++) {
      ctx.fillText(lines[l], x, startY + l * lineHeight);
    }
    return startY + lines.length * lineHeight;
  }

  var pngExportRunning = false;

  /** page-03-back.png: sheets in the order they are shown, so a folder sorts the same way. */
  function sheetPngName(idx, pages) {
    var width = Math.max(2, String(pages.length).length);
    return 'page-' + String(idx + 1).padStart(width, '0') + '-' + pages[idx].side + '.png';
  }

  function crc32(bytes) {
    var crc = -1;
    for (var i = 0; i < bytes.length; i++) {
      crc ^= bytes[i];
      for (var b = 0; b < 8; b++) crc = (crc >>> 1) ^ (crc & 1 ? 0xEDB88320 : 0);
    }
    return (crc ^ -1) >>> 0;
  }

  /** A ZIP without compression (PNGs are already compressed). Names must be ASCII. */
  function zipStore(files, date) {
    var time = (date.getHours() << 11) | (date.getMinutes() << 5) | (date.getSeconds() >> 1);
    var day = ((date.getFullYear() - 1980) << 9) | ((date.getMonth() + 1) << 5) | date.getDate();
    var total = files.reduce(function (sum, f) { return sum + 76 + 2 * f.name.length + f.bytes.length; }, 22);
    var out = new Uint8Array(total);
    var view = new DataView(out.buffer);
    var pos = 0;
    function u16(v) { view.setUint16(pos, v, true); pos += 2; }
    function u32(v) { view.setUint32(pos, v, true); pos += 4; }
    function name(n) { for (var i = 0; i < n.length; i++) out[pos++] = n.charCodeAt(i); }
    function fields(f) {
      u16(20); u16(0); u16(0); u16(time); u16(day); u32(f.crc); u32(f.bytes.length); u32(f.bytes.length); u16(f.name.length); u16(0);
    }
    var entries = files.map(function (f) {
      var entry = { name: f.name, bytes: f.bytes, crc: crc32(f.bytes), offset: pos };
      u32(0x04034b50); fields(entry); name(f.name);
      out.set(f.bytes, pos); pos += f.bytes.length;
      return entry;
    });
    var dirStart = pos;
    entries.forEach(function (e) {
      u32(0x02014b50); u16(20); fields(e); u16(0); u16(0); u16(0); u32(0); u32(e.offset); name(e.name);
    });
    var dirSize = pos - dirStart;
    u32(0x06054b50); u16(0); u16(0); u16(entries.length); u16(entries.length); u32(dirSize); u32(dirStart); u16(0);
    return out;
  }

  /** Loads each art image once; an image that cannot load is left out and its card is drawn as text. */
  function loadSheetImages(pages) {
    var images = {};
    pages.forEach(function (page) {
      page.slots.forEach(function (slot) {
        var src = page.side === 'front' ? slot.card.frontImg : slot.card.backImg;
        if (src) images[src] = null;
      });
    });
    return Promise.all(Object.keys(images).map(function (src) {
      return new Promise(function (resolve) {
        var img = new Image();
        img.onload = function () { images[src] = img; resolve(); };
        img.onerror = function () { resolve(); };
        img.src = src;
      });
    })).then(function () { return images; });
  }

  function canvasPngBytes(canvas) {
    return new Promise(function (resolve, reject) {
      canvas.toBlob(function (blob) {
        // Frees this sheet (about 35 MB) before the next one is drawn.
        canvas.width = canvas.height = 0;
        if (!blob) reject(new Error('no PNG'));
        else blob.arrayBuffer().then(function (buf) { resolve(new Uint8Array(buf)); }, reject);
      }, 'image/png');
    });
  }

  function downloadBlob(blob, filename) {
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(function () { URL.revokeObjectURL(url); }, 10000);
  }

  function drawCrestBack(ctx, x, y, w, h, pxMm, lowInk) {
    var edge = (lowInk ? 0.6 : 1.6) * pxMm;
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(x, y, w, h);
    if (lowInk) {
      ctx.strokeStyle = '#334155';
      ctx.lineWidth = 0.2 * pxMm;
      ctx.strokeRect(x + edge / 2, y + edge / 2, w - edge, h - edge);
    } else {
      ctx.fillStyle = '#0f172a';
      ctx.fillRect(x + edge, y + edge, w - edge * 2, h - edge * 2);
    }
    var px = Math.max(24, Math.min(w, h) * 0.072) * (state.fontScale / 100.0);
    ctx.fillStyle = lowInk ? '#0f172a' : '#f8fafc';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = Math.round(px * 1.8) + 'px -apple-system, sans-serif';
    ctx.fillText('✦', x + w / 2, y + h / 2 - px * 1.1);
    ctx.font = '800 ' + Math.round(px * 0.92) + 'px -apple-system, BlinkMacSystemFont, sans-serif';
    wrapCanvasText(ctx, state.crestText || 'CRAFTLEAF', x + w / 2, y + h / 2 + px * 0.9, w * 0.8, px * 1.2, 3);
  }

  /** Draws one sheet (front or back) at 300 DPI. `images` maps an art URL to its loaded image. */
  function drawSheetCanvas(page, grid, images) {
    var pxMm = CardSheetCore.PX_PER_MM_300;
    var cw = Math.round(grid.paperWMm * pxMm);
    var ch = Math.round(grid.paperHMm * pxMm);
    var canvas = document.createElement('canvas');
    canvas.width = cw;
    canvas.height = ch;
    var ctx = canvas.getContext('2d');

    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, cw, ch);

    for (var i = 0; i < page.slots.length; i++) {
      var sl = page.slots[i];
      var card = sl.card;
      var tx = sl.trimXMm * pxMm;
      var ty = sl.trimYMm * pxMm;
      var tw = grid.cardWMm * pxMm;
      var th = grid.cardHMm * pxMm;

      ctx.save();
      if (sl.rotateDeg) {
        ctx.translate(tx + tw / 2, ty + th / 2);
        ctx.rotate((sl.rotateDeg * Math.PI) / 180);
        ctx.translate(-(tx + tw / 2), -(ty + th / 2));
      }

      var isBack = page.side === 'back';
      var backStyle = state.workspaceTab === 'delta' ? 'def' : state.backStyle;
      var imgEl = images[isBack ? card.backImg : card.frontImg];
      if (imgEl) {
        ctx.drawImage(imgEl, sl.cellXMm * pxMm, sl.cellYMm * pxMm, grid.cellWMm * pxMm, grid.cellHMm * pxMm);
      } else if (isBack && (backStyle === 'crest' || backStyle === 'low-ink' || (!card.back && state.inputMode === 'image'))) {
        drawCrestBack(ctx, tx, ty, tw, th, pxMm, backStyle === 'low-ink');
      } else {
        // Vector-crisp canvas flashcard / game card render
        ctx.fillStyle = state.theme === 'parchment' ? '#fffbeb' : '#ffffff';
        ctx.fillRect(tx, ty, tw, th);

        if (state.showInnerBorder) {
          ctx.strokeStyle = state.theme === 'parchment' ? '#78350f' : '#334155';
          ctx.lineWidth = Math.max(2, 0.4 * pxMm);
          ctx.strokeRect(tx + 1, ty + 1, tw - 2, th - 2);
        }

        var padX = tw * 0.08;
        var padY = th * 0.08;
        var basePx = Math.max(24, Math.min(tw, th) * 0.072) * (state.fontScale / 100.0);

        var tagStr = isBack ? card.front : card.tag;
        if (tagStr) {
          ctx.fillStyle = '#475569';
          ctx.font = '700 ' + Math.round(basePx * 0.62) + 'px -apple-system, BlinkMacSystemFont, sans-serif';
          ctx.textAlign = 'left';
          ctx.textBaseline = 'top';
          ctx.fillText(tagStr.slice(0, 26), tx + padX, ty + padY);
        }
        if (card.icon) {
          ctx.font = Math.round(basePx * 1.15) + 'px -apple-system, "Apple Color Emoji", sans-serif';
          ctx.textAlign = 'right';
          ctx.textBaseline = 'top';
          ctx.fillText(card.icon, tx + tw - padX, ty + padY * 0.85);
        }

        ctx.fillStyle = '#0f172a';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        var bodyStr = isBack ? (card.back || '—') : card.front;
        ctx.font = (isBack ? '600 ' : '800 ') + Math.round(basePx) + 'px -apple-system, BlinkMacSystemFont, sans-serif';
        wrapCanvasText(ctx, bodyStr, tx + tw / 2, ty + th * 0.50, tw - padX * 2.2, basePx * 1.32, isBack ? 9 : 5);

        ctx.fillStyle = '#94a3b8';
        ctx.font = '600 ' + Math.round(basePx * 0.52) + 'px -apple-system, sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'bottom';
        ctx.fillText('#' + (card.index + 1) + ' · ' + grid.cardWMm + '×' + grid.cardHMm + 'mm', tx + padX, ty + th - padY * 0.65);
      }
      ctx.restore();
    }

    // Same light-hold alignment target as the preview and the PDF
    var target = page.calibrationCrosshair;
    if (target && (state.includeBacks || state.workspaceTab === 'delta') && grid.originYMm >= 6.5) {
      var cxPx = target.xMm * pxMm;
      var cyPx = target.yMm * pxMm;
      ctx.strokeStyle = page.side === 'back' ? '#6d28d9' : '#0f172a';
      ctx.lineWidth = Math.max(2, 0.22 * pxMm);
      ctx.beginPath();
      ctx.arc(cxPx, cyPx, 1.8 * pxMm, 0, Math.PI * 2);
      ctx.moveTo(cxPx - 3.2 * pxMm, cyPx);
      ctx.lineTo(cxPx + 3.2 * pxMm, cyPx);
      ctx.moveTo(cxPx, cyPx - 2.6 * pxMm);
      ctx.lineTo(cxPx, cyPx + 2.6 * pxMm);
      ctx.stroke();
    }

    // Draw Guillotine Cut Marks at 300 DPI
    if (state.markStyle !== 'none') {
      ctx.strokeStyle = '#0f172a';
      ctx.lineWidth = Math.max(2, Math.round(0.25 * pxMm));
      var vCuts = page.verticalCutsMm || [];
      var hCuts = page.horizontalCutsMm || [];
      var topEnd = Math.max(3.0, Math.min(grid.originYMm - 1.2, 8.5)) * pxMm;
      var botStart = ch - topEnd;
      var leftEnd = Math.max(3.0, Math.min(grid.originXMm - 1.2, 8.5)) * pxMm;
      var rightStart = cw - leftEnd;

      for (var vx = 0; vx < vCuts.length; vx++) {
        var xp = Math.round(vCuts[vx] * pxMm);
        ctx.beginPath();
        ctx.moveTo(xp, Math.round(1.2 * pxMm));
        ctx.lineTo(xp, Math.round(topEnd));
        ctx.moveTo(xp, Math.round(botStart));
        ctx.lineTo(xp, Math.round(ch - 1.2 * pxMm));
        ctx.stroke();
      }
      for (var hy = 0; hy < hCuts.length; hy++) {
        var yp = Math.round(hCuts[hy] * pxMm);
        ctx.beginPath();
        ctx.moveTo(Math.round(1.2 * pxMm), yp);
        ctx.lineTo(Math.round(leftEnd), yp);
        ctx.moveTo(Math.round(rightStart), yp);
        ctx.lineTo(Math.round(cw - 1.2 * pxMm), yp);
        ctx.stroke();
      }
    }

    return canvas;
  }

  /**
   * Export Crisp 300 DPI PNG Sheet directly from 1:1 mm Canvas Math
   */
  function export300DpiPng() {
    if (requiresProForCurrentExport()) {
      openProModal(true);
      return;
    }

    if (state.workspaceTab === '3d-studio' && state.sub3dMode === 'tuckbox' && state._lastTuckSvg && state._lastTuckGeom) {
      var geom = state._lastTuckGeom;
      var svgBlob = new Blob([state._lastTuckSvg], { type: 'image/svg+xml;charset=utf-8' });
      var url = URL.createObjectURL(svgBlob);
      var img = new Image();
      img.onload = function () {
        var cw = Math.round(geom.sheetWMm * CardSheetCore.PX_PER_MM_300);
        var ch = Math.round(geom.sheetHMm * CardSheetCore.PX_PER_MM_300);
        var cv = document.createElement('canvas');
        cv.width = cw;
        cv.height = ch;
        var ctx = cv.getContext('2d');
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, cw, ch);
        ctx.drawImage(img, 0, 0, cw, ch);
        URL.revokeObjectURL(url);
        downloadCanvasPng(cv, 'cardsheet-tuckbox-' + geom.paperId + '-300dpi.png');
      };
      img.src = url;
      return;
    }

    if (state.workspaceTab === '3d-studio') return;

    var grid = state._lastGrid;
    var pages = state._lastPages || [];
    if (!grid || !pages.length || pngExportRunning) return;

    var baseName = 'cardsheet-' + grid.paperId + '-' + grid.presetId + '-300dpi';
    pngExportRunning = true;
    loadSheetImages(pages).then(function (images) {
      if (pages.length === 1) {
        downloadCanvasPng(drawSheetCanvas(pages[0], grid, images), baseName + '.png');
        return null;
      }
      var files = [];
      return pages.reduce(function (chain, page, idx) {
        return chain.then(function () {
          return canvasPngBytes(drawSheetCanvas(page, grid, images));
        }).then(function (bytes) {
          files.push({ name: sheetPngName(idx, pages), bytes: bytes });
        });
      }, Promise.resolve()).then(function () {
        downloadBlob(new Blob([zipStore(files, new Date())], { type: 'application/zip' }), baseName + '.zip');
      });
    }).catch(function () {
      alert(state.lang === 'zh' ? 'PNG 导出失败，没有下载任何文件。请改用“矢量打印 / 导出 PDF”。' : 'The PNG export failed and nothing was downloaded. Please use Print / Save Vector PDF instead.');
    }).then(function () { pngExportRunning = false; });
  }

  function downloadCanvasPng(canvas, filename) {
    canvas.toBlob(function (blob) {
      if (!blob) return;
      var url = URL.createObjectURL(blob);
      var a = document.createElement('a');
      a.href = url;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      setTimeout(function () { URL.revokeObjectURL(url); }, 1500);
      if (typeof window !== 'undefined' && window.CraftLeafSDK && window.CraftLeafSDK.showValueMomentPrompt && !isProUnlocked()) {
        window.CraftLeafSDK.showValueMomentPrompt({
          lang: state.lang,
          titleZh: '🃏 300 DPI 打印排版图已导出！',
          titleEn: '🃏 300 DPI Print Sheet Exported Locally!',
          bodyZh: '需要 CSV 批量导入整套单词卡与毫米级双面背面偏移校准？支持独立开发或解锁 CardSheet Pro！',
          bodyEn: 'Batch-import CSV decks with sub-mm duplex back-offset calibration via CardSheet Pro!',
          proUrl: 'https://stardustdemo.gumroad.com/l/cardsheet-pro?wanted=true',
          proLabelZh: '✨ 解锁批量双面 Pro ($9)',
          proLabelEn: '✨ Unlock Duplex Pro ($9)'
        });
      }
    }, 'image/png');
  }

  function downloadTuckboxSvg() {
    if (requiresProForCurrentExport()) {
      openProModal(false);
      return;
    }
    if (!state._lastTuckSvg) return;
    var blob = new Blob([state._lastTuckSvg], { type: 'image/svg+xml;charset=utf-8' });
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url;
    a.download = 'tuckbox-' + state.tuckCardW + 'x' + state.tuckCardH + 'mm-' + state.tuckCount + 'cards.svg';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(function () { URL.revokeObjectURL(url); }, 1500);
  }

  function handleImageFiles(fileList, targetArrayKey) {
    var files = Array.prototype.slice.call(fileList || []).filter(function (f) {
      return f.type.indexOf('image/') === 0;
    });
    if (!files.length) return;
    files.sort(function (a, b) { return a.name.localeCompare(b.name); });

    var loaded = 0;
    files.forEach(function (file) {
      var reader = new FileReader();
      reader.onload = function (ev) {
        var img = new Image();
        img.onload = function () {
          state[targetArrayKey].push({
            name: file.name.replace(/\.[^.]+$/, ''),
            dataUrl: ev.target.result,
            imgEl: img
          });
          loaded++;
          if (loaded === files.length) {
            state.inputMode = 'image';
            updateImageCounters();
            syncFormInputsFromState();
            renderAll();
          }
        };
        img.src = ev.target.result;
      };
      reader.readAsDataURL(file);
    });
  }

  function updateImageCounters() {
    if ($('imgStatusText')) {
      if (state.lang === 'zh') {
        $('imgStatusText').textContent = '已载入正面图 ' + state.uploadedFronts.length + ' 张 · 背面图 ' + state.uploadedBacks.length + ' 张';
      } else {
        $('imgStatusText').textContent = 'Loaded ' + state.uploadedFronts.length + ' front image(s) · ' + state.uploadedBacks.length + ' back image(s)';
      }
    }
  }

  function wireEvents() {
    // Language toggle
    $('langToggleBtn').addEventListener('click', function () {
      state.lang = state.lang === 'en' ? 'zh' : 'en';
      updateImageCounters();
      renderAll();
    });

    // #70: Interactive 1/8" (37.5px) printer drift toggle on the 3-card worked preflight example
    if ($('togglePreflightDriftBtn')) {
      var pfDriftOn = false;
      $('togglePreflightDriftBtn').addEventListener('click', function () {
        pfDriftOn = !pfDriftOn;
        var cutOffset = pfDriftOn ? '75' : '37.5';
        var rects = document.querySelectorAll('.pf-cut-rect');
        for (var r = 0; r < rects.length; r++) {
          rects[r].setAttribute('x', cutOffset);
          rects[r].setAttribute('y', cutOffset);
        }
        $('togglePreflightDriftBtn').textContent = pfDriftOn
          ? '⇄ Simulate 1/8" Blade Drift: +37.5 px ON'
          : '⇄ Simulate 1/8" Blade Drift: OFF';
      });
    }

    // #85: Interactive Grayscale & Corner-Mark toggles on the 4-suit fanned-hand worked example
    if ($('toggleSuitFanGrayBtn') && $('suitFanPreviewStage')) {
      var suitGrayOn = true;
      $('toggleSuitFanGrayBtn').addEventListener('click', function () {
        suitGrayOn = !suitGrayOn;
        $('suitFanPreviewStage').classList.toggle('is-gray', suitGrayOn);
        $('toggleSuitFanGrayBtn').textContent = suitGrayOn
          ? '◐ Grayscale Fan: ON'
          : '🌈 Grayscale Fan: OFF (Color)';
      });
    }
    if ($('toggleSuitFanMarksBtn') && $('suitFanPreviewStage')) {
      var suitMarksOn = true;
      $('toggleSuitFanMarksBtn').addEventListener('click', function () {
        suitMarksOn = !suitMarksOn;
        $('suitFanPreviewStage').classList.toggle('hide-marks', !suitMarksOn);
        $('toggleSuitFanMarksBtn').textContent = suitMarksOn
          ? '◈ Corner Marks: ON'
          : '◈ Corner Marks: OFF (Color-Only Art)';
      });
    }

    // #97: Interactive Protected-Join Board Tiler (US Letter vs ISO A4 vs Impossible Withheld Guard + 1-browser poll)
    function setBoardTilerDemoMode(mode) {
      var letterBtn = $('btModeLetterBtn');
      var a4Btn = $('btModeA4Btn');
      var withheldBtn = $('btModeWithheldBtn');
      var ordSeamX1 = $('btOrdSeamX1');
      var ordSeamX2 = $('btOrdSeamX2');
      var ordSeamY1 = $('btOrdSeamY1');
      var ordCaption = $('btOrdCaption');
      var protCard = $('btProtCard');
      var protBadge = $('btProtBadge');
      var protZone = $('btProtZoneMain');
      var protZoneLbl = $('btProtZoneLabel');
      var protSeams = $('btProtSeamsGroup');
      var protCaption = $('btProtCaption');
      if (!letterBtn || !protBadge || !protCaption) return;

      letterBtn.classList.toggle('btn-primary', mode === 'letter');
      a4Btn.classList.toggle('btn-primary', mode === 'a4');
      withheldBtn.classList.toggle('btn-primary', mode === 'withheld');

      if (mode === 'a4') {
        if (ordSeamX1) { ordSeamX1.setAttribute('x1', '149'); ordSeamX1.setAttribute('x2', '149'); }
        if (ordSeamX2) { ordSeamX2.setAttribute('x1', '289'); ordSeamX2.setAttribute('x2', '289'); }
        if (ordSeamY1) { ordSeamY1.setAttribute('y1', '109'); ordSeamY1.setAttribute('y2', '109'); }
        if (ordCaption) {
          ordCaption.textContent = 'Default ISO A4 Seams (187.3 mm & 374.6 mm X; 274.3 mm Y): Paper joins still slice across 25 VP · Meridian Gate, 40 VP · Citadel Spire, and Station IV · Cloud Dock.';
        }
        if (protCard) { protCard.classList.remove('pf-err'); protCard.classList.add('pf-ok'); }
        protBadge.className = 'pf-pill pf-pill-ok';
        protBadge.textContent = 'ISO A4 FEASIBLE · 6 TILES · 18.00"';
        if (protZone) { protZone.setAttribute('x', '139'); protZone.setAttribute('width', '44'); }
        if (protZoneLbl) { protZoneLbl.setAttribute('x', '161'); protZoneLbl.textContent = '25 VP'; }
        if (protSeams) protSeams.style.display = '';
        protCaption.textContent = 'Protected ISO A4 Layout (165.5 mm & 333.5 mm X; 210.0 mm Y): Exports 6 overlapping A4 pages + Assembly Key & 25.0 mm scale bar; board stays exact 18.00 in (457.2 mm) wide.';
      } else if (mode === 'withheld') {
        if (protCard) { protCard.classList.remove('pf-ok'); protCard.classList.add('pf-err'); }
        protBadge.className = 'pf-pill pf-pill-err';
        protBadge.textContent = 'WITHHELD — NAMED TRACK > SHEET';
        if (protZone) { protZone.setAttribute('x', '52'); protZone.setAttribute('width', '184'); }
        if (protZoneLbl) { protZoneLbl.setAttribute('x', '144'); protZoneLbl.textContent = '9.18" FULL-SPAN TRACK'; }
        if (protSeams) protSeams.style.display = 'none';
        protCaption.textContent = 'Edition Withheld (Never Shrunk): Names "Full-Span Imperial Score Track" (233.2 mm > 203.2 mm Letter & 197.3 mm A4 printable width) and blocks export rather than silently shrinking your 18.00" board.';
      } else {
        if (ordSeamX1) { ordSeamX1.setAttribute('x1', '154'); ordSeamX1.setAttribute('x2', '154'); }
        if (ordSeamX2) { ordSeamX2.setAttribute('x1', '297'); ordSeamX2.setAttribute('x2', '297'); }
        if (ordSeamY1) { ordSeamY1.setAttribute('y1', '101'); ordSeamY1.setAttribute('y2', '101'); }
        if (ordCaption) {
          ordCaption.textContent = 'Default US Letter Seams (193.2 mm & 386.4 mm X; 256.7 mm Y): Paper joins cut directly across 25 VP · Meridian Gate, 40 VP · Citadel Spire, and Station IV · Cloud Dock.';
        }
        if (protCard) { protCard.classList.remove('pf-err'); protCard.classList.add('pf-ok'); }
        protBadge.className = 'pf-pill pf-pill-ok';
        protBadge.textContent = '0 JOINS ON SPACES · 18.00"';
        if (protZone) { protZone.setAttribute('x', '139'); protZone.setAttribute('width', '44'); }
        if (protZoneLbl) { protZoneLbl.setAttribute('x', '161'); protZoneLbl.textContent = '25 VP'; }
        if (protSeams) protSeams.style.display = '';
        protCaption.textContent = 'Protected US Letter Layout (165.5 mm & 333.5 mm X; 218.5 mm Y): Exports 6 overlapping numbered pages + Assembly Key & 1.00" scale bar; board stays exact 18.00 in (457.2 mm) wide.';
      }
    }

    function submitBoardTilerVote97(choice) {
      var msgEl = $('val97Msg');
      if (!msgEl) return;
      try {
        if (typeof localStorage !== 'undefined' && localStorage && localStorage.getItem('craftleaf_val97_voted')) {
          msgEl.textContent = 'Recorded once per browser — thank you!';
          return;
        }
        if (typeof localStorage !== 'undefined' && localStorage) {
          localStorage.setItem('craftleaf_val97_voted', choice);
        }
      } catch (_e) {}
      if (window.CraftLeafSDK && typeof window.CraftLeafSDK.trackEvent === 'function') {
        window.CraftLeafSDK.trackEvent('idea97-' + choice, 'Idea 97 Protected Board Joins Vote: ' + choice);
      }
      msgEl.textContent = 'Thank you — anonymous response recorded once for this browser.';
    }

    if ($('btModeLetterBtn') && $('btModeA4Btn') && $('btModeWithheldBtn')) {
      try {
        if (state.lang !== 'zh' && typeof localStorage !== 'undefined' && localStorage && !localStorage.getItem('craftleaf_val97_viewed')) {
          localStorage.setItem('craftleaf_val97_viewed', '1');
          if (window.CraftLeafSDK && typeof window.CraftLeafSDK.trackEvent === 'function') {
            window.CraftLeafSDK.trackEvent('idea97-view', 'Idea 97 Protected Board Joins Comparison View');
          }
        }
      } catch (_e) {}
      $('btModeLetterBtn').addEventListener('click', function () { setBoardTilerDemoMode('letter'); });
      $('btModeA4Btn').addEventListener('click', function () { setBoardTilerDemoMode('a4'); });
      $('btModeWithheldBtn').addEventListener('click', function () { setBoardTilerDemoMode('withheld'); });
    }
    if ($('val97BuyBtn')) {
      $('val97BuyBtn').addEventListener('click', function () { submitBoardTilerVote97('buy'); });
    }
    if ($('val97OwnBtn')) {
      $('val97OwnBtn').addEventListener('click', function () { submitBoardTilerVote97('own'); });
    }
    if ($('val97FreeBtn')) {
      $('val97FreeBtn').addEventListener('click', function () { submitBoardTilerVote97('free'); });
    }

    // #100: Locked Back-Cover Booklet Imposer & Fold Proof interactive 14p/12p comparison
    function setBookletDemoMode100(mode) {
      var b14L = $('bkMode14LockedBtn');
      var b14N = $('bkMode14NaiveBtn');
      var b12 = $('bkMode12Btn');
      var outerCard = $('bkOuterCard');
      var outerBadge = $('bkOuterBadge');
      var leftPanel = $('bkLeftPanel');
      var leftNum = $('bkLeftNum');
      var leftRole = $('bkLeftRole');
      var outerCap = $('bkOuterCaption');
      var orderBadge = $('bkOrderBadge');
      var orderLine = $('bkOrderLine');
      var sheetsLine = $('bkSheetsLine');
      if (!outerBadge || !orderLine) return;
      [b14L, b14N, b12].forEach(function (b) { if (b) b.className = 'btn'; });
      if (mode === 'naive14') {
        if (b14N) b14N.className = 'btn btn-primary';
        if (outerCard) outerCard.className = 'pf-card pf-err';
        outerBadge.className = 'pf-pill pf-pill-err';
        outerBadge.textContent = 'OUTER BLANK | 1 · BACK COVER BUG';
        if (leftPanel) { leftPanel.setAttribute('fill', '#f1f5f9'); leftPanel.setAttribute('stroke', '#dc2626'); }
        if (leftNum) { leftNum.setAttribute('fill', '#b91c1c'); leftNum.textContent = 'BLANK'; }
        if (leftRole) { leftRole.setAttribute('fill', '#991b1b'); leftRole.textContent = 'Naive End Padding Bug!'; }
        if (outerCap) outerCap.textContent = 'Naive 14p Padding Bug: Blanks append at the end, turning Sheet 1 outer left into Blank | 1 and burying original Page 14 inside on Sheet 2 Front (14 | 3).';
        if (orderBadge) { orderBadge.className = 'pf-pill pf-pill-err'; orderBadge.textContent = 'BACK COVER BURIED ON SHEET 2'; }
        orderLine.textContent = 'Folded order: 1-14, Blank, Blank (Blank becomes outside back cover!)';
        if (sheetsLine) sheetsLine.textContent = 'Sheet 1: Blank|1 & 2|Blank · Sheet 2: 14|3 & 4|13 · Sheet 3: 12|5 & 6|11 · Sheet 4 (Center): 10|7 & 8|9';
      } else if (mode === 'p12') {
        if (b12) b12.className = 'btn btn-primary';
        if (outerCard) outerCard.className = 'pf-card pf-ok';
        outerBadge.className = 'pf-pill pf-pill-ok';
        outerBadge.textContent = 'OUTER 12 | 1 · 0 BLANKS NEEDED';
        if (leftPanel) { leftPanel.setAttribute('fill', '#0f172a'); leftPanel.setAttribute('stroke', '#10b981'); }
        if (leftNum) { leftNum.setAttribute('fill', '#fef08a'); leftNum.textContent = 'PAGE 12'; }
        if (leftRole) { leftRole.setAttribute('fill', '#cbd5e1'); leftRole.textContent = 'Back Cover (Exact Fit)'; }
        if (outerCap) outerCap.textContent = '3-Sheet A4 / US Letter Booklet (12p): Already divisible by 4, so 0 blank pages are inserted and Sheet 1 outer face is 12 | 1.';
        if (orderBadge) { orderBadge.className = 'pf-pill pf-pill-ok'; orderBadge.textContent = '0 BLANKS · 3 SHEETS'; }
        orderLine.textContent = 'Folded order: 1-12 (0 blank pages inserted)';
        if (sheetsLine) sheetsLine.textContent = 'Sheet 1: 12|1 & 2|11 · Sheet 2: 10|3 & 4|9 · Sheet 3 (Center): 8|5 & 6|7';
      } else {
        if (b14L) b14L.className = 'btn btn-primary';
        if (outerCard) outerCard.className = 'pf-card pf-ok';
        outerBadge.className = 'pf-pill pf-pill-ok';
        outerBadge.textContent = 'OUTER 14 | 1 · BACK COVER LOCKED';
        if (leftPanel) { leftPanel.setAttribute('fill', '#0f172a'); leftPanel.setAttribute('stroke', '#10b981'); }
        if (leftNum) { leftNum.setAttribute('fill', '#fef08a'); leftNum.textContent = 'PAGE 14'; }
        if (leftRole) { leftRole.setAttribute('fill', '#cbd5e1'); leftRole.textContent = 'Locked Back Cover'; }
        if (outerCap) outerCap.textContent = '4-Sheet A4 / US Letter Booklet (Locked): Outer Sheet 1 prints 14 | 1; inner Sheet 1 prints 2 | Blank. Back cover stays on the outside when folded.';
        if (orderBadge) { orderBadge.className = 'pf-pill pf-pill-ok'; orderBadge.textContent = '2 BLANKS BEFORE P.14'; }
        orderLine.textContent = 'Folded order: 1-13, Blank, Blank, 14';
        if (sheetsLine) sheetsLine.textContent = 'Sheet 1: 14|1 & 2|Blank · Sheet 2: Blank|3 & 4|13 · Sheet 3: 12|5 & 6|11 · Sheet 4 (Center): 10|7 & 8|9';
      }
    }

    function submitBookletVote100(choice) {
      var msgEl = $('val100Msg');
      if (!msgEl) return;
      try {
        if (typeof localStorage !== 'undefined' && localStorage && localStorage.getItem('craftleaf_val100_voted')) {
          msgEl.textContent = 'Recorded once per browser — thank you!';
          return;
        }
        if (typeof localStorage !== 'undefined' && localStorage) {
          localStorage.setItem('craftleaf_val100_voted', choice);
        }
      } catch (_e) {}
      if (window.CraftLeafSDK && typeof window.CraftLeafSDK.trackEvent === 'function') {
        window.CraftLeafSDK.trackEvent('idea100-' + choice, 'Idea 100 Booklet Back Cover Vote: ' + choice);
      }
      msgEl.textContent = 'Thank you — anonymous response recorded once for this browser.';
    }

    if ($('bkMode14LockedBtn') && $('bkMode14NaiveBtn') && $('bkMode12Btn')) {
      try {
        if (state.lang !== 'zh' && typeof localStorage !== 'undefined' && localStorage && !localStorage.getItem('craftleaf_val100_viewed')) {
          localStorage.setItem('craftleaf_val100_viewed', '1');
          if (window.CraftLeafSDK && typeof window.CraftLeafSDK.trackEvent === 'function') {
            window.CraftLeafSDK.trackEvent('idea100-view', 'Idea 100 Locked Back Cover Booklet Comparison View');
          }
        }
      } catch (_e) {}
      $('bkMode14LockedBtn').addEventListener('click', function () { setBookletDemoMode100('locked14'); });
      $('bkMode14NaiveBtn').addEventListener('click', function () { setBookletDemoMode100('naive14'); });
      $('bkMode12Btn').addEventListener('click', function () { setBookletDemoMode100('p12'); });
    }
    if ($('val100BuyBtn')) {
      $('val100BuyBtn').addEventListener('click', function () { submitBookletVote100('buy'); });
    }
    if ($('val100OwnBtn')) {
      $('val100OwnBtn').addEventListener('click', function () { submitBookletVote100('own'); });
    }
    if ($('val100FreeBtn')) {
      $('val100FreeBtn').addEventListener('click', function () { submitBookletVote100('free'); });
    }

    // Workspace Mode Tabs
    $('tabCardsBtn').addEventListener('click', function () {
      state.workspaceTab = 'cards';
      syncFormInputsFromState();
      renderAll();
    });
    if ($('tabDeltaBtn')) {
      $('tabDeltaBtn').addEventListener('click', function () {
        state.workspaceTab = 'delta';
        syncFormInputsFromState();
        renderAll();
      });
    }
    $('tab3dBtn').addEventListener('click', function () {
      state.workspaceTab = '3d-studio';
      syncFormInputsFromState();
      renderAll();
    });

    function loadDeltaPngMap(fileList, mapKey, noteId) {
      var files = Array.prototype.slice.call(fileList || []).filter(function (f) {
        return f && f.name && f.type.indexOf('image/') === 0;
      });
      if (!files.length) return;
      Promise.all(files.map(function (file) {
        return file.arrayBuffer().then(function (buf) {
          var fp = CardSheetCore.fingerprintBytesHex(new Uint8Array(buf));
          return new Promise(function (resolve) {
            var rd = new FileReader();
            rd.onload = function (ev) {
              var im = new Image();
              im.onload = function () {
                resolve({ key: file.name.toLowerCase(), name: file.name, fingerprint: fp, dataUrl: ev.target.result, imgEl: im });
              };
              im.onerror = function () {
                resolve({ key: file.name.toLowerCase(), name: file.name, fingerprint: fp, dataUrl: ev.target.result, imgEl: null });
              };
              im.src = ev.target.result;
            };
            rd.readAsDataURL(file);
          });
        });
      })).then(function (items) {
        var map = {};
        items.forEach(function (it) { map[it.key] = it; });
        state[mapKey] = map;
        state.deltaStrictFiles = true;
        if ($(noteId)) $(noteId).textContent = '✓ Hashed ' + items.length + ' local image file(s) in RAM';
        renderAll();
      });
    }

    if ($('deltaLoadSampleBtn')) {
      $('deltaLoadSampleBtn').addEventListener('click', function () {
        state.deltaLastText = CardSheetCore.SAMPLE_PLAYTEST_REVISIONS.lastPrintedCsv;
        state.deltaNextText = CardSheetCore.SAMPLE_PLAYTEST_REVISIONS.nextCsv;
        state.deltaLastImages = {};
        state.deltaNextImages = {};
        state.deltaStrictFiles = false;
        if ($('deltaLastPngNote')) $('deltaLastPngNote').textContent = '';
        if ($('deltaNextPngNote')) $('deltaNextPngNote').textContent = '';
        syncFormInputsFromState();
        renderAll();
      });
    }
    if ($('deltaTestAmbigBtn')) {
      $('deltaTestAmbigBtn').addEventListener('click', function () {
        state.deltaLastText = CardSheetCore.SAMPLE_PLAYTEST_REVISIONS.lastPrintedCsv;
        state.deltaNextText = CardSheetCore.SAMPLE_PLAYTEST_REVISIONS.ambiguousNextCsv;
        state.deltaStrictFiles = false;
        syncFormInputsFromState();
        renderAll();
      });
    }
    if ($('deltaLastTextarea')) {
      $('deltaLastTextarea').addEventListener('input', function (e) {
        state.deltaLastText = e.target.value;
        renderAll();
      });
    }
    if ($('deltaNextTextarea')) {
      $('deltaNextTextarea').addEventListener('input', function (e) {
        state.deltaNextText = e.target.value;
        renderAll();
      });
    }
    if ($('btnDeltaLastCsv') && $('deltaLastCsvInput')) {
      $('btnDeltaLastCsv').addEventListener('click', function () { $('deltaLastCsvInput').click(); });
      $('deltaLastCsvInput').addEventListener('change', function (e) {
        var f = e.target.files && e.target.files[0];
        if (!f) return;
        var rd = new FileReader();
        rd.onload = function (ev) { state.deltaLastText = String(ev.target.result || ''); syncFormInputsFromState(); renderAll(); };
        rd.readAsText(f);
        e.target.value = '';
      });
    }
    if ($('btnDeltaNextCsv') && $('deltaNextCsvInput')) {
      $('btnDeltaNextCsv').addEventListener('click', function () { $('deltaNextCsvInput').click(); });
      $('deltaNextCsvInput').addEventListener('change', function (e) {
        var f = e.target.files && e.target.files[0];
        if (!f) return;
        var rd = new FileReader();
        rd.onload = function (ev) { state.deltaNextText = String(ev.target.result || ''); syncFormInputsFromState(); renderAll(); };
        rd.readAsText(f);
        e.target.value = '';
      });
    }
    if ($('btnDeltaLastPng') && $('deltaLastPngInput')) {
      $('btnDeltaLastPng').addEventListener('click', function () { $('deltaLastPngInput').click(); });
      $('deltaLastPngInput').addEventListener('change', function (e) { loadDeltaPngMap(e.target.files, 'deltaLastImages', 'deltaLastPngNote'); e.target.value = ''; });
    }
    if ($('btnDeltaNextPng') && $('deltaNextPngInput')) {
      $('btnDeltaNextPng').addEventListener('click', function () { $('deltaNextPngInput').click(); });
      $('deltaNextPngInput').addEventListener('change', function (e) { loadDeltaPngMap(e.target.files, 'deltaNextImages', 'deltaNextPngNote'); e.target.value = ''; });
    }
    if ($('downloadPullListBtn')) {
      $('downloadPullListBtn').addEventListener('click', function () {
        if (!state._lastDelta || state._lastDelta.status !== 'READY') {
          alert(state.lang === 'zh' ? '请先修复重复或缺失的卡牌 ID。' : 'Please fix duplicate or missing card IDs first.');
          return;
        }
        var isSample = (state.deltaLastText === CardSheetCore.SAMPLE_PLAYTEST_REVISIONS.lastPrintedCsv && state.deltaNextText === CardSheetCore.SAMPLE_PLAYTEST_REVISIONS.nextCsv);
        if (!isSample && !isProUnlocked()) {
          openProModal(false);
          return;
        }
        var txt = CardSheetCore.exportPullListTxt(state._lastDelta);
        var blob = new Blob([txt], { type: 'text/plain;charset=utf-8' });
        var url = URL.createObjectURL(blob);
        var a = document.createElement('a');
        a.href = url;
        a.download = 'playtest-sleeve-pull-list.txt';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        setTimeout(function () { URL.revokeObjectURL(url); }, 800);
      });
    }
    $('subStandeeBtn').addEventListener('click', function () {
      state.sub3dMode = 'standee';
      syncFormInputsFromState();
      renderAll();
    });
    $('subTuckboxBtn').addEventListener('click', function () {
      state.sub3dMode = 'tuckbox';
      syncFormInputsFromState();
      renderAll();
    });

    // Paper & Orientation
    $('paperA4Btn').addEventListener('click', function () {
      state.paperId = 'a4';
      syncFormInputsFromState();
      renderAll();
    });
    $('paperLetterBtn').addEventListener('click', function () {
      state.paperId = 'letter';
      syncFormInputsFromState();
      renderAll();
    });
    $('orientPortraitBtn').addEventListener('click', function () {
      state.orientation = 'portrait';
      syncFormInputsFromState();
      renderAll();
    });
    $('orientLandscapeBtn').addEventListener('click', function () {
      state.orientation = 'landscape';
      syncFormInputsFromState();
      renderAll();
    });

    // Preset & Custom mm
    $('presetSelect').addEventListener('change', function (e) {
      applyPresetDefaults(e.target.value, false);
      renderAll();
    });
    $('customWInput').addEventListener('input', function (e) {
      state.customWMm = parseFloat(e.target.value) || 63.5;
      renderAll();
    });
    $('customHInput').addEventListener('input', function (e) {
      state.customHMm = parseFloat(e.target.value) || 88.9;
      renderAll();
    });
    $('rotateCardCheck').addEventListener('change', function (e) {
      state.rotateCards = e.target.checked;
      renderAll();
    });

    // Input mode switch
    $('inputModeTextBtn').addEventListener('click', function () {
      state.inputMode = 'text';
      syncFormInputsFromState();
      renderAll();
    });
    $('inputModeImgBtn').addEventListener('click', function () {
      state.inputMode = 'image';
      syncFormInputsFromState();
      renderAll();
    });

    // Sample deck chips
    var sampleChips = document.querySelectorAll('[data-sample]');
    for (var i = 0; i < sampleChips.length; i++) {
      sampleChips[i].addEventListener('click', function (ev) {
        var sid = ev.currentTarget.getAttribute('data-sample');
        if (sid === 'business') applyPresetDefaults('business-us', false);
        else if (sid === 'stickers') applyPresetDefaults('square-50', false);
        else if (sid === 'vocab' && state.presetId !== 'flashcard-a7' && state.presetId !== 'flashcard-3x5') {
          applyPresetDefaults('flashcard-a7', false);
        } else if ((sid === 'pnp' || sid === 'dnd' || sid === 'batch54') && (state.presetId === 'business-us' || state.presetId === 'square-50')) {
          applyPresetDefaults('poker', false);
        }
        loadSampleDeck(sid, true);
      });
    }

    $('deckTextarea').addEventListener('input', function (e) {
      state.rawDeckText = e.target.value;
      renderAll();
    });

    // CSV / TSV / JSON File Import
    $('importCsvBtn').addEventListener('click', function () {
      $('csvFileInput').click();
    });
    $('csvFileInput').addEventListener('change', function (e) {
      var file = e.target.files && e.target.files[0];
      if (!file) return;
      var reader = new FileReader();
      reader.onload = function (ev) {
        state.rawDeckText = String(ev.target.result || '');
        state.inputMode = 'text';
        syncFormInputsFromState();
        renderAll();
      };
      reader.readAsText(file);
      e.target.value = '';
    });

    $('resetDeckBtn').addEventListener('click', function () {
      loadSampleDeck('vocab', true);
    });

    // Theme & Typography
    $('themeSelect').addEventListener('change', function (e) {
      state.theme = e.target.value;
      renderAll();
    });
    $('backStyleSelect').addEventListener('change', function (e) {
      state.backStyle = e.target.value;
      renderAll();
    });
    $('crestInput').addEventListener('input', function (e) {
      state.crestText = e.target.value;
      renderAll();
    });
    $('fontScaleRange').addEventListener('input', function (e) {
      state.fontScale = parseInt(e.target.value, 10) || 100;
      $('fontScaleVal').textContent = state.fontScale + '%';
      renderAll();
    });

    // Drag & Drop Image Zones
    function bindDropzone(zoneId, inputId, targetKey) {
      var zone = $(zoneId);
      var inp = $(inputId);
      zone.addEventListener('click', function () { inp.click(); });
      inp.addEventListener('change', function (e) {
        handleImageFiles(e.target.files, targetKey);
        e.target.value = '';
      });
      zone.addEventListener('dragover', function (e) {
        e.preventDefault();
        zone.classList.add('dragover');
      });
      zone.addEventListener('dragleave', function () {
        zone.classList.remove('dragover');
      });
      zone.addEventListener('drop', function (e) {
        e.preventDefault();
        zone.classList.remove('dragover');
        if (e.dataTransfer && e.dataTransfer.files) {
          handleImageFiles(e.dataTransfer.files, targetKey);
        }
      });
    }
    bindDropzone('frontDropzone', 'frontImgInput', 'uploadedFronts');
    bindDropzone('backDropzone', 'backImgInput', 'uploadedBacks');

    $('clearImgsBtn').addEventListener('click', function () {
      state.uploadedFronts = [];
      state.uploadedBacks = [];
      updateImageCounters();
      renderAll();
    });

    // Crop Marks, Gap, Bleed, Margin
    $('markStyleSelect').addEventListener('change', function (e) {
      state.markStyle = e.target.value;
      renderAll();
    });
    function bindSyncedRange(rangeId, numId, stateKey) {
      $(rangeId).addEventListener('input', function (e) {
        var v = parseFloat(e.target.value) || 0;
        state[stateKey] = v;
        $(numId).value = v;
        renderAll();
      });
      $(numId).addEventListener('input', function (e) {
        var v = parseFloat(e.target.value);
        if (isNaN(v)) v = 0;
        state[stateKey] = v;
        $(rangeId).value = v;
        renderAll();
      });
    }
    bindSyncedRange('gapRange', 'gapInput', 'gapMm');
    bindSyncedRange('bleedRange', 'bleedInput', 'bleedMm');
    bindSyncedRange('marginRange', 'marginInput', 'safeMarginMm');
    bindSyncedRange('offsetXRange', 'offsetXInput', 'offsetXMm');
    bindSyncedRange('offsetYRange', 'offsetYInput', 'offsetYMm');

    $('innerBorderCheck').addEventListener('change', function (e) {
      state.showInnerBorder = e.target.checked;
      renderAll();
    });

    // Duplex Controls
    $('duplexCheck').addEventListener('change', function (e) {
      state.includeBacks = e.target.checked;
      renderAll();
    });
    $('flipEdgeSelect').addEventListener('change', function (e) {
      state.flipEdge = e.target.value;
      renderAll();
    });
    $('pageOrderSelect').addEventListener('change', function (e) {
      state.pageOrder = e.target.value;
      renderAll();
    });
    $('resetOffsetBtn').addEventListener('click', function () {
      state.offsetXMm = 0;
      state.offsetYMm = 0;
      syncFormInputsFromState();
      renderAll();
    });

    // 3D Standee & Tuckbox Controls
    $('standeeSizeSelect').addEventListener('change', function (e) {
      state.standeeSize = e.target.value;
      renderAll();
    });
    $('tuckWInput').addEventListener('input', function (e) {
      state.tuckCardW = parseFloat(e.target.value) || 63.5;
      renderAll();
    });
    $('tuckHInput').addEventListener('input', function (e) {
      state.tuckCardH = parseFloat(e.target.value) || 88.9;
      renderAll();
    });
    $('tuckCountInput').addEventListener('input', function (e) {
      state.tuckCount = parseInt(e.target.value, 10) || 54;
      renderAll();
    });
    $('tuckGsmSelect').addEventListener('change', function (e) {
      state.tuckThickness = parseFloat(e.target.value) || 0.31;
      renderAll();
    });
    $('tuckTitleInput').addEventListener('input', function (e) {
      state.tuckTitle = e.target.value;
      renderAll();
    });
    $('tuckSubInput').addEventListener('input', function (e) {
      state.tuckSubtitle = e.target.value;
      renderAll();
    });

    // Zoom & Export Actions
    $('zoomSelect').addEventListener('change', function (e) {
      state.zoom = parseFloat(e.target.value) || 0.72;
      renderAll();
    });
    $('printPdfBtn').addEventListener('click', function () {
      triggerVectorPrint(false);
    });
    $('exportPngBtn').addEventListener('click', function () {
      export300DpiPng();
    });
    $('exportSvgBtn').addEventListener('click', function () {
      downloadTuckboxSvg();
    });

    // Pro Modal Events
    $('headerProBtn').addEventListener('click', function () {
      openProModal(false);
    });
    $('closeProModalBtn').addEventListener('click', closeProModal);
    $('proModalBackdrop').addEventListener('click', function (e) {
      if (e.target === $('proModalBackdrop')) closeProModal();
    });
    document.addEventListener('keydown', function (e) {
      var modal = $('proModalBackdrop');
      if (e.key === 'Escape' && modal && modal.classList.contains('open')) closeProModal();
    });
    $('freeFallbackPrintBtn').addEventListener('click', function () {
      closeProModal();
      triggerVectorPrint(true);
    });
    $('activateKeyBtn').addEventListener('click', function () {
      var raw = $('licenseKeyInput').value;
      if (!window.CraftLeafSDK) {
        $('licenseStatusMsg').textContent = t('keyNoSdk');
        $('licenseStatusMsg').style.color = '#dc2626';
        return;
      }
      CraftLeafSDK.verifyLicense(PRODUCT_ID, raw, { keyPrefix: KEY_PREFIX }).then(function (res) {
        var msgEl = $('licenseStatusMsg');
        if (res && res.valid) {
          msgEl.textContent = t(res.persisted ? 'keySuccess' : 'keySessionOnly');
          msgEl.style.color = '#059669';
          renderAll();
          if (res.persisted) setTimeout(closeProModal, 1100);
        } else if (res && res.reason === 'network_error') {
          msgEl.textContent = state.lang === 'zh' ? '网络不可用，请联网后验证 Gumroad 密钥。' : 'Network offline — reconnect to verify Gumroad key.';
          msgEl.style.color = '#dc2626';
        } else {
          msgEl.textContent = t('keyInvalid');
          msgEl.style.color = '#dc2626';
        }
      });
    });
    if (typeof window !== 'undefined' && typeof window.addEventListener === 'function') {
      window.addEventListener('craftleaf:license-updated', function () {
        renderAll();
      });
    }
  }

  function initFromUrlParams() {
    try {
      var params = new URLSearchParams(window.location.search || '');
      var langParam = params.get('lang');
      if (langParam === 'zh' || langParam === 'en') {
        state.lang = langParam;
      } else if (navigator.language && navigator.language.toLowerCase().indexOf('zh') === 0) {
        state.lang = 'zh';
      }

      var paperParam = params.get('paper');
      if (paperParam === 'letter' || paperParam === 'a4') {
        state.paperId = paperParam;
      }

      var presetParam = params.get('preset');
      if (presetParam) {
        var deep = CardSheetCore.resolveDeepLinkPreset(presetParam);
        if (deep) {
          applyPresetDefaults(deep.presetId, false);
          if (deep.sampleDeck) loadSampleDeck(deep.sampleDeck, false);
          if (deep.enableDuplexPreview) state.includeBacks = true;
          if (deep.workspaceTab) state.workspaceTab = deep.workspaceTab;
          if (deep.sub3dMode) state.sub3dMode = deep.sub3dMode;
        }
      } else {
        // Default initial experience: Poker 3×3 playable Relic PnP deck so visitors see magic on first load!
        applyPresetDefaults('poker', false);
        loadSampleDeck('pnp', false);
      }

      if (window.location.hash === '#unlock-pro') {
        setTimeout(function () { openProModal(false); }, 250);
      }
    } catch (_e) {
      applyPresetDefaults('poker', false);
      loadSampleDeck('pnp', false);
    }
  }

  document.addEventListener('DOMContentLoaded', function () {
    initFromUrlParams();
    syncFormInputsFromState();
    wireEvents();
    updateImageCounters();
    renderAll();
  });
})();
