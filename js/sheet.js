/* ============================================================
   讀 Google 試算表「數學科網站後台」，讓網站跟著試算表變。
   讀得到：用試算表的內容。
   讀不到：用上次讀到的；從來沒讀到過，就用 settings.js 的備用資料。網站都會照常顯示。
   分頁靠編號（gid）找，改分頁名稱、調整順序沒關係。
   欄位靠第一列的標題找，前後搬動沒關係。
   ============================================================ */
var SHEET = (function () {
  var TAB = {
    exams:    { gid: 101, name: "段考日期", cols: ["年級", "考試", "第一天", "最後一天"], empty: 1 },
    bigExams: { gid: 102, name: "學測日期", cols: ["考試", "第一天", "最後一天"], empty: 1 },
    teachers: { gid: 103, name: "老師名單", cols: ["姓名", "到職日"] },
    chairs:   { gid: 104, name: "科主席",   cols: ["學年度", "姓名"] },
    articles: { gid: 105, name: "好文章",   cols: ["標題", "一句介紹", "網址", "分類"], empty: 1 },
    practice: { gid: 106, name: "段考練習", cols: ["學期", "單元", "適用", "網址", "出處"] },
    links:    { gid: 107, name: "連結",     cols: ["用在哪裡", "名稱", "網址"] }
  };
  var TERMS = ["高一上", "高一下", "高二上", "高二下", "高三上", "高三下"];

  /* ---- 一格一格讀 ---- */
  function text(c, type) {
    if (!c || c.v === null || c.v === undefined) return "";
    var s = typeof c.v === "string" && !/^date/.test(type || "") ? c.v : (c.f !== null && c.f !== undefined ? c.f : c.v);
    return String(s).replace(/\s+/g, " ").replace(/^ | $/g, "").replace(/</g, "＜").replace(/>/g, "＞").replace(/"/g, "”");
  }
  function two(n) { return (n < 10 ? "0" : "") + n; }
  function iso(y, m, d) {
    if (y < 100) y += 2000; else if (y < 1000) y += 1911;                 /* 26 年當成 2026，115 年當成民國 */
    var t = new Date(Date.UTC(y, m - 1, d));
    return y > 1900 && y < 2200 && t.getUTCMonth() === m - 1 && t.getUTCDate() === d ? y + "-" + two(m) + "-" + two(d) : "";
  }
  function day(c) {
    if (!c || c.v === null || c.v === undefined) return "";
    var m = /^Date\((\d+),\s*(\d+),\s*(\d+)/.exec(c.v); if (m) return iso(+m[1], +m[2] + 1, +m[3]);
    m = /^\D*(\d{2,4})\s*[\/.\-年]\s*(\d{1,2})\s*[\/.\-月]\s*(\d{1,2})/.exec(c.v); return m ? iso(+m[1], +m[2], +m[3]) : "";
  }
  function url(s) {
    s = s.replace(/\s/g, "").replace(/”/g, "%22");
    if (/^(www\.|[\w\-]+(\.[\w\-]+)+\/)/i.test(s)) s = "https://" + s;
    return /^https?:\/\/[^\/]+\.[^\/]+/i.test(s) ? s : "";
  }
  /* 名字中間改成 ○。已經有圈的，各種圈都統一成 ○ */
  function ring(s) { return s.replace(/\s/g, "").replace(/[〇◯OoＯｏ0０＊*]/g, "○"); }
  function mask(s) {
    if (!/[\u4e00-\u9fff]/.test(s)) return s;
    var t = ring(s), n = t.length; if (t.indexOf("○") >= 0 || n < 2) return t;
    return t.charAt(0) + (n === 2 ? "○" : new Array(n - 1).join("○") + t.charAt(n - 1));
  }
  function named(s, bad) { var m = mask(s); if (/[\u4e00-\u9fff]/.test(s) && ring(s) !== m) bad.push(m + "：試算表裡的名字，中間請改成 ○"); return m; }
  function who(s) { var a = /[三全]/.test(s), b = /[一二全]/.test(s); return (a ? ["高三"] : []).concat(b ? ["高一、高二"] : []); }
  function span2(r, i, me, bad) {
    var a = r.d(i), b = r.d(i + 1);
    if (!a) { bad.push(me + "：「第一天」還沒填，或不是日期"); return null; }
    if (!b) { bad.push(me + "：「最後一天」還沒填，或不是日期，先當成只考一天"); b = a; }
    if (b < a) { bad.push(me + "：「最後一天」比「第一天」早"); return null; }
    return [a, b];
  }

  /* ---- 一個分頁一個分頁讀 ---- */
  var READ = {
    exams: function (L, bad) {
      var out = [];
      L.forEach(function (r) {
        var n = r.t[1] || "段考", me = (r.t[0] ? r.t[0] + "　" : "") + n, w = who(r.t[0]), s = span2(r, 2, me, bad);
        if (!w.length) { bad.push(me + "：「年級」還沒選"); return; }
        if (s) w.forEach(function (x) { out.push({ who: x, name: n, from: s[0], to: s[1] }); });
      });
      return out;
    },
    bigExams: function (L, bad) {
      var out = [];
      L.forEach(function (r) { var n = r.t[0] || "大考", s = span2(r, 1, n, bad); if (s) out.push({ name: n, from: s[0], to: s[1] }); });
      return out;
    },
    teachers: function (L, bad) {
      return L.filter(function (r) { return r.t[0]; }).map(function (r) {
        var d = r.d(1).split("-"); return [named(r.t[0], bad), d.length === 3 ? +d[0] + "/" + +d[1] + "/" + +d[2] : ""];
      });
    },
    chairs: function (L, bad) {
      var out = [];
      L.forEach(function (r, i) {
        var y = +(/\d+/.exec(r.t[0]) || [0])[0]; if (y > 1911) y -= 1911;
        if (!y || !r.t[1]) { bad.push((r.t[0] || r.t[1]) + "：學年度和姓名都要填"); return; }
        out.push([y, named(r.t[1], bad), i]);
      });
      return out.sort(function (a, b) { return b[0] - a[0] || a[2] - b[2]; }).map(function (x) { return x.slice(0, 2); });
    },
    articles: function (L, bad) {
      var out = [];
      L.forEach(function (r) {
        var u = url(r.t[2]), n = r.t[0] || r.t[2];
        if (!r.t[0]) { bad.push((n || "有一篇") + "：標題還沒填"); return; }
        if (!u) { bad.push(n + "：網址要從 https:// 開始"); return; }
        out.push({ t: r.t[0], s: r.t[1], url: u, g: r.t[3] || "推薦文章" });
      });
      return out;
    },
    practice: function (L, bad) {
      var out = [];
      L.forEach(function (r, i) {
        var u = url(r.t[3]), o = TERMS.indexOf(r.t[0]), n = r.t[0] + "　" + (r.t[1] || "練習題") + (r.t[2] ? "　" + r.t[2] : "");
        if (o < 0) { bad.push(n + "：「學期」還沒選"); return; }
        if (!u) { bad.push(n + "：網址要從 https:// 開始"); return; }
        out.push([o, i, [r.t[0], r.t[1] || "練習題", r.t[2], u, /學科中心/.test(r.t[4]) ? "" : r.t[4]]]);
      });
      return out.sort(function (a, b) { return a[0] - b[0] || a[1] - b[1]; }).map(function (x) { return x[2]; });
    },
    links: function (L, bad) {
      var o = { phone: "", ceec: "", mathsys: "", school: "", solutions: [], sites: {} }, n = 0;
      L.forEach(function (r) {
        var p = r.t[0], m = r.t[1], v = r.t[2], u = url(v), hit;
        if (!v) return;
        if (/電話/.test(m)) { o.phone = v; n++; return; }
        if (!u) { bad.push((m || p) + "：網址要從 https:// 開始"); return; }
        if (/協作平台/.test(p)) PAGES.forEach(function (x) { if (x[1] === m) { o.sites[x[0]] = u; hit = 1; } });
        else if (/大考/.test(m)) { o.ceec = u; hit = 1; }
        else if (/招聯|採計/.test(m)) { o.mathsys = u; hit = 1; }
        else if (/教務|選課/.test(m)) { o.school = u; hit = 1; }
        else if (/學測/.test(p) && m) { o.solutions.push([m, u]); hit = 1; }
        if (hit) n++; else bad.push((m || p) + "：看不出要放在網站的哪裡");
      });
      return n ? o : null;
    }
  };
  /* 回傳 { ok, data, bad 要看一下的地方, n 有幾列 }；整個分頁認不出來時 ok 是 false */
  function parse(k, table) {
    var T = TAB[k], cols = (table && table.cols) || [], hit = 0, bad = [];
    var lab = cols.map(function (c) { return String((c && c.label) || "").replace(/\s/g, ""); });
    var at = T.cols.map(function (h, i) { for (var j = 0; j < lab.length; j++) if (lab[j].indexOf(h) === 0) { hit++; return j; } return i; });
    if (!hit) return { ok: false, bad: [], n: 0 };
    var L = ((table && table.rows) || []).map(function (r) {
      var c = at.map(function (j) { return ((r && r.c) || [])[j]; });
      return { t: c.map(function (x, i) { return text(x, (cols[at[i]] || {}).type); }), d: function (i) { return day(c[i]); } };
    }).filter(function (r) { return r.t.join("") !== ""; });
    var data = READ[k](L, bad);
    if (hit < T.cols.length) bad.unshift("第一列的標題被改過，網站先照原本的順序讀");
    return { ok: !!data && (!!T.empty || !(data instanceof Array) || data.length > 0), data: data, bad: bad, n: L.length };
  }

  /* ---- 跟 Google 要資料。8 秒沒回來就當作讀不到 ---- */
  function ask(k, done) {
    var cb = "sheet_" + k, s = document.createElement("script"), over = false;
    function end(t) { if (over) return; over = true; window[cb] = function () {}; if (s.parentNode) s.parentNode.removeChild(s); done(t); }
    window[cb] = function (r) { end(r && r.status !== "error" && r.table ? r.table : null); };
    s.onerror = function () { end(null); };
    s.src = "https://docs.google.com/spreadsheets/d/" + SETTINGS.sheet + "/gviz/tq?gid=" + TAB[k].gid + "&headers=1&tqx=responseHandler:" + cb + "&_=" + Date.now();
    document.head.appendChild(s); setTimeout(function () { end(null); }, 8000);
  }

  /* ---- 放進網站 ---- */
  var now = {}, got = {}, K = SETTINGS.links, S = SETTINGS.sites, had = {};
  Object.keys(S).forEach(function (p) { if (S[p]) had[p] = S[p]; });
  Object.keys(TAB).forEach(function (k) { now[k] = SETTINGS[k]; });
  now.links = { phone: SETTINGS.phone, ceec: K.ceec, mathsys: K.mathsys, school: K.school, solutions: K.solutions, sites: had };
  function put(k, d) {
    now[k] = d;
    if (k !== "links") { SETTINGS[k] = d; return; }
    if (d.phone) SETTINGS.phone = d.phone;
    ["ceec", "mathsys", "school"].forEach(function (x) { if (d[x]) K[x] = d[x]; });
    K.solutions = d.solutions; Object.keys(d.sites).forEach(function (p) { S[p] = d.sites[p]; });
  }
  function relink() {
    var f = $(".tel"); if (f) f.innerHTML = SETTINGS.phone;
    $all("[data-link]").forEach(function (a) { a.setAttribute("href", K[a.getAttribute("data-link")]); });
    $all("[data-go]").forEach(function (a) { var s = S[a.getAttribute("data-go")]; if (s) { a.setAttribute("href", s); a.setAttribute("target", "_top"); } });
  }
  var old = load("sheet");
  if (old && old.id === SETTINGS.sheet && old.v === 1 && old.d) try { got = old.d; Object.keys(got).forEach(function (k) { if (TAB[k]) put(k, got[k]); }); } catch (e) { got = {}; }

  return {
    TAB: TAB, parse: parse, ask: ask,
    /* 每一頁最後呼叫：keys 是這一頁用到的分頁；內容真的有變，才叫 redraw 重畫 */
    use: function (keys, redraw) {
      if (!SETTINGS.sheet) return;
      keys.concat("links").forEach(function (k) {
        ask(k, function (t) {
          var r = t && parse(k, t); if (!r || !r.ok) return;
          got[k] = r.data; save("sheet", { id: SETTINGS.sheet, v: 1, d: got });
          if (JSON.stringify(r.data) === JSON.stringify(now[k])) return;
          put(k, r.data); if (k === "links") relink(); if (redraw) redraw(k);
        });
      });
    }
  };
})();
