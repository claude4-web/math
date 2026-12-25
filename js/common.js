/* 各頁共用：選單、頁首、頁尾、日期、花瓣圖案 */
var C = { r: "#D8232A", y: "#E3B722", g: "#17703A", p: "#5B4A9C", ink: "#1B2A41", a: "#1A66D6", b: "#B84E15", t: "#0E8A8A", line: "#D5DBE5" };
var PAGES = [
  ["home", "首頁", "index.html", C.ink], ["practice", "段考練習", "practice.html", C.r], ["gsat", "學測分主題", "gsat.html", C.y],
  ["read", "數學閱讀", "read.html", C.g], ["lab", "互動實驗室", "lab.html", C.p], ["pick", "數學怎麼選", "pick.html", C.ink], ["about", "關於我們", "about.html", C.ink]
];
var EMBED = /[?&]e=1/.test(location.search);
function param(k) { var m = new RegExp("[?&]" + k + "=([^&]*)").exec(location.search); return m ? decodeURIComponent(m[1]) : ""; }
function $(s, r) { return (r || document).querySelector(s); }
function $all(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
/* 站內連結。放在協作平台裡時（?e=1）也帶著 e=1，在同一個框框裡換頁；
   協作平台不讓框框裡的連結換掉外面的頁面，所以從別頁點過來時，最上面會多一條「回上一頁」。 */
function go(id, extra) {
  var p = PAGES.filter(function (x) { return x[0] === id; })[0], q = (EMBED ? ["e=1"] : []).concat(extra || []);
  return 'href="' + p[2] + (q.length ? "?" + q.join("&") : "") + '"';
}
function came() {
  var r = document.referrer, f = function (u) { return u.split(/[?#]/)[0]; }, dir = f(location.href).replace(/[^\/]*$/, "");
  return EMBED && !param("only") && r.indexOf(dir) === 0 && f(r) !== f(location.href) ? r : "";
}
function ext(u) { return 'href="' + u + '" target="_blank" rel="noopener"'; }
/* 試算表「連結」分頁裡的連結：試算表換了網址，這裡會跟著換 */
function lk(k) { return ext(SETTINGS.links[k]) + ' data-link="' + k + '"'; }
/* 台灣日期（可用 ?date=2027-01-22 預覽某一天） */
function today() { var d = param("date"); if (/^\d{4}-\d\d-\d\d$/.test(d)) return d; return new Date(Date.now() + 288e5).toISOString().slice(0, 10); }
function dayNo(s) { return Math.round(Date.parse(s + "T00:00:00Z") / 864e5); }
function week(s) { return "日一二三四五六".charAt(new Date(s + "T00:00:00Z").getUTCDay()); }
function md(s) { return +s.slice(5, 7) + "／" + +s.slice(8) + "（" + week(s) + "）"; }
/* 考試期間。放不下時整段一起換到下一行；還是太長，才在中間的橫線後面換行 */
function nw(s) { return '<span class="nw">' + s + "</span>"; }
function span(e) { return e.to && e.to !== e.from ? '<span class="rg">' + nw(md(e.from) + "–") + nw(md(e.to)) + "</span>" : nw(md(e.from)); }
/* 今天之後的下一場：{e, days}；days 為 0 表示正在考 */
function nextExam(list) {
  var t = dayNo(today()), a = list.filter(function (e) { return dayNo(e.to) >= t; }).sort(function (x, y) { return dayNo(x.from) - dayNo(y.from); });
  return a.length ? { e: a[0], days: Math.max(0, dayNo(a[0].from) - t) } : null;
}
/* 花瓣：玫瑰線 r = R cos(kθ) 的一瓣 */
function lobe(cx, cy, R, k, deg) {
  var a = deg * Math.PI / 180, p = [], n = 80;
  for (var i = 0; i <= n; i++) { var t = -Math.PI / (2 * k) + i / n * Math.PI / k, r = R * Math.cos(k * t); p.push((cx + r * Math.cos(t + a)).toFixed(1) + "," + (cy - r * Math.sin(t + a)).toFixed(1)); }
  return "M" + p.join("L") + "Z";
}
function lines(cx, cy, step, n, k, deg, col, sw, op) {
  var s = ""; for (var i = 1; i <= n; i++) s += '<path d="' + lobe(cx, cy, i * step, k, deg) + '" fill="none" stroke="' + col + '" stroke-width="' + sw + '" opacity="' + op + '"/>'; return s;
}
function petal(cx, cy, R, k, deg, fill, m) {
  return '<path d="' + lobe(cx, cy, R, k, deg) + '" fill="' + fill + '" style="mix-blend-mode:multiply"/>' + lines(cx, cy, R / m, m - 1, k, deg, "#fff", 1.4, .8);
}
function band(title, sub, col, dark) {
  var fg = dark ? C.ink : "#fff";
  return '<header class="band" style="background:' + col + ";color:" + fg + '"><svg viewBox="0 0 720 230" aria-hidden="true">' + lines(770, 290, 36, 20, 2.1, 150, fg, 1.6, .6) +
    '</svg><div class="w"><h1>' + title + "</h1><p>" + sub + "</p></div></header>";
}
function page(id, html) {
  var me = PAGES.filter(function (x) { return x[0] === id; })[0];
  var r = came(), nav = EMBED ? (r ? '<div class="bk"><div class="w"><a href="' + r + '">← 回上一頁</a></div></div>' : "") : '<nav class="nav" aria-label="主選單"><div class="w"><a class="brand" href="index.html"><i></i>文華高中數學科</a><button class="menu" aria-expanded="false">選單</button><ul>' +
    PAGES.map(function (p) { return "<li><a " + go(p[0]) + (p[0] === id ? ' aria-current="page" style="border-color:' + p[3] + (p[3] === C.y ? "" : ";color:" + p[3]) + '"' : "") + ">" + p[1] + "</a></li>"; }).join("") + "</ul></div></nav>";
  var foot = '<footer class="foot"><div class="w"><div>臺中市立文華高級中等學校　數學科</div><div class="tel">' + SETTINGS.phone + "</div></div></footer>";
  var app = document.getElementById("app"); app.innerHTML = nav + "<main>" + html + "</main>" + foot;
  tidy(app);
  if (!page.on && window.MutationObserver) { page.on = 1; new MutationObserver(function (r) {
    r.map(function (x) { return x.target; }).filter(function (x, i, a) { return a.indexOf(x) === i && app.contains(x) && !x.closest(".tl"); }).forEach(function (x) { tidy(outer(x)); });
  }).observe(app, { childList: true, subtree: true }); }
  var b = $(".bk a"); if (b) b.onclick = function () { history.back(); return false; };
  var m = $(".menu"); if (m) m.onclick = function () { var o = $(".nav").classList.toggle("open"); m.setAttribute("aria-expanded", o); };
  if (me && id !== "home") document.title = me[1] + "｜文華高中數學科";
}
/* 排版：段落最後一行不要只剩一兩個字。把最後一小句（或最後幾個字）綁在一起，要換行就整句一起換。
   畫面上的文字有更新時，會自動再整理一次。 */
var WORDS = window.Intl && Intl.Segmenter ? new Intl.Segmenter("zh-Hant", { granularity: "word" }) : null;
function core(s) { return s.replace(/[\s，。、：；！？「」『』（）〈〉《》…]/g, "").length; }
function wide(s) { return s.replace(/[\u0020-\u024f]/g, "").length + s.replace(/[^\u0020-\u024f]/g, "").length * .55; }
/* 回傳要綁在一起的那一段從第幾個字開始；不用綁就回傳 -1。per 是一行放得下幾個字 */
function tailAt(s, per) {
  var max = Math.min(10, per * .62), c = s.match(/[^，。、：；！？]*[，。、：；！？」』）〉》]*/g).filter(Boolean), i = c.length - 1, t = c[i] || "";
  while (i > 1 && core(t) < 4 && core(c[i - 1] + t) <= max) t = c[--i] + t;
  if (!(i > 0 && core(t) <= max && core(t) >= (core(s) <= 8 ? 2 : 4))) {
    var w = WORDS ? Array.from(WORDS.segment(s), function (x) { return x.segment; }) : s.split(""), k = w.length; t = "";
    while (k > 0 && core(t) < 4) t = w[--k] + t;
  }
  return t.length < s.length && wide(t) <= per * .95 ? s.length - t.length : -1;
}
function outer(n) { while (getComputedStyle(n).display === "inline") n = n.parentNode; return n; }
function tidy(root) {
  var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT, null, false), m = [], n;
  function group(b) { for (var i = m.length - 1; i >= 0; i--) if (m[i].b === b) return m[i]; m.push({ b: b, t: [] }); return m[m.length - 1]; }
  while ((n = w.nextNode())) {
    if (n.nodeType === 1) { if (n.tagName === "BR") group(outer(n.parentNode)).t = []; continue; }
    var e = n.parentNode; if (!n.data.trim() || e.closest("svg,select,.frac,.eq,.nav")) continue;
    var g = group(outer(e)); if (e.closest(".tl")) g.ok = 1; g.t.push(n);
  }
  m.forEach(function (g) {
    var t = g.t, s = t.map(function (x) { return x.data; }).join(""), per = g.b.clientWidth / parseFloat(getComputedStyle(g.b).fontSize);
    if (g.ok || !t.length || !per || core(s) < 4) return;
    var o = tailAt(s, per), i = 0; if (o < 0) return;
    for (; o >= t[i].data.length; i++) o -= t[i].data.length;
    var a = t[i], last = t[t.length - 1], p = a.parentNode, x = document.createElement("span"); x.className = "nw tl";
    if (p !== g.b && !p.contains(last)) { while (p.parentNode !== g.b) p = p.parentNode; if (core(p.textContent) <= 6) { a = p; o = 0; } p = a.parentNode; }
    if (o) a = a.splitText(o); if (a.previousSibling === last) last = a;
    p.insertBefore(x, a); do x.appendChild(x.nextSibling); while (x.nextSibling && !x.contains(last));
  });
}
function frac(a, b) { return '<span class="frac"><span>' + a + "</span><span>" + b + "</span></span>"; }
function save(k, v) { try { localStorage.setItem("whshmath-" + k, JSON.stringify(v)); } catch (e) {} }
function load(k) { try { return JSON.parse(localStorage.getItem("whshmath-" + k)); } catch (e) { return null; } }
