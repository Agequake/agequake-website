const pptxgen = require("/home/user/agequake-website/node_modules/pptxgenjs");

const pres = new pptxgen();
pres.defineLayout({ name: "A4P", width: 8.27, height: 11.69 });
pres.layout = "A4P";
pres.title = "整巡湯のご紹介";
pres.author = "Agequake";

const NAVY  = "0D1F3C";
const NAVY2 = "1A2F4E";
const GOLD  = "C9A84C";
const BG    = "F7F3EA";
const SOFT  = "EDE8DC";
const WARM  = "F0E9D6";
const WHITE = "FFFFFF";
const RED   = "8B2500";
const FONT  = "游明朝";
const L = 0.95, W = 6.37;

const LOGO_PATH  = "/home/user/agequake-website/assets-design/agequakeロゴ④ゴールド.png";
const MARK_PATH  = "/home/user/agequake-website/assets-design/AQロゴ④(字無).png";
const PKG1_PATH  = "/home/user/agequake-website/assets-design/整巡湯/整巡湯サンプル写真①.png";
const PKG2_PATH  = "/home/user/agequake-website/assets-design/整巡湯/ChatGPT Image 2026年5月29日 20_54_15.png";
const SCENE_PATH = "/home/user/agequake-website/public/lp-shinkyu-seijunto-scene2.jpg";

// ── ヘルパー ─────────────────────────────────────────────────────
function slide() {
  const s = pres.addSlide();
  s.background = { color: BG };
  s.addShape("rect", { x: 0.35, y: 0.35, w: 7.57, h: 10.99, fill: { type: "none" }, line: { color: GOLD, width: 1.25 } });
  s.addShape("rect", { x: 0.45, y: 0.45, w: 7.37, h: 10.79, fill: { type: "none" }, line: { color: GOLD, width: 0.5 } });
  return s;
}

function header(s, label, title) {
  s.addShape("rect", { x: 0.47, y: 0.47, w: 7.33, h: 1.08, fill: { color: NAVY }, line: { type: "none" } });
  s.addText(label, {
    fontFace: FONT, fontSize: 8.5, color: GOLD, bold: true,
    isTextBox: true, margin: [0,0,0,8], valign: "top",
    x: 0.47, y: 0.52, w: 7.33, h: 0.25,
  });
  s.addText(title, {
    fontFace: FONT, fontSize: 15, color: WHITE, bold: true,
    isTextBox: true, margin: [0,0,0,8], valign: "top",
    x: 0.47, y: 0.72, w: 7.0, h: 0.38,
  });
  s.addImage({ path: MARK_PATH, x: 7.22, y: 0.52, w: 0.5, h: 0.5 });
}

function footer(s, pageNum) {
  s.addText("社会の変化を、地域の可能性に変える。", {
    fontFace: FONT, fontSize: 8.5, color: GOLD, charSpacing: 1.5,
    isTextBox: true, margin: 0, align: "center",
    x: L, y: 10.75, w: W, h: 0.22,
  });
  s.addText(`${pageNum}`, {
    fontFace: FONT, fontSize: 8, color: GOLD,
    isTextBox: true, margin: 0, align: "right",
    x: L, y: 10.75, w: W, h: 0.22,
  });
}

function txt(s, runs, x, y, w, h, opts = {}) {
  const defaults = { fontFace: FONT, fontSize: 10.5, color: NAVY, isTextBox: true, margin: 0, valign: "top", lineSpacingMultiple: 1.5 };
  s.addText(runs, { ...defaults, x, y, w, h, ...opts });
}

function box(s, x, y, w, h, fillColor = SOFT) {
  s.addShape("rect", { x, y, w, h, fill: { color: fillColor }, line: { type: "none" } });
}

function goldLine(s, y) {
  s.addShape("rect", { x: L, y, w: W, h: 0, line: { color: GOLD, width: 0.5 } });
}

function bullet(s, label, body, bx, by, bw) {
  s.addShape("rect", { x: bx, y: by, w: 0.06, h: 0.6, fill: { color: GOLD }, line: { type: "none" } });
  txt(s, label, bx + 0.18, by,       bw - 0.18, 0.26, { fontSize: 10.5, bold: true });
  txt(s, body,  bx + 0.18, by + 0.27, bw - 0.18, 0.5,  { fontSize: 10, lineSpacingMultiple: 1.4 });
}

// ══════════════════════════════════════════════════════════════════
// スライド 1：表紙
// ══════════════════════════════════════════════════════════════════
{
  const s = slide();

  // 商品写真（上部・中央）
  s.addImage({ path: PKG2_PATH, x: 1.5, y: 0.8, w: 5.27, h: 3.52 });

  // ゴールドの横線（写真と文字の間）
  s.addShape("rect", { x: 2.0, y: 4.45, w: 4.27, h: 0, line: { color: GOLD, width: 1.0 } });

  // ◆ 飾り
  txt(s, "◆", L, 4.52, W, 0.3, { align: "center", color: GOLD, fontSize: 10 });

  // タイトル
  txt(s, "整　巡　湯　の　ご　紹　介", L, 4.82, W, 0.72, {
    align: "center", fontSize: 24, bold: true, color: NAVY, charSpacing: 2,
  });

  // サブタイトル
  txt(s, "施術院の付加価値を設計する、温泉研究所監修の仕組み", L, 5.6, W, 0.35, {
    align: "center", fontSize: 10, color: GOLD,
  });

  s.addShape("rect", { x: 2.3, y: 6.08, w: 3.67, h: 0, line: { color: GOLD, width: 0.8 } });

  // 宛名
  txt(s, [
    { text: "【院名】", options: { fontSize: 14, breakLine: true } },
    { text: "院長　【お名前】先生", options: { fontSize: 12 } },
  ], L, 6.22, W, 0.7, { align: "center", lineSpacingMultiple: 1.5 });

  txt(s, "【　　年　　月　　日】", L, 7.0, W, 0.3, {
    align: "center", fontSize: 11,
  });

  s.addShape("rect", { x: 2.5, y: 7.42, w: 3.27, h: 0, line: { color: GOLD, width: 0.4 } });
  txt(s, [
    { text: "Agequake", options: { fontFace: "Cambria", fontSize: 13, bold: true, charSpacing: 2, breakLine: true } },
    { text: "米原　克則　　TEL 080-4027-7206", options: { fontSize: 10 } },
  ], L, 7.56, W, 0.6, { align: "center", lineSpacingMultiple: 1.4 });

  txt(s, "社会の変化を、地域の可能性に変える。", L, 10.75, W, 0.22, {
    align: "center", fontSize: 8.5, color: GOLD, charSpacing: 1.5,
  });
}

// ══════════════════════════════════════════════════════════════════
// スライド 2：③の提案との接続
// ══════════════════════════════════════════════════════════════════
{
  const s = slide();
  header(s, "STEP 01 ─ ご提案との接続", "3つの改善課題を、一つの仕組みで実現する");

  txt(s, "先日ご提案した3つの課題に対し、新しい設備も大きな資金も必要のない、すぐに始められる手段があります。",
    L, 1.75, W, 0.42, { fontSize: 10, lineSpacingMultiple: 1.5 });

  // 3つの提案を上段に再掲（コンパクト）
  const PROPS = [
    ["提案①", "客単価の向上",    "付加価値メニューを設計し、\n技術を変えずに単価を上げる"],
    ["提案②", "リピート率の向上", "通院が「習慣」になる仕組みで\n離脱を防ぐ"],
    ["提案③", "自費診療の比率向上", "保険中心の収益構造を\n自費比率の高い設計に変える"],
  ];
  const PW = 1.95;
  const PXS = [L, L + PW + 0.08, L + (PW + 0.08) * 2];

  for (let i = 0; i < 3; i++) {
    const px = PXS[i];
    box(s, px, 2.3, PW, 2.5, SOFT);
    s.addShape("rect", { x: px, y: 2.3, w: PW, h: 0.65, fill: { color: NAVY }, line: { type: "none" } });
    txt(s, PROPS[i][0], px + 0.1, 2.35, PW - 0.2, 0.22, { fontSize: 8, color: GOLD, bold: true });
    txt(s, PROPS[i][1], px + 0.1, 2.56, PW - 0.2, 0.34, { fontSize: 11, color: WHITE, bold: true, lineSpacingMultiple: 1.2 });
    txt(s, PROPS[i][2], px + 0.12, 3.07, PW - 0.24, 1.6, { fontSize: 9.5, color: NAVY, lineSpacingMultiple: 1.5 });
  }

  // ↓ 矢印
  txt(s, "↓", L, 4.95, W, 0.5, { align: "center", fontSize: 24, color: GOLD });

  // 整巡湯 → 3つを実現する、の接続ボックス
  box(s, L, 5.55, W, 1.65, WARM);
  s.addShape("rect", { x: L, y: 5.55, w: W, h: 0.46, fill: { color: NAVY }, line: { type: "none" } });
  txt(s, "整　巡　湯", L, 5.6, W, 0.36, {
    align: "center", fontSize: 17, bold: true, color: GOLD, charSpacing: 4,
  });
  txt(s, "施術後のセルフケアを「仕組み化」することで、3つの課題を同時に解決します。\n新しい設備は不要。先生の施術に付加価値を乗せるだけで始められます。",
    L + 0.2, 6.1, W - 0.4, 1.0, { fontSize: 10, color: NAVY, lineSpacingMultiple: 1.55 });

  goldLine(s, 7.35);

  // ポイント3つ（横並び）
  const POINTS = [
    ["初期費用", "なし"],
    ["技術的な変化", "不要"],
    ["患者への説明", "1〜2分"],
  ];
  for (let i = 0; i < 3; i++) {
    const px = PXS[i];
    txt(s, POINTS[i][0], px, 7.45, PW, 0.26, { align: "center", fontSize: 9, color: GOLD });
    txt(s, POINTS[i][1], px, 7.73, PW, 0.5, { align: "center", fontSize: 20, bold: true, color: NAVY });
  }

  footer(s, 2);
}

// ══════════════════════════════════════════════════════════════════
// スライド 3：整巡湯とは
// ══════════════════════════════════════════════════════════════════
{
  const s = slide();
  header(s, "STEP 02 ─ 商品紹介", "施術院だけに届く、温泉研究所が生んだ逸品");

  // 商品写真（右側）
  s.addImage({ path: PKG1_PATH, x: 4.9, y: 1.6, w: 2.65, h: 2.65 });

  // 商品名・キャッチ（左側）
  txt(s, "整　巡　湯", L, 1.75, 3.7, 0.55, {
    fontSize: 22, bold: true, color: NAVY, charSpacing: 3,
  });
  txt(s, "SEIJUNYU", L, 2.35, 3.7, 0.3, {
    fontFace: "Cambria", fontSize: 10, color: GOLD, charSpacing: 3,
  });

  // 説明文（左側）
  txt(s, [
    { text: "薬用入浴剤（医薬部外品）", options: { fontSize: 10, bold: true, breakLine: true } },
    { text: "\n温泉研究所監修・処方。施術院が患者に処方できる、温活セルフケアの入浴剤です。\n\n「入浴剤を院に置く」のではありません。先生の施術に付加価値を乗せ、患者が自宅でもケアを続けられる仕組みそのものです。", options: { fontSize: 10 } },
  ], L, 2.72, 3.7, 1.75, { lineSpacingMultiple: 1.55 });

  goldLine(s, 4.52);

  // スペック詳細（下段）
  const SPECS = [
    ["内容量",    "25g（1回分 / 分包タイプ）"],
    ["香り",      "ひのき"],
    ["区分",      "薬用入浴剤（医薬部外品）"],
    ["監修",      "温泉研究所"],
  ];
  const EFFECTS = ["疲労回復", "冷え症", "肩こり", "神経痛", "にきび", "肥満症"];

  let sy = 4.62;
  for (const [k, v] of SPECS) {
    box(s, L, sy, 1.5, 0.3, NAVY);
    txt(s, k, L + 0.08, sy + 0.04, 1.4, 0.26, { fontSize: 9.5, color: WHITE, bold: true });
    txt(s, v, L + 1.65, sy + 0.04, W - 1.65, 0.26, { fontSize: 10, color: NAVY });
    sy += 0.37;
  }

  // 効能（承認内）
  sy += 0.05;
  box(s, L, sy, 1.5, 0.3, NAVY);
  txt(s, "効　能", L + 0.08, sy + 0.04, 1.4, 0.26, { fontSize: 9.5, color: WHITE, bold: true });
  for (let i = 0; i < 6; i++) {
    const ex = L + 1.65 + (i % 3) * 1.6;
    const ey = sy + 0.04 + Math.floor(i / 3) * 0.32;
    box(s, ex, ey, 1.5, 0.27, SOFT);
    txt(s, EFFECTS[i], ex + 0.08, ey + 0.04, 1.35, 0.22, { fontSize: 10, color: NAVY });
  }

  txt(s, "※効能は医薬部外品として承認された範囲内の表示です", L, sy + 0.72, W, 0.22, {
    fontSize: 8, color: "888888",
  });

  footer(s, 3);
}

// ══════════════════════════════════════════════════════════════════
// スライド 4：施術院での活用イメージ
// ══════════════════════════════════════════════════════════════════
{
  const s = slide();
  header(s, "STEP 03 ─ 活用イメージ", "施術院での3つの使い方");

  txt(s, "整巡湯を「院の仕組み」に組み込む方法は、先生のスタイルに合わせて選べます。",
    L, 1.75, W, 0.3, { fontSize: 10, color: NAVY });

  // 3パターンのカード
  const USES = [
    {
      num: "01",
      title: "施術後の\n温活メニュー処方",
      catch: "「今夜のお風呂に」という一言で始まる",
      body: "施術後に「今夜はこちらをお風呂に入れてください」と整巡湯を渡す。施術の効果を自宅でも続けるセルフケアメニューとして設計します。\n\n患者は「続ける理由」を持ち帰り、先生との繋がりが日常に入ります。",
      effect: "→ 客単価向上・リピート率向上",
    },
    {
      num: "02",
      title: "温活コースの\n中核として",
      catch: "技術を変えずに「コース」を設計する",
      body: "「冷え・むくみ改善コース」「姿勢改善コース」などのコースメニューの中核に整巡湯を組み込む。\n\n施術＋指導＋整巡湯セットで、患者が目標を持って通えるコース設計が完成します。",
      effect: "→ メニュー差別化・自費率向上",
    },
    {
      num: "03",
      title: "院内販売\n（店販・お土産）",
      catch: "施術が終わってからも、院が稼ぐ仕組み",
      body: "施術に来られない期間も、患者が自宅でケアを続けられるよう院内販売する。\n\n「先生の院の商品」として持ち帰ることで、患者の日常に院の存在が定着します。",
      effect: "→ 店販強化・価格競争回避",
    },
  ];

  const CW = 1.95;
  const CXS = [L, L + CW + 0.08, L + (CW + 0.08) * 2];

  for (let i = 0; i < 3; i++) {
    const cx = CXS[i];
    box(s, cx, 2.2, CW, 7.9, SOFT);

    // 番号帯（紺）
    s.addShape("rect", { x: cx, y: 2.2, w: CW, h: 0.42, fill: { color: NAVY }, line: { type: "none" } });
    txt(s, `0${USES[i].num || (i + 1)}`, cx, 2.24, CW, 0.34, {
      align: "center", fontSize: 14, color: GOLD, bold: true,
    });

    // タイトル帯（NAVY2）
    s.addShape("rect", { x: cx, y: 2.62, w: CW, h: 0.95, fill: { color: NAVY2 }, line: { type: "none" } });
    txt(s, USES[i].title, cx + 0.1, 2.67, CW - 0.2, 0.85, {
      fontSize: 12, color: WHITE, bold: true, lineSpacingMultiple: 1.3, valign: "middle",
    });

    // サブキャッチ
    box(s, cx, 3.57, CW, 0.4, WARM);
    txt(s, USES[i].catch, cx + 0.1, 3.61, CW - 0.2, 0.34, { fontSize: 9, color: GOLD, bold: true });

    // 本文
    txt(s, USES[i].body, cx + 0.12, 4.07, CW - 0.24, 4.5, {
      fontSize: 9.5, color: NAVY, lineSpacingMultiple: 1.55,
    });

    // 効果ラベル（下部）
    txt(s, USES[i].effect, cx + 0.12, 9.6, CW - 0.24, 0.35, {
      fontSize: 9, color: GOLD, bold: true,
    });
  }

  footer(s, 4);
}

// ══════════════════════════════════════════════════════════════════
// スライド 5：導入前後のイメージ
// ══════════════════════════════════════════════════════════════════
{
  const s = slide();
  header(s, "STEP 04 ─ 導入効果", "整巡湯を加えることで、何が変わるか");

  txt(s, "整巡湯は施術の「外側」に付加価値を設計します。先生の技術はそのままに、患者体験を変えます。",
    L, 1.75, W, 0.35, { fontSize: 10, lineSpacingMultiple: 1.4 });

  goldLine(s, 2.22);

  // Before / After 見出し
  txt(s, "導入前（整巡湯なし）", L, 2.3, 2.9, 0.3, { fontSize: 10, bold: true, color: NAVY });
  txt(s, "導入後（整巡湯あり）", L + 3.47, 2.3, W - 3.47, 0.3, { fontSize: 10, bold: true, color: GOLD });

  const ROWS = [
    {
      label: "来院動機",
      before: "痛みが出たら来る\n（症状ドリブン）",
      after:  "通うほど体がよくなる体験\n（習慣・目標ドリブン）",
    },
    {
      label: "施術後の\n患者体験",
      before: "「よくなった」で終わる\n自宅でのケアなし",
      after:  "「今夜のお風呂」で続く\n自宅でも院との繋がりが続く",
    },
    {
      label: "単価構造",
      before: "施術1本\n値上げしたくてもできない",
      after:  "施術＋温活メニュー\n体験の価値で自然に単価向上",
    },
    {
      label: "院の\n差別化要素",
      before: "技術・立地・価格\n（他院との違いが見えにくい）",
      after:  "「先生の院でしかできない体験」\n価格競争から抜け出せる",
    },
  ];

  let ry = 2.7;
  for (const row of ROWS) {
    const rh = 1.38;
    // ラベル
    box(s, L, ry, 1.1, rh, NAVY);
    txt(s, row.label, L + 0.08, ry + 0.04, 0.95, rh - 0.1, {
      fontSize: 9.5, color: WHITE, bold: true, valign: "middle", lineSpacingMultiple: 1.3,
    });
    // Before
    box(s, L + 1.15, ry, 1.75, rh, SOFT);
    txt(s, row.before, L + 1.27, ry + 0.1, 1.55, rh - 0.15, {
      fontSize: 10, color: NAVY, lineSpacingMultiple: 1.5,
    });
    // 矢印
    txt(s, "→", L + 2.97, ry, 0.42, rh, {
      align: "center", fontSize: 18, color: GOLD, valign: "middle",
    });
    // After
    box(s, L + 3.45, ry, 2.92, rh, WARM);
    txt(s, row.after, L + 3.57, ry + 0.1, 2.72, rh - 0.15, {
      fontSize: 10, color: NAVY, lineSpacingMultiple: 1.5,
    });
    ry += rh + 0.1;
  }

  footer(s, 5);
}

// ══════════════════════════════════════════════════════════════════
// スライド 6：商品スペックと価格
// ══════════════════════════════════════════════════════════════════
{
  const s = slide();
  header(s, "STEP 05 ─ 商品仕様・価格", "整巡湯　商品仕様と卸価格");

  // 右側に商品写真
  s.addImage({ path: PKG2_PATH, x: 4.72, y: 1.6, w: 2.9, h: 1.94 });

  // 商品スペック表（左側）
  const SPECS = [
    ["商品名",   "整巡湯（SEIJUNYU）"],
    ["区分",     "薬用入浴剤（医薬部外品）"],
    ["内容量",   "25g（1回分 / 分包タイプ）"],
    ["香り",     "ひのき"],
    ["監修",     "温泉研究所"],
    ["仕入れロット", "【　】分包〜（要ご相談）"],
  ];

  let sy = 1.68;
  for (const [k, v] of SPECS) {
    box(s, L, sy, 1.5, 0.3, NAVY);
    txt(s, k, L + 0.08, sy + 0.04, 1.4, 0.26, { fontSize: 9.5, color: WHITE, bold: true });
    txt(s, v, L + 1.65, sy + 0.04, 3.0, 0.26, { fontSize: 10, color: NAVY });
    sy += 0.37;
  }

  goldLine(s, 4.1);

  // 価格セクション
  txt(s, "院へのご提案価格", L, 4.2, W, 0.3, { fontSize: 11, bold: true, color: NAVY });

  // 卸値カード
  box(s, L, 4.56, 2.9, 1.8, NAVY);
  txt(s, "卸　値", L + 0.15, 4.65, 2.6, 0.3, { fontSize: 11, color: GOLD, bold: true });
  txt(s, "200 円", L + 0.15, 4.98, 2.6, 0.65, {
    align: "center", fontSize: 30, bold: true, color: GOLD, fontFace: "Cambria",
  });
  txt(s, "／ 1 分包", L + 0.15, 5.65, 2.6, 0.3, {
    align: "center", fontSize: 12, color: WHITE,
  });

  // 小売参考価格カード
  box(s, L + 3.08, 4.56, 3.29, 1.8, SOFT);
  txt(s, "小売参考価格", L + 3.23, 4.65, 2.98, 0.3, { fontSize: 11, color: NAVY, bold: true });
  txt(s, "600 円", L + 3.23, 4.98, 2.98, 0.65, {
    align: "center", fontSize: 30, bold: true, color: NAVY, fontFace: "Cambria",
  });
  txt(s, "／ 1 分包", L + 3.23, 5.65, 2.98, 0.3, {
    align: "center", fontSize: 12, color: NAVY,
  });

  goldLine(s, 6.5);

  // 利益計算のイメージ（プレースホルダー）
  txt(s, "収益イメージ（参考）", L, 6.6, W, 0.28, { fontSize: 10.5, bold: true, color: NAVY });

  box(s, L, 6.95, W, 1.75, WARM);
  txt(s, [
    { text: "整巡湯を「処方する」場合（院が患者に600円で提供）：\n", options: { fontSize: 10 } },
    { text: "　1日【　】名に処方 × 粗利400円 ＝ 【　】円 / 日\n\n", options: { fontSize: 10, bold: true } },
    { text: "整巡湯を「店販」する場合（患者が購入）：\n", options: { fontSize: 10 } },
    { text: "　月【　】個販売 × 400円粗利 ＝ 【　】円 / 月", options: { fontSize: 10, bold: true } },
  ], L + 0.2, 7.05, W - 0.4, 1.55, { lineSpacingMultiple: 1.55 });

  txt(s, "※上記は仮定の数値です。実際の効果は院の状況により異なります。", L, 8.78, W, 0.22, {
    fontSize: 8, color: "888888",
  });

  footer(s, 6);
}

// ══════════════════════════════════════════════════════════════════
// スライド 7：次のステップ（無料サンプルから）
// ══════════════════════════════════════════════════════════════════
{
  const s = slide();
  header(s, "STEP 06 ─ 次のステップ", "まず、無料サンプルでお試しください");

  txt(s, "まずは先生ご自身でお試しいただくことから始めてください。ご負担は一切ありません。",
    L, 1.75, W, 0.3, { fontSize: 10, color: NAVY });

  goldLine(s, 2.18);

  // 4ステップフロー
  const STEPS = [
    { n: "01", title: "無料サンプルのお届け", body: "整巡湯を数分包、無料でお送りします。先生ご自身でお試しいただくためのサンプルです。" },
    { n: "02", title: "先生ご自身で体験",     body: "院長先生ご自身が実際に使ってみてください。患者に説明するための「実感」が、先生の言葉になります。" },
    { n: "03", title: "院内での試験導入",     body: "気に入っていただけたら、まずは数名の患者さまにお試しいただきます。反応を見ながら無理なく進めます。" },
    { n: "04", title: "本格導入へ",           body: "試験導入の結果を踏まえ、メニュー設計・価格設定・説明トークを一緒に整えます。Agequakeが伴走します。" },
  ];

  const SW = 1.35;
  const SXS = [L, L + SW + 0.12, L + (SW + 0.12) * 2, L + (SW + 0.12) * 3];

  for (let i = 0; i < 4; i++) {
    const sx = SXS[i];
    box(s, sx, 2.32, SW, 4.6, SOFT);

    // 番号丸（紺）
    s.addShape("rect", { x: sx + (SW - 0.6) / 2, y: 2.38, w: 0.6, h: 0.6, fill: { color: NAVY }, line: { type: "none" }, roundedCorners: true });
    txt(s, STEPS[i].n, sx + (SW - 0.6) / 2, 2.4, 0.6, 0.55, {
      align: "center", fontSize: 13, color: GOLD, bold: true, valign: "middle",
    });

    // タイトル
    s.addShape("rect", { x: sx, y: 3.08, w: SW, h: 0.76, fill: { color: NAVY2 }, line: { type: "none" } });
    txt(s, STEPS[i].title, sx + 0.08, 3.12, SW - 0.16, 0.68, {
      fontSize: 10, color: WHITE, bold: true, lineSpacingMultiple: 1.3, valign: "middle",
    });

    // 本文
    txt(s, STEPS[i].body, sx + 0.1, 3.95, SW - 0.2, 2.9, {
      fontSize: 9.5, color: NAVY, lineSpacingMultiple: 1.5,
    });

    // 連結矢印（最後以外）
    if (i < 3) {
      txt(s, "→", sx + SW, 4.3, 0.12, 0.4, { align: "center", fontSize: 12, color: GOLD, valign: "middle" });
    }
  }

  goldLine(s, 7.1);

  // 無料サンプル申し込み案内
  txt(s, "サンプルのご請求について", L, 7.2, W, 0.28, { fontSize: 10.5, bold: true, color: NAVY });
  box(s, L, 7.55, W, 1.5, WARM);
  txt(s, [
    { text: "ご希望の方は、下記いずれかの方法でご連絡ください。\n\n", options: { fontSize: 10 } },
    { text: "　メール：agequake@outlook.com\n", options: { fontSize: 10, bold: true } },
    { text: "　TEL　　：080-4027-7206（米原）\n\n", options: { fontSize: 10, bold: true } },
    { text: "「整巡湯サンプル希望」とお伝えいただくだけで結構です。", options: { fontSize: 10 } },
  ], L + 0.2, 7.65, W - 0.4, 1.3, { lineSpacingMultiple: 1.55 });

  // ロゴ＋送り主
  s.addImage({ path: MARK_PATH, x: 6.6, y: 9.25, w: 0.65, h: 0.65 });
  txt(s, [
    { text: "Agequake", options: { fontFace: "Cambria", fontSize: 11, bold: true, charSpacing: 1, breakLine: true } },
    { text: "米原　克則　　TEL 080-4027-7206", options: { fontSize: 9 } },
  ], L, 9.27, 5.6, 0.65, { align: "right", lineSpacingMultiple: 1.3 });

  footer(s, 7);
}

// ── 出力 ──────────────────────────────────────────────────────────
pres.writeFile({ fileName: "/home/user/agequake-website/letter/整巡湯のご紹介.pptx" })
  .then(f => console.log("wrote", f));
