const pptxgen = require("/home/user/agequake-website/node_modules/pptxgenjs");
const pres = new pptxgen();
pres.defineLayout({ name: "A4P", width: 8.27, height: 11.69 });
pres.layout = "A4P";
pres.title = "お知らせ（かえで整骨院）";
pres.author = "Agequake";

const NAVY = "0D1F3C";
const GOLD = "C9A84C";
const BG = "F7F3EA";   // 生成り（やさしい背景色）
const SOFT = "FBF8F1"; // 囲みの中の色
const FONT = "游明朝";

const s = pres.addSlide();
s.background = { color: BG };

// ゴールドの二重の額縁
s.addShape(pres.shapes.RECTANGLE, { x: 0.35, y: 0.35, w: 7.57, h: 10.99, fill: { type: "none" }, line: { color: GOLD, width: 1.25 }, objectName: "frame-outer" });
s.addShape(pres.shapes.RECTANGLE, { x: 0.45, y: 0.45, w: 7.37, h: 10.79, fill: { type: "none" }, line: { color: GOLD, width: 0.5 }, objectName: "frame-inner" });

const L = 0.95, W = 6.37;
const body = { fontFace: FONT, fontSize: 11.5, color: NAVY, isTextBox: true, margin: 0, lineSpacingMultiple: 1.55, valign: "top" };

// 日付
s.addText("2026年　　月　　日", { ...body, x: L, y: 0.85, w: W, h: 0.3, align: "right", objectName: "date" });

// 宛名
s.addText([
  { text: "かえで整骨院", options: { fontSize: 14, breakLine: true } },
  { text: "院長　【お名前】先生", options: { fontSize: 13 } },
], { ...body, x: L, y: 1.25, w: W, h: 0.75, lineSpacingMultiple: 1.4, objectName: "to" });

// 表題
s.addText("◆", { ...body, x: L, y: 2.3, w: W, h: 0.25, align: "center", color: GOLD, fontSize: 10, objectName: "ornament" });
s.addText("お知らせ", { ...body, x: L, y: 2.55, w: W, h: 0.55, align: "center", fontSize: 22, bold: true, charSpacing: 10, objectName: "title" });

// 本文
s.addText([
  { text: "拝啓　時下ますますご清栄のこととお喜び申し上げます。", options: { breakLine: true } },
  { text: "突然のお便りにて失礼いたします。Agequakeは、金融を土台に、地域で事業を営む方々の経営を支える経営コンサルティングを行っております。", options: { breakLine: true } },
  { text: "このたび、【〇〇駅】周辺の施術院を、経営の視点から独自に拝見してまいりました。【院だけの一文：例　中でも「〇〇」というホームページのお言葉に、患者さんお一人おひとりと丁寧に向き合っていらっしゃる先生のご姿勢を感じ、ぜひ一度お話を伺いたいと考えるようになりました。】この地域でこうしてお便りを差し上げているのは、【〇】院のみでございます。", options: { breakLine: true } },
  { text: "腕を磨いても、一日に向き合える患者さんの数には限りがある。そう感じられたことはございませんか。私どもは、施術の質はそのままに、院の価値をもう一段高める道を、先生とご一緒に考えられればと願っております。", options: { breakLine: true } },
  { text: "つきましては、後日あらためてご挨拶に伺えればと存じます。お忙しい折に恐縮ですが、少しだけお時間を頂戴できましたら幸いです。" },
], { ...body, x: L, y: 3.4, w: W, h: 5.6, paraSpaceAfter: 9, objectName: "body" });

s.addText("敬具", { ...body, x: L, y: 9.3, w: W, h: 0.3, align: "right", objectName: "keigu" });

// ロゴ（左下、差出人と並べる）
s.addImage({
  path: "/home/user/agequake-website/assets-design/agequakeロゴ④ゴールド.png",
  x: 0.95, y: 9.55, w: 1.1, h: 1.1,
  objectName: "logo",
});

// 差出人（ロゴの右に配置。"Agequake"テキストはロゴが代替するため省略）
s.addText([
  { text: "米原　克則", options: { fontSize: 12, breakLine: true } },
  { text: "TEL　080-4027-7206", options: { fontSize: 10.5 } },
], { ...body, x: 4.4, y: 9.75, w: 2.92, h: 0.75, align: "right", lineSpacingMultiple: 1.4, objectName: "sender" });

s.addText("社会の変化を、地域の可能性に変える。", { ...body, x: L, y: 10.72, w: W, h: 0.28, align: "center", color: GOLD, fontSize: 9.5, charSpacing: 2, lineSpacingMultiple: 1.0, objectName: "philosophy" });

pres.writeFile({ fileName: "/home/user/agequake-website/letter/お知らせ_かえで整骨院.pptx" }).then(f => console.log("wrote", f));
