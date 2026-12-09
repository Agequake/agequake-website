const pptxgen = require("/home/user/agequake-website/node_modules/pptxgenjs");

const pres = new pptxgen();
pres.defineLayout({ name: "A4P", width: 8.27, height: 11.69 });
pres.layout = "A4P";
pres.title = "初回訪問 狙いと概要（社内用）";
pres.author = "Agequake";

const NAVY  = "0D1F3C";
const GOLD  = "C9A84C";
const BG    = "F7F3EA";
const RED   = "8B2500"; // NG表示用
const FONT  = "游明朝";
const L = 0.95, R = 7.32, W = 6.37;

// ── ヘルパー ──────────────────────────────────────────
function rule(s, y) {
  s.addShape(pptxgen.shapes ? pptxgen.shapes.LINE : "line", {
    x: L, y, w: W, h: 0,
    line: { color: GOLD, width: 0.6 },
  });
}
function sectionLabel(s, text, y) {
  s.addText(text, {
    fontFace: FONT, fontSize: 9, color: GOLD, bold: true,
    isTextBox: true, margin: 0, valign: "top",
    x: L, y, w: W, h: 0.22,
  });
}
function body(s, runs, x, y, w, h, opts = {}) {
  s.addText(runs, {
    fontFace: FONT, fontSize: 10.5, color: NAVY,
    isTextBox: true, margin: 0, valign: "top",
    lineSpacingMultiple: 1.5,
    x, y, w, h,
    ...opts,
  });
}

// ── スライド ──────────────────────────────────────────
const s = pres.addSlide();
s.background = { color: BG };

// 二重額縁
s.addShape("rect", { x: 0.35, y: 0.35, w: 7.57, h: 10.99, fill: { type: "none" }, line: { color: GOLD, width: 1.25 } });
s.addShape("rect", { x: 0.45, y: 0.45, w: 7.37, h: 10.79, fill: { type: "none" }, line: { color: GOLD, width: 0.5  } });

// ── ヘッダー ──────────────────────────────────────────
// ロゴ（左上）
s.addImage({ path: "/home/user/agequake-website/assets-design/agequakeロゴ④ゴールド.png",
  x: L, y: 0.65, w: 0.9, h: 0.9 });

// タイトル（右上）
s.addText("社内用", {
  fontFace: FONT, fontSize: 8, color: GOLD, bold: false,
  isTextBox: true, margin: 0, align: "right",
  x: L, y: 0.72, w: W, h: 0.2,
});
s.addText("初回訪問", {
  fontFace: FONT, fontSize: 20, color: GOLD, bold: false,
  isTextBox: true, margin: 0, align: "right", charSpacing: 4,
  x: L, y: 0.92, w: W, h: 0.4,
});
s.addText("狙いと概要", {
  fontFace: FONT, fontSize: 13, color: NAVY,
  isTextBox: true, margin: 0, align: "right", charSpacing: 2,
  x: L, y: 1.32, w: W, h: 0.28,
});

// 区切り線
s.addShape("rect", { x: L, y: 1.68, w: W, h: 0, line: { color: GOLD, width: 1.0 } });

// ── 位置づけ ──────────────────────────────────────────
sectionLabel(s, "▍ この訪問の位置づけ", 1.80);
body(s, [
  { text: "①手紙（お知らせ）", options: { color: GOLD, bold: true } },
  { text: "　→　" },
  { text: "②初回訪問（今回）", options: { color: NAVY, bold: true } },
  { text: "　→　③提案書（次回）　→　④整巡湯の紹介" },
], L, 2.03, W, 0.28, { lineSpacingMultiple: 1.3 });

body(s, [
  { text: "目的：" , options: { bold: true } },
  { text: "院長と直接お会いし、Agequakeへの信頼の種を蒔く。院の現状・価値観をヒアリングし、次回（提案書持参）の訪問につなげる。" },
], L, 2.38, W, 0.44, { lineSpacingMultiple: 1.5 });

// ── 3つの狙い ──────────────────────────────────────────
s.addShape("rect", { x: L, y: 2.90, w: W, h: 0, line: { color: GOLD, width: 0.4 } });
sectionLabel(s, "▍ 3つの狙い", 2.98);

const AIMS = [
  ["① 第一印象をつくる", "「経営の視点を持つ会社から来た」という記憶を院長に残す。理論より姿勢・誠実さで印象をつくる。"],
  ["② 院の現状と価値観を聞く", "答えを出そうとしない。ひたすら聞く。院長が大切にしていることを把握する。"],
  ["③ 次回アポを自然に取る", "「改めて資料をご用意してお伺いします」と締め、次の約束を置いて帰る。"],
];
let ay = 3.21;
for (const [title, detail] of AIMS) {
  body(s, [
    { text: title, options: { bold: true, breakLine: true } },
    { text: detail, options: { fontSize: 10 } },
  ], L, ay, W, 0.62, { lineSpacingMultiple: 1.4 });
  ay += 0.66;
}

// ── 訪問の流れ ──────────────────────────────────────────
s.addShape("rect", { x: L, y: 5.22, w: W, h: 0, line: { color: GOLD, width: 0.4 } });
sectionLabel(s, "▍ 訪問の流れ（目安20〜30分）", 5.30);

const STEPS = [
  ["① 自己紹介・訪問の経緯",  "2〜3分", "手紙のフォロー。「先日お手紙を差し上げました」と入り、Agequakeが経営コンサルである旨を短く伝える。"],
  ["② Agequakeの紹介",        "3〜5分", "「金融を土台に、地域で事業を営む方の経営を支える」ことだけ伝える。整巡湯・温泉・入浴剤には一切触れない。"],
  ["③ ヒアリング",             "15〜20分","下の「聞くこと」に沿って、院長の言葉を引き出す。答えや提案は出さない。"],
  ["④ 締め・次回打診",         "2〜3分", "「本日はお時間をいただきありがとうございます。改めて資料をご用意してお伺いしてよろしいでしょうか」と締める。"],
];
let sy = 5.52;
for (const [step, time, detail] of STEPS) {
  s.addText([
    { text: step,  options: { bold: true } },
    { text: `　${time}`, options: { color: GOLD, fontSize: 9.5 } },
  ], {
    fontFace: FONT, fontSize: 10.5, color: NAVY,
    isTextBox: true, margin: 0, valign: "top",
    x: L, y: sy, w: W, h: 0.22,
  });
  body(s, [{ text: detail }], L + 0.2, sy + 0.22, W - 0.2, 0.42, { fontSize: 10, lineSpacingMultiple: 1.4 });
  sy += 0.68;
}

// ── ヒアリング核心 ──────────────────────────────────────
s.addShape("rect", { x: L, y: 8.26, w: W, h: 0, line: { color: GOLD, width: 0.4 } });
sectionLabel(s, "▍ ヒアリングの核心（聞くこと）", 8.34);

const QUESTIONS = [
  "患者数とリピートの実感　─　増えているか、横ばいか、減っているか",
  "価格・値上げについての院長の考え方",
  "院として大切にしていること（患者への姿勢・治療の哲学）",
  "自費診療の現状と関心度",
];
let qy = 8.57;
for (const q of QUESTIONS) {
  body(s, [{ text: `・ ${q}` }], L + 0.1, qy, W - 0.1, 0.26, { fontSize: 10, lineSpacingMultiple: 1.3 });
  qy += 0.27;
}

// ── NG事項 ──────────────────────────────────────────────
s.addShape("rect", { x: L, y: 9.70, w: W, h: 0, line: { color: GOLD, width: 0.4 } });
sectionLabel(s, "▍ やってはいけないこと", 9.78);

const NGS = [
  "整巡湯・入浴剤・温泉に触れない（②で初めて紹介する）",
  "していない分析（財務・売上分析等）をしたように語らない",
  "その場で「提案」や「解決策」を出そうとしない",
];
let ny = 10.00;
for (const ng of NGS) {
  s.addText([{ text: `✕ ${ng}` }], {
    fontFace: FONT, fontSize: 10, color: RED,
    isTextBox: true, margin: 0, valign: "top",
    x: L + 0.1, y: ny, w: W - 0.1, h: 0.24,
    lineSpacingMultiple: 1.3,
  });
  ny += 0.25;
}

// ── フッター ──────────────────────────────────────────
s.addText("社会の変化を、地域の可能性に変える。", {
  fontFace: FONT, fontSize: 9, color: GOLD, charSpacing: 2,
  isTextBox: true, margin: 0, align: "center",
  x: L, y: 10.78, w: W, h: 0.22,
});

pres.writeFile({ fileName: "/home/user/agequake-website/letter/初回訪問_狙いと概要.pptx" })
  .then(f => console.log("wrote", f));
