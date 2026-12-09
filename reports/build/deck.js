// Usage: node deck.js data.json out.pptx
const pptxgen = require("pptxgenjs");
const fs = require("fs");
const D = JSON.parse(fs.readFileSync(process.argv[2], "utf8"));
const p = new pptxgen();
p.layout = "LAYOUT_WIDE"; // 13.333 x 7.5 in
p.author = "Ivana Milic";
p.title = "Social Media Content Performance Report, " + D.month;

const f = 13.333 / 800; // px (800-wide reference) -> inches
const X = (px) => px * f;
const BLUE = "0A5BAA", INK = "1F2937", MUTED = "6B7280", LINE = "E5E7EB", SEC = "EAF2FC", GREY = "F2F3F5";
const UP = "16A34A", DOWN = "DC2626";
const FONT = "Arial";

function footer(s, section, active) {
  [0, 1].forEach((i) => s.addShape(p.ShapeType.ellipse, { x: X(392 + 15 * i), y: X(408), w: X(10), h: X(10), fill: { color: active === i ? BLUE : "D9DDE3" }, line: { type: "none" } }));
  s.addShape(p.ShapeType.line, { x: X(39), y: X(421), w: X(721), h: 0, line: { color: LINE, width: 0.75 } });
  s.addText([
    { text: "FocusEconomics  ·  Social Media Performance Report  ·  ", options: { color: MUTED } },
    { text: section, options: { color: INK } },
    { text: "  ·  " + D.month, options: { color: MUTED } },
  ], { x: X(39), y: X(425), w: X(721), h: X(16), fontFace: FONT, fontSize: 8, align: "center", margin: 0 });
}

function sectionBar(s, y, label, w = 660) {
  s.addShape(p.ShapeType.rect, { x: X(39), y: X(y), w: X(w), h: X(23), fill: { color: SEC }, line: { color: "D6E4F5", width: 0.5 } });
  s.addShape(p.ShapeType.rect, { x: X(39), y: X(y), w: X(7), h: X(23), fill: { color: BLUE }, line: { type: "none" } });
  s.addText(label, { x: X(56), y: X(y), w: X(400), h: X(23), fontFace: FONT, fontSize: 12, color: BLUE, valign: "middle", margin: 0 });
}

function card(s, x, y, [label, value, last, dir]) {
  const w = 212, h = 69;
  s.addShape(p.ShapeType.rect, { x: X(x), y: X(y), w: X(w), h: X(h), fill: { color: "FFFFFF" }, line: { color: "D1D5DB", width: 0.75 } });
  s.addShape(p.ShapeType.rect, { x: X(x), y: X(y), w: X(w), h: X(5), fill: { color: BLUE }, line: { type: "none" } });
  s.addText(label, { x: X(x + 13), y: X(y + 9), w: X(w - 26), h: X(14), fontFace: FONT, fontSize: 10, color: BLUE, margin: 0 });
  const runs = [{ text: value, options: { fontSize: 20, color: value === "Pending" ? MUTED : INK } }];
  if (dir) runs.push({ text: "  " + (dir === "up" ? "▲" : "▼"), options: { fontSize: 10, color: dir === "up" ? UP : DOWN } });
  s.addText(runs, { x: X(x + 13), y: X(y + 25), w: X(w - 26), h: X(22), fontFace: FONT, valign: "middle", margin: 0 });
  s.addShape(p.ShapeType.line, { x: X(x + 13), y: X(y + 51), w: X(w - 26), h: 0, line: { color: LINE, width: 0.5 } });
  s.addText("Last Month: " + last, { x: X(x + 13), y: X(y + 54), w: X(w - 26), h: X(12), fontFace: FONT, fontSize: 8, color: MUTED, margin: 0 });
}

// ---------- Slide 1: cover ----------
{
  const s = p.addSlide();
  s.background = { color: "FFFFFF" };
  s.addShape(p.ShapeType.rect, { x: 0, y: 0, w: 13.333, h: X(7), fill: { color: BLUE }, line: { type: "none" } });
  s.addShape(p.ShapeType.rect, { x: 0, y: X(442), w: 13.333, h: X(8), fill: { color: LINE }, line: { type: "none" } });
  s.addText("Social Media Content", { x: 0, y: X(110), w: 13.333, h: X(55), fontFace: FONT, fontSize: 48, color: INK, align: "center", margin: 0 });
  s.addText("Performance Report", { x: 0, y: X(170), w: 13.333, h: X(55), fontFace: FONT, fontSize: 48, color: BLUE, align: "center", margin: 0 });
  s.addImage({ path: __dirname + "/li.png", x: X(358), y: X(238), w: X(27), h: X(27) });
  s.addImage({ path: __dirname + "/x.png", x: X(414), y: X(239), w: X(27), h: X(26) });
  const lab = { color: MUTED }, val = { color: INK };
  s.addText([
    { text: "Month: ", options: lab }, { text: D.month, options: val },
    { text: "   ·   Prepared by: ", options: lab }, { text: "Ivana Milic", options: val },
    { text: "   ·   Date: ", options: lab }, { text: D.asOf, options: val },
  ], { x: 0, y: X(287), w: 13.333, h: X(16), fontFace: FONT, fontSize: 10, align: "center", margin: 0 });
}

// ---------- Slide 2: overview ----------
{
  const s = p.addSlide();
  s.background = { color: "FFFFFF" };
  s.addText("Overview", { x: X(39), y: X(22), w: X(400), h: X(32), fontFace: FONT, fontSize: 28, bold: true, color: INK, margin: 0 });
  sectionBar(s, 66, "LinkedIn");
  D.linkedin.forEach((c, i) => card(s, 39 + 224 * i, 94, c));
  sectionBar(s, 177, "X (formerly Twitter)");
  D.x.forEach((c, i) => card(s, 39 + 224 * i, 205, c));

  s.addText("Month-in-Brief", { x: X(39), y: X(284), w: X(300), h: X(14), fontFace: FONT, fontSize: 10, color: INK, margin: 0 });
  s.addShape(p.ShapeType.rect, { x: X(39), y: X(300), w: X(721), h: X(94), fill: { color: GREY }, line: { color: "D1D5DB", width: 0.5 } });
  s.addText(D.brief.map((t, i) => ({ text: t, options: i < D.brief.length - 1 ? { breakLine: true, paraSpaceAfter: 5 } : {} })),
    { x: X(48), y: X(304), w: X(704), h: X(86), fontFace: FONT, fontSize: D.briefSize || 9, color: "374151", valign: "top", margin: 0 });
  footer(s, "Executive Snapshot", 0);
}

// ---------- Slide 3: content performance ----------
{
  const s = p.addSlide();
  s.background = { color: "FFFFFF" };
  s.addText("Content Performance", { x: X(39), y: X(22), w: X(500), h: X(32), fontFace: FONT, fontSize: 28, bold: true, color: INK, margin: 0 });
  sectionBar(s, 63, "LinkedIn", 676);
  s.addText("TOP POSTS", { x: X(39), y: X(91), w: X(200), h: X(14), fontFace: FONT, fontSize: 10, color: BLUE, margin: 0 });
  const hb = { fill: { color: GREY }, color: INK, fontSize: 9 };
  const cell = (t, o = {}) => ({ text: t, options: { color: "374151", fontSize: 9, ...o } });
  const link = (t, url) => ({ text: t, options: { color: "374151", fontSize: 9, underline: { style: "sng" }, hyperlink: { url } } });
  const base = "https://www.linkedin.com/feed/update/urn:li:activity:";
  s.addTable([
    [{ text: "#", options: { ...hb, color: BLUE, fontSize: 7, align: "center" } }, { text: "Post / Topic", options: hb }, { text: "Format", options: hb }, { text: "Impressions", options: hb }, { text: "Eng. Rate", options: hb }],
    ...D.topPosts.map(([t, id, fmt, imp, er], i) => [cell(String(i + 1), { fontSize: 7, align: "center" }), link(t, base + id), cell(fmt), cell(imp), cell(er)]),
  ], { x: X(39), y: X(108), w: X(676), colW: [X(39), X(240), X(144), X(132), X(121)], rowH: X(24), fontFace: FONT, border: { type: "solid", color: LINE, pt: 0.75 }, valign: "middle", margin: [0, 0.1, 0, 0.1] });

  s.addText("PUBLISHING MIX", { x: X(39), y: X(211), w: X(200), h: X(14), fontFace: FONT, fontSize: 10, color: BLUE, margin: 0 });
  s.addTable([
    [{ text: "Format", options: { ...hb, color: BLUE, fontSize: 10 } }, { text: "# Posts", options: { ...hb, fontSize: 10 } }],
    ...D.mix.map(([a, b]) => [cell(a, { color: INK, fontSize: 10 }), cell(b, { color: MUTED, fontSize: 10 })]),
  ], { x: X(39), y: X(228), w: X(676), colW: [X(466), X(210)], rowH: X(23), fontFace: FONT, border: { type: "solid", color: LINE, pt: 0.75 }, valign: "middle", margin: [0, 0.13, 0, 0.13] });
  footer(s, "Content Performance", 1);
}

p.writeFile({ fileName: process.argv[3] }).then((n) => console.log("wrote", n));
