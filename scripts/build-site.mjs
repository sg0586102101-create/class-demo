import fs from "node:fs";

const dir = "students";
const esc = (v) =>
  String(v).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
let cards = "";
if (fs.existsSync(dir)) {
  for (const file of fs.readdirSync(dir)) {
    const d = JSON.parse(fs.readFileSync(dir + "/" + file, "utf8"));
    const fact = d.fun_fact ? " — " + esc(d.fun_fact) : "";
    cards += "<li><b>" + esc(d.name) + "</b> - " + esc(d.profession) + fact + "</li>";
  }
}
fs.mkdirSync("_site", { recursive: true });
const html = '<!DOCTYPE html><html dir="rtl" lang="he"><head><meta charset="utf-8"></head><body><h1>דף הכיתה שלי</h1><ul>' + cards + "</ul></body></html>";
fs.writeFileSync("_site/index.html", html);
