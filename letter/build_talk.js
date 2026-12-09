const pptxgen = require("/home/user/agequake-website/node_modules/pptxgenjs");

const pres = new pptxgen();
pres.defineLayout({ name: "A4P", width: 8.27, height: 11.69 });
pres.layout = "A4P";
pres.title = "語れる3つの話";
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

const LOGO_PATH = "/home/user/agequake-website/assets-design/agequakeロゴ④ゴールド.png";
const MARK_PATH = "/home/user/agequake-website/assets-design/AQロゴ④(字無).png";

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

// ── ストーリースライド共通関数 ───────────────────────────────────
// 各話は: 右段（本文3ブロック）+ 左側注釈帯（目的・使いどころ・NG）
function storySlide(label, title, purpose, timing, ng, blocks, pageNum) {
  const s = slide();
  header(s, label, title);

  // ── 左サイド注釈帯 ──────────────────────────────────────────
  const SW = 1.5; // サイド幅
  const SX = L;
  const SY = 1.68;

  // 「目的」
  box(s, SX, SY, SW, 0.3, NAVY);
  txt(s, "この話の目的", SX + 0.08, SY + 0.05, SW - 0.16, 0.24, { fontSize: 8.5, color: WHITE, bold: true });
  box(s, SX, SY + 0.3, SW, 1.0, SOFT);
  txt(s, purpose, SX + 0.1, SY + 0.35, SW - 0.2, 0.9, { fontSize: 9, color: NAVY, lineSpacingMultiple: 1.4 });

  // 「使いどころ」
  const timingY = SY + 1.42;
  box(s, SX, timingY, SW, 0.3, NAVY);
  txt(s, "使いどころ", SX + 0.08, timingY + 0.05, SW - 0.16, 0.24, { fontSize: 8.5, color: WHITE, bold: true });
  box(s, SX, timingY + 0.3, SW, 1.0, SOFT);
  txt(s, timing, SX + 0.1, timingY + 0.35, SW - 0.2, 0.9, { fontSize: 9, color: NAVY, lineSpacingMultiple: 1.4 });

  // 「NG事項」
  const ngY = timingY + 1.42;
  box(s, SX, ngY, SW, 0.3, NAVY);
  txt(s, "NG事項", SX + 0.08, ngY + 0.05, SW - 0.16, 0.24, { fontSize: 8.5, color: WHITE, bold: true });
  box(s, SX, ngY + 0.3, SW, 1.4, SOFT);
  txt(s, ng, SX + 0.1, ngY + 0.35, SW - 0.2, 1.3, { fontSize: 9, color: RED, lineSpacingMultiple: 1.4 });

  // ── 本文エリア ───────────────────────────────────────────────
  const BX = SX + SW + 0.18;
  const BW = W - SW - 0.18;

  // 3段ブロック: 問題提起 / 布石 / 着地
  const STAGE_COLORS   = [SOFT, "E8E0CF", WARM];
  const LABEL_COLORS   = [NAVY2, NAVY, NAVY];
  const LABEL_TEXTS    = ["問題提起", "布石", "着地（安心へ）"];
  const STAGE_HEIGHTS  = [2.42, 2.42, 2.42];

  let by = SY;
  for (let i = 0; i < 3; i++) {
    const bh = STAGE_HEIGHTS[i];

    // ラベル帯
    box(s, BX, by, BW, 0.32, LABEL_COLORS[i]);
    txt(s, LABEL_TEXTS[i], BX + 0.1, by + 0.06, BW - 0.2, 0.26, {
      fontSize: 9, color: i === 0 ? GOLD : GOLD, bold: true,
    });

    // 本文エリア
    box(s, BX, by + 0.32, BW, bh - 0.32, STAGE_COLORS[i]);

    // トーク本文
    txt(s, blocks[i], BX + 0.18, by + 0.42, BW - 0.3, bh - 0.52, {
      fontSize: 10.5, color: NAVY, lineSpacingMultiple: 1.65,
    });

    by += bh + 0.1;
  }

  footer(s, pageNum);
  return s;
}

// ══════════════════════════════════════════════════════════════════
// スライド 1：表紙
// ══════════════════════════════════════════════════════════════════
{
  const s = slide();

  // ロゴ（中央上）
  s.addImage({ path: LOGO_PATH, x: 2.84, y: 1.6, w: 2.6, h: 2.6 });

  // ◆ 飾り
  txt(s, "◆", L, 4.5, W, 0.3, { align: "center", color: GOLD, fontSize: 11 });

  // タイトル
  txt(s, "語れる3つの話", L, 4.82, W, 0.72, {
    align: "center", fontSize: 26, bold: true, color: NAVY, charSpacing: 3,
  });

  // サブ
  txt(s, "訪問トーク集　　初回訪問・提案書説明時", L, 5.65, W, 0.3, {
    align: "center", fontSize: 11, color: GOLD,
  });

  s.addShape("rect", { x: 2.3, y: 6.08, w: 3.67, h: 0, line: { color: GOLD, width: 0.8 } });

  // 3つの話の一覧
  const TALKS = [
    "話①　一日に診られる患者数には、天井がある",
    "話②　値上げが怖い理由と、それを超える順番",
    "話③　技術は、患者さんの目には見えない",
  ];
  let ty = 6.3;
  for (const t of TALKS) {
    s.addShape("rect", { x: 2.5, y: ty + 0.07, w: 0.07, h: 0.07, fill: { color: GOLD }, line: { type: "none" } });
    txt(s, t, 2.7, ty, 4.7, 0.32, { fontSize: 11, color: NAVY, lineSpacingMultiple: 1.3 });
    ty += 0.45;
  }

  s.addShape("rect", { x: 2.3, y: 7.72, w: 3.67, h: 0, line: { color: GOLD, width: 0.4 } });

  // 注釈
  txt(s, "本資料は訪問の場での会話を想定した参考トーク集です。\n先生の言葉で、自然に話せる形に変えてご使用ください。",
    L, 7.88, W, 0.6, { align: "center", fontSize: 9.5, color: NAVY, lineSpacingMultiple: 1.5 });

  txt(s, [
    { text: "Agequake", options: { fontFace: "Cambria", fontSize: 11, bold: true, charSpacing: 1, breakLine: true } },
    { text: "米原　克則　　TEL 080-4027-7206", options: { fontSize: 9 } },
  ], L, 10.25, W, 0.5, { align: "center", lineSpacingMultiple: 1.3 });

  txt(s, "社会の変化を、地域の可能性に変える。", L, 10.75, W, 0.22, {
    align: "center", fontSize: 8.5, color: GOLD, charSpacing: 1.5,
  });
}

// ══════════════════════════════════════════════════════════════════
// スライド 2：話① 一日の天井
// ══════════════════════════════════════════════════════════════════
storySlide(
  "話①",
  "「一日に診られる患者数には、天井がある」",
  // 目的
  "施術院の収益構造の限界を「構造的な問題」として共有し、共感をつくる。\n\n悪者は院長先生ではなく、業態の「仕組み」だと気づいてもらう。",
  // 使いどころ
  "初回訪問の前半。まず院長先生の現状を聞いた後、自然な流れで話す。\n\n提案書の「施術院の壁」スライドの前の場づくりとして。",
  // NG
  "・「だから今のやり方はダメです」と否定する言い方はしない\n・「儲かっていないのでは」という臭いを出さない\n・長くなりすぎず、2〜3分で終える",
  // blocks[問題提起 / 布石 / 着地]
  [
    // 問題提起
    "先生、少し乱暴な話をしてもいいですか。\n\n先生がどれだけ頑張っても、一日に診られる患者さんの数って、ある時点で増やせなくなりますよね。物理的に。朝9時から夜7時まで詰め込んでも、1日の枠は決まっている。",
    // 布石
    "だから、たとえ先生が週6働いても、週7にしても、一日の「天井」は変わらない。施術の腕がどれだけ上がっても、同じ時間、同じ患者数のまま。頑張れば頑張るほど、その上限に近づいていくだけで、超えることはできない。\n\nこれは先生の努力が足りないとか、やる気がないとか、そういう話ではなくて、この業態が元々持っている構造的な問題なんです。",
    // 着地
    "でも逆に言えば、今の仕組みの「外側」に手をつければ、同じ労働時間で全く違う結果が出せる可能性がある、ということでもあります。\n\n天井を高くするのではなく、一回一回の来院の価値を変える。それが私どものアプローチです。難しい話ではないんです。先生がすでにやっていること、持っている強みを、少し違う角度で見せ方を変えるだけです。",
  ],
  2
);

// ══════════════════════════════════════════════════════════════════
// スライド 3：話② 値上げが怖い理由と、それを超える順番
// ══════════════════════════════════════════════════════════════════
storySlide(
  "話②",
  "「値上げが怖い理由と、それを超える順番」",
  // 目的
  "「値上げへの恐怖」を正当なものとして認めた上で、怖くない順番があることを示す。\n\n着地は「安心」。先生に変化のイメージを持ってもらう。",
  // 使いどころ
  "初回訪問の中盤。「値上げしたくても怖い」という言葉が出た直後か、収益の話をしているとき。\n\n提案書の「値上げではなく価値の付加」の前の話として。",
  // NG
  "・「怖くないですよ」と先に否定しない\n・「値上げしなければダメです」と圧力をかけない\n・着地より前に整巡湯を出さない",
  // blocks
  [
    // 問題提起
    "先生、値上げって怖いですよね。上げたらリピーターが離れるんじゃないか、って。\n\nその感覚、すごく正しいと思うんです。実際、値上げして患者さんが離れた、という話はよく聞く。だから踏み切れない。その判断は間違っていないです。",
    // 布石
    "でも逆に聞かせてください。値上げしなかったら、5年後、今と同じ収益でやっていけますか。物価は上がっている、競合院は増えている、患者さんの目は肥えてきている。値上げしない、という選択にも、実はリスクがある。\n\n踏み切れない怖さと、踏み切らなかった怖さ。どちらも怖いなら、怖くない道を探した方がいい。",
    // 着地
    "そこで私どもが考えているのは、値上げを「怖くなくする」という順番です。価格を上げる前に、患者さんが「これだけの価値がある」と感じる体験を先に設計する。\n\nそうすれば、値上げではなく、価格が体験に「追いついてきた」という状態が自然に生まれます。先生の技術はそのまま。変えるのは、患者さんが体験する「流れ」だけです。変化はゆっくりでいい。まず一つから試してみませんか。",
  ],
  3
);

// ══════════════════════════════════════════════════════════════════
// スライド 4：話③ 技術は、患者さんの目には見えない
// ══════════════════════════════════════════════════════════════════
storySlide(
  "話③",
  "「技術は、患者さんの目には見えない」",
  // 目的
  "「技術を磨けば差別化できる」という思い込みを、やさしく崩す。\n\n体験・仕組みで伝える、という代替案に自然につなぐ。",
  // 使いどころ
  "「もっと技術を磨けば選ばれるはず」という言葉が出たとき。または、差別化の話をしているとき。\n\n提案書の「施術院の壁：技術の差が患者に伝わらない」スライドの補足として。",
  // NG
  "・「技術は意味がない」「腕前は関係ない」と受け取られる言い方をしない\n・先生の技術そのものを否定しない。あくまで「伝わり方」の話にとどめる",
  // blocks
  [
    // 問題提起
    "先生、少し正直な話をしていいですか。患者さんって、どの院が技術的に優れているか、実はわからないんです。\n\n施術中に何をされているか、どれほど精度が高いか、素人目では判断できない。施術後に「なんか楽になった気がする」で評価するしかない。",
    // 布石
    "だから、どの院のホームページにも「丁寧な施術」「根本から治す」「長年の実績」と書いてある。先生がどれだけ腕を磨いても、患者さんから見ると他院と「同じように見える」ことがある。\n\n技術の差は、院長先生には見える。でも患者さんには、見えにくい。それが現実です。",
    // 着地
    "じゃあ、どうやって先生の「違い」を伝えるか。技術ではなく、体験で伝えるんです。\n\n施術が終わった後、患者さんが何を持ち帰るか。今夜どんな過ごし方をするか。来週また来たいと思う理由が何か。技術は目に見えなくても、体験は目に見える。ここを一緒に設計するのが、私どものできることです。",
  ],
  4
);

// ── 出力 ──────────────────────────────────────────────────────────
pres.writeFile({ fileName: "/home/user/agequake-website/letter/語れる3つの話.pptx" })
  .then(f => console.log("wrote", f));
