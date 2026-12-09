const pptxgen = require("/home/user/agequake-website/node_modules/pptxgenjs");

const pres = new pptxgen();
pres.defineLayout({ name: "A4P", width: 8.27, height: 11.69 });
pres.layout = "A4P";
pres.title = "経営改善のご提案";
pres.author = "Agequake";

const NAVY  = "0D1F3C";
const NAVY2 = "1A2F4E"; // やや薄め（カード背景）
const GOLD  = "C9A84C";
const BG    = "F7F3EA";
const SOFT  = "EDE8DC"; // ボックス背景
const WHITE = "FFFFFF";
const FONT  = "游明朝";
const L = 0.95, W = 6.37;
const LOGO_PATH = "/home/user/agequake-website/assets-design/agequakeロゴ④ゴールド.png";
const MARK_PATH = "/home/user/agequake-website/assets-design/AQロゴ④(字無).png";

// ── ヘルパー ─────────────────────────────────────────────────
function slide(title) {
  const s = pres.addSlide();
  s.background = { color: BG };
  // 二重額縁
  s.addShape("rect", { x: 0.35, y: 0.35, w: 7.57, h: 10.99, fill: { type: "none" }, line: { color: GOLD, width: 1.25 } });
  s.addShape("rect", { x: 0.45, y: 0.45, w: 7.37, h: 10.79, fill: { type: "none" }, line: { color: GOLD, width: 0.5 } });
  return s;
}

function header(s, label, title) {
  // 紺のヘッダーバー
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
  // ページ右上のAQマーク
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
  s.addShape("rect", { x, y, w, h, fill: { color: fillColor }, line: { type: "none" }, shadow: { type: "none" } });
}

function goldLine(s, y) {
  s.addShape("rect", { x: L, y, w: W, h: 0, line: { color: GOLD, width: 0.5 } });
}

// ═══════════════════════════════════════════════════════════════
// スライド 1：表紙
// ═══════════════════════════════════════════════════════════════
{
  const s = slide();

  // ロゴ（中央上）
  s.addImage({ path: LOGO_PATH, x: 2.84, y: 1.6, w: 2.6, h: 2.6 });

  // ◆ 飾り
  txt(s, "◆", L, 4.5, W, 0.3, { align: "center", color: GOLD, fontSize: 11 });

  // タイトル
  txt(s, "経営改善のご提案", L, 4.8, W, 0.75, {
    align: "center", fontSize: 26, bold: true, color: NAVY, charSpacing: 4,
  });

  // 金の横線
  s.addShape("rect", { x: 2.3, y: 5.65, w: 3.67, h: 0, line: { color: GOLD, width: 1.0 } });

  // 宛名
  txt(s, [
    { text: "【院名】", options: { fontSize: 15, breakLine: true } },
    { text: "院長　【お名前】先生", options: { fontSize: 13 } },
  ], L, 5.8, W, 0.75, { align: "center", lineSpacingMultiple: 1.5 });

  // 日付・差出人
  txt(s, "【　　年　　月　　日】", L, 6.65, W, 0.3, {
    align: "center", fontSize: 11, color: NAVY,
  });

  // 差出人ブロック
  s.addShape("rect", { x: 2.5, y: 7.15, w: 3.27, h: 0, line: { color: GOLD, width: 0.4 } });
  txt(s, [
    { text: "Agequake", options: { fontFace: "Cambria", fontSize: 14, bold: true, charSpacing: 2, breakLine: true } },
    { text: "米原　克則　　TEL 080-4027-7206", options: { fontSize: 10 } },
  ], L, 7.3, W, 0.65, { align: "center", lineSpacingMultiple: 1.4 });

  // 理念
  txt(s, "社会の変化を、地域の可能性に変える。", L, 10.75, W, 0.22, {
    align: "center", fontSize: 8.5, color: GOLD, charSpacing: 1.5,
  });
}

// ═══════════════════════════════════════════════════════════════
// スライド 2：先日伺ったこと
// ═══════════════════════════════════════════════════════════════
{
  const s = slide();
  header(s, "STEP 01 ─ ヒアリング確認", "先日のお話で伺ったこと");

  txt(s, "先日のご訪問でお聞きした内容を、以下のように整理しました。認識に誤りがあればご指摘ください。",
    L, 1.72, W, 0.35, { fontSize: 10, lineSpacingMultiple: 1.4 });

  // 2×2グリッドのヒアリング確認ボックス
  const ITEMS = [
    ["院の強み・こだわり", "【先生がとくに大切にしていること。HPや会話から引いた一文。】"],
    ["患者層・来院状況",   "【患者層（年齢帯・主訴）、来院ペース、リピートの実感など。】"],
    ["感じている課題・悩み", "【先生が口にされた現状の悩み、将来への不安など。】"],
    ["大切にしていること（理念・姿勢）", "【患者への向き合い方、院の哲学など。】"],
  ];
  const BW = 2.95, BH = 2.8;
  const positions = [
    [L, 2.18], [L + BW + 0.1, 2.18],
    [L, 5.08], [L + BW + 0.1, 5.08],
  ];
  for (let i = 0; i < 4; i++) {
    const [bx, by] = positions[i];
    box(s, bx, by, BW, BH);
    // ラベル（紺背景）
    s.addShape("rect", { x: bx, y: by, w: BW, h: 0.38, fill: { color: NAVY }, line: { type: "none" } });
    txt(s, ITEMS[i][0], bx + 0.1, by + 0.06, BW - 0.2, 0.3, {
      fontSize: 10, color: WHITE, bold: true,
    });
    txt(s, ITEMS[i][1], bx + 0.15, by + 0.5, BW - 0.3, BH - 0.6, {
      fontSize: 10, color: NAVY, lineSpacingMultiple: 1.55,
    });
  }

  goldLine(s, 8.0);
  txt(s, "　（提案内容は、上記の認識を踏まえてご説明します。認識に誤りがあればお気軽にお申しつけください）",
    L, 8.08, W, 0.35, { fontSize: 9, color: GOLD });

  footer(s, 2);
}

// ═══════════════════════════════════════════════════════════════
// スライド 3：施術院の構造的な壁
// ═══════════════════════════════════════════════════════════════
{
  const s = slide();
  header(s, "STEP 02 ─ 課題の整理", "施術院が直面する「構造的な壁」");

  // リードコピー
  txt(s, "技術を磨いても、収入を増やす道が見えにくい。",
    L, 1.75, W, 0.4, { fontSize: 13, bold: true, color: NAVY, align: "center" });
  txt(s, "多くの施術院が、共通の「構造的な壁」に直面しています。",
    L, 2.18, W, 0.3, { fontSize: 10, color: NAVY, align: "center" });

  // 3つの壁
  const WALLS = [
    ["一日の施術枠は\n決まっている",
     "どれほど腕を磨いても、一日に診られる患者数には物理的な上限があります。頑張りが直接、収入に結びつきにくい構造です。"],
    ["値上げに\n踏み切れない",
     "技術が上がっても、価格を上げればリピーターを失うリスクがある。その怖さが、値上げを難しくしています。"],
    ["技術の差が\n患者に伝わらない",
     "どの施術院も「丁寧な施術」「根本から治す」と謳う。技術の違いは、患者の目には見えにくいのが現実です。"],
  ];
  const CW = 1.95;
  const CXS = [L, L + CW + 0.08, L + (CW + 0.08) * 2];

  for (let i = 0; i < 3; i++) {
    const cx = CXS[i];
    // カード全体
    box(s, cx, 2.65, CW, 7.1);
    // 番号エリア（紺）
    s.addShape("rect", { x: cx, y: 2.65, w: CW, h: 0.5, fill: { color: NAVY }, line: { type: "none" } });
    txt(s, `0${i + 1}`, cx, 2.69, CW, 0.4, {
      fontSize: 16, color: GOLD, bold: true, align: "center",
    });
    // 壁タイトル（紺背景）
    s.addShape("rect", { x: cx, y: 3.15, w: CW, h: 1.1, fill: { color: NAVY2 }, line: { type: "none" } });
    txt(s, WALLS[i][0], cx + 0.1, 3.2, CW - 0.2, 1.0, {
      fontSize: 12, color: WHITE, bold: true, align: "center", valign: "middle", lineSpacingMultiple: 1.4,
    });
    // 説明
    txt(s, WALLS[i][1], cx + 0.15, 4.4, CW - 0.3, 5.1, {
      fontSize: 10, color: NAVY, lineSpacingMultiple: 1.6,
    });
  }

  footer(s, 3);
}

// ═══════════════════════════════════════════════════════════════
// スライド 4：3つの提案（概要）
// ═══════════════════════════════════════════════════════════════
{
  const s = slide();
  header(s, "STEP 03 ─ ご提案の概要", "Agequakeからの3つのご提案");

  txt(s, "「壁」に正面からぶつかるのではなく、院の価値を再設計する。それが私どものアプローチです。",
    L, 1.75, W, 0.4, { fontSize: 10.5, color: NAVY, align: "center" });

  const PROPS = [
    ["提案①", "客単価の向上",
     "値上げではなく価値の付加で",
     "施術に付加価値を乗せ、患者が「これに払いたい」と感じるメニューを設計する。技術を変えず、価格の壁を越える。"],
    ["提案②", "リピート率・\n患者満足度の向上",
     "通院が「習慣」になる仕組みで",
     "患者が自然と戻ってくる関係性をつくる。来院後のフォローと目標設定で、離脱を防ぐ。"],
    ["提案③", "自費診療の\n比率向上",
     "収益構造を時間単価で改善する",
     "保険診療中心の収益構造を、無理なく自費比率を高める設計に変える。自費の「入口」を丁寧につくる。"],
  ];

  const PW = 1.95;
  const PXS = [L, L + PW + 0.08, L + (PW + 0.08) * 2];

  for (let i = 0; i < 3; i++) {
    const px = PXS[i];
    box(s, px, 2.3, PW, 7.5, SOFT);

    // 紺帯（番号＋提案ラベル）
    s.addShape("rect", { x: px, y: 2.3, w: PW, h: 0.95, fill: { color: NAVY }, line: { type: "none" } });
    txt(s, PROPS[i][0], px + 0.1, 2.35, PW - 0.2, 0.28, {
      fontSize: 8.5, color: GOLD, bold: true,
    });
    txt(s, PROPS[i][1], px + 0.1, 2.58, PW - 0.2, 0.62, {
      fontSize: 13, color: WHITE, bold: true, lineSpacingMultiple: 1.3,
    });

    // サブキャッチ（ゴールド）
    goldLine(s, 3.3 + 0.0); // 位置調整（次の行で上書き）
    s.addShape("rect", { x: px, y: 3.25, w: PW, h: 0.42, fill: { color: "F0E9D6" }, line: { type: "none" } });
    txt(s, PROPS[i][2], px + 0.12, 3.29, PW - 0.24, 0.35, {
      fontSize: 9.5, color: GOLD, bold: true, lineSpacingMultiple: 1.3,
    });

    // 説明本文
    txt(s, PROPS[i][3], px + 0.15, 3.8, PW - 0.3, 5.9, {
      fontSize: 10, color: NAVY, lineSpacingMultiple: 1.6,
    });
  }

  footer(s, 4);
}

// ═══════════════════════════════════════════════════════════════
// スライド 5：提案① 客単価の向上
// ═══════════════════════════════════════════════════════════════
{
  const s = slide();
  header(s, "提案① ─ 客単価の向上", "「値上げ」ではなく「価値の付加」で、自然に単価を上げる");

  // キーメッセージ
  box(s, L, 1.72, W, 0.65, "F0E9D6");
  txt(s, "値上げに踏み切れないのは、「そこまでの価値がない」と院長自身が感じているからかもしれません。\nAgequakeが目指すのは、価値を上げてから価格を上げる順番です。",
    L + 0.15, 1.78, W - 0.3, 0.55, { fontSize: 10, color: NAVY, lineSpacingMultiple: 1.5 });

  goldLine(s, 2.5);

  // Before → After
  txt(s, "現状（Before）", L, 2.6, 2.7, 0.28, { fontSize: 10, bold: true, color: NAVY });
  txt(s, "めざす姿（After）", L + 3.0, 2.6, W - 3.0, 0.28, { fontSize: 10, bold: true, color: GOLD });

  box(s, L, 2.9, 2.75, 1.5, SOFT);
  txt(s, [
    { text: "施術のみ", options: { bold: true, breakLine: true } },
    { text: "単価：同一メニューを繰り返す\nリピートの動機：「痛みが出たら来る」\n価格：値上げしたくてもできない", options: { fontSize: 9.5 } },
  ], L + 0.15, 2.95, 2.5, 1.35, { fontSize: 10.5, lineSpacingMultiple: 1.5 });

  // 矢印
  txt(s, "→", 3.75, 3.4, 0.5, 0.5, { fontSize: 22, color: GOLD, align: "center" });

  box(s, L + 3.0, 2.9, W - 3.0, 1.5, "EAE0CC");
  txt(s, [
    { text: "施術＋付加価値メニュー", options: { bold: true, breakLine: true } },
    { text: "単価：体験の設計で自然に向上\nリピートの動機：「通うほどよくなる」\n価格：「これに払いたい」が先に来る", options: { fontSize: 9.5 } },
  ], L + 3.15, 2.95, W - 3.15, 1.35, { fontSize: 10.5, lineSpacingMultiple: 1.5 });

  goldLine(s, 4.55);

  // 具体策
  txt(s, "具体的な方向性", L, 4.63, W, 0.28, { fontSize: 10.5, bold: true, color: NAVY });

  const DETAILS1 = [
    ["セルフケア指導をメニュー化する",
     "施術後に「自宅でできるケア」を体系化し、指導時間を新メニューとして設計する。患者にとっても「続ける理由」になる。"],
    ["テーマ別コースをつくる",
     "「冷え・むくみ改善コース」「姿勢改善コース」など、患者が目標を持って通えるコース設計を行う。"],
    ["「通うほどよくなる」体験の設計",
     "1回で終わらず、来るたびに変化を実感できる施術ストーリーを設計する。リピートが「義務」でなく「楽しみ」になる。"],
  ];
  let dy = 5.0;
  for (const [t, d] of DETAILS1) {
    s.addShape("rect", { x: L, y: dy, w: 0.06, h: 0.6, fill: { color: GOLD }, line: { type: "none" } });
    txt(s, t, L + 0.18, dy, W - 0.18, 0.26, { fontSize: 10.5, bold: true, color: NAVY });
    txt(s, d, L + 0.18, dy + 0.27, W - 0.18, 0.5, { fontSize: 10, color: NAVY, lineSpacingMultiple: 1.4 });
    dy += 0.88;
  }

  footer(s, 5);
}

// ═══════════════════════════════════════════════════════════════
// スライド 6：提案② リピート率・自費診療
// ═══════════════════════════════════════════════════════════════
{
  const s = slide();
  header(s, "提案②③ ─ リピート率・自費診療", "「通院が習慣になる仕組み」と「収益構造の改善」");

  // 提案② リピート率
  txt(s, "提案②　リピート率・患者満足度の向上", L, 1.72, W, 0.3, {
    fontSize: 11, bold: true, color: NAVY,
  });
  box(s, L, 2.08, W, 0.5, "F0E9D6");
  txt(s, "患者が来なくなる主な理由は「よくなったから」ではなく、「繋がりが切れたから」です。",
    L + 0.15, 2.14, W - 0.3, 0.38, { fontSize: 10, color: NAVY, lineSpacingMultiple: 1.4 });

  const RP_ITEMS = [
    ["来院後のフォローを設計する",
     "次回来院の動機づけを、院長の頭の中から「仕組み」へ移す。患者ごとの次の目標を明文化する。"],
    ["「セルフケアの習慣化」をサポートする",
     "患者が日常でケアを続けられるよう、簡単な習慣づけを提案する。院への信頼が日常の中で育つ。"],
    ["患者の「次の目標」を一緒に設定する",
     "「痛みが消えたら終わり」ではなく、「この体でこういう生活をしたい」という先の目標を共有する。"],
  ];
  let ry = 2.68;
  for (const [t, d] of RP_ITEMS) {
    s.addShape("rect", { x: L, y: ry, w: 0.06, h: 0.55, fill: { color: GOLD }, line: { type: "none" } });
    txt(s, t, L + 0.18, ry, W - 0.18, 0.26, { fontSize: 10.5, bold: true, color: NAVY });
    txt(s, d, L + 0.18, ry + 0.27, W - 0.18, 0.44, { fontSize: 10, color: NAVY, lineSpacingMultiple: 1.4 });
    ry += 0.76;
  }

  goldLine(s, 5.0);

  // 提案③ 自費診療
  txt(s, "提案③　自費診療の比率向上", L, 5.1, W, 0.3, {
    fontSize: 11, bold: true, color: NAVY,
  });
  box(s, L, 5.46, W, 0.5, "F0E9D6");
  txt(s, "保険診療中心の収益構造を、患者の満足度を落とさずに自費比率を高める設計に変える。",
    L + 0.15, 5.52, W - 0.3, 0.38, { fontSize: 10, color: NAVY, lineSpacingMultiple: 1.4 });

  const JI_ITEMS = [
    ["自費メニューの「入口」をつくる",
     "高額の自費コースをいきなり提案しない。まず「小さな体験」の自費メニューを設計し、患者が自然に自費に慣れる入口を整える。"],
    ["「時間単価」の視点でメニューを見直す",
     "保険診療は時間あたりの収益に限界がある。同じ時間で自費比率を高めることで、実質的な時間単価を改善する。"],
    ["保険から自費へのスムーズな導線をつくる",
     "保険診療の患者に「次のステップとして」自費を案内する流れを設計する。押しつけではなく、患者の目標から逆算する。"],
  ];
  let jy = 6.06;
  for (const [t, d] of JI_ITEMS) {
    s.addShape("rect", { x: L, y: jy, w: 0.06, h: 0.55, fill: { color: GOLD }, line: { type: "none" } });
    txt(s, t, L + 0.18, jy, W - 0.18, 0.26, { fontSize: 10.5, bold: true, color: NAVY });
    txt(s, d, L + 0.18, jy + 0.27, W - 0.18, 0.44, { fontSize: 10, color: NAVY, lineSpacingMultiple: 1.4 });
    jy += 0.76;
  }

  footer(s, 6);
}

// ═══════════════════════════════════════════════════════════════
// スライド 7：次のステップ
// ═══════════════════════════════════════════════════════════════
{
  const s = slide();
  header(s, "STEP 04 ─ 次のステップ", "まず、一つから始める");

  txt(s, "本日の3つのご提案について、率直なご意見をお聞かせください。\n先生の院の現状に合わせて、最もやりやすいところから一緒に始められればと考えています。",
    L, 1.72, W, 0.6, { fontSize: 10.5, color: NAVY, lineSpacingMultiple: 1.55 });

  goldLine(s, 2.44);

  // 3列：できること / 進め方 / お願い
  const COLS = [
    ["Agequakeが\nご一緒できること",
     "・現状の収益構造の整理\n・メニュー設計・価格設定のサポート\n・患者コミュニケーションの改善\n・自費導線の設計"],
    ["進め方のイメージ",
     "まず「一番やりやすい提案」をひとつ選んでいただきます。\n\n小さく試して、結果を見ながら次を考える。先生の現場の負担にならない進め方を優先します。"],
    ["Agequakeから\nのお願い",
     "本日の内容について、率直なご感想をお聞かせください。\n\n「難しい」「今じゃない」も大切なご意見です。正直にお話しいただけると助かります。"],
  ];
  const CW = 1.95;
  const CXS = [L, L + CW + 0.08, L + (CW + 0.08) * 2];
  for (let i = 0; i < 3; i++) {
    const cx = CXS[i];
    box(s, cx, 2.6, CW, 5.5, SOFT);
    s.addShape("rect", { x: cx, y: 2.6, w: CW, h: 0.75, fill: { color: NAVY }, line: { type: "none" } });
    txt(s, COLS[i][0], cx + 0.1, 2.65, CW - 0.2, 0.65, {
      fontSize: 10, color: WHITE, bold: true, lineSpacingMultiple: 1.3,
    });
    txt(s, COLS[i][1], cx + 0.15, 3.47, CW - 0.3, 4.5, {
      fontSize: 10, color: NAVY, lineSpacingMultiple: 1.6,
    });
  }

  goldLine(s, 8.25);

  // 次回面談の打診
  txt(s, "次回のご面談について", L, 8.33, W, 0.28, { fontSize: 10.5, bold: true, color: NAVY });
  box(s, L, 8.67, W, 1.0, "F0E9D6");
  txt(s, [
    { text: "改めてお伺いし、ご意見を踏まえた具体的なご支援の内容についてお話しできればと存じます。\n\n　" },
    { text: "【　　年　　月ごろ、またお時間を頂戴できますでしょうか。】", options: { color: GOLD, bold: true } },
  ], L + 0.15, 8.73, W - 0.3, 0.9, { fontSize: 10, lineSpacingMultiple: 1.55 });

  // ロゴ（右下）
  s.addImage({ path: MARK_PATH, x: 6.6, y: 9.8, w: 0.65, h: 0.65 });
  txt(s, [
    { text: "Agequake", options: { fontFace: "Cambria", fontSize: 11, bold: true, charSpacing: 1, breakLine: true } },
    { text: "米原　克則　　TEL 080-4027-7206", options: { fontSize: 9 } },
  ], L, 9.82, 5.6, 0.65, { align: "right", lineSpacingMultiple: 1.3 });

  footer(s, 7);
}

// ── 出力 ────────────────────────────────────────────────────────
pres.writeFile({ fileName: "/home/user/agequake-website/letter/経営改善のご提案.pptx" })
  .then(f => console.log("wrote", f));
