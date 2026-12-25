(function () {
  function pdf(id) { return ext("https://drive.google.com/file/d/" + id + "/view"); }
  var id = param("id"), A = ARTICLES.filter(function (a) { return a.id === id && a.b; })[0];
  if (A) {
    var l = A.link, i = ARTICLES.indexOf(A), n = ARTICLES[(i + 1) % ARTICLES.length];
    page("read", '<article class="art"><a class="back" ' + go("read") + ">← 全部文章</a>" + cover[A.c]() + "<h1>" + A.t + '</h1><p class="sub">' + A.s + "</p>" + A.b + '<div class="end">' +
      (l ? '<p><a class="btn gr" ' + (l[1] ? go(l[0]).replace(/href="([^"]*)"/, 'href="$1' + l[1] + '"').replace(/ data-go="[^"]*"/, "") : go(l[0])) + ">" + l[2] + "</a></p>" : "") +
      (A.src ? '<p class="mut">' + A.src + "</p>" : "") + (A.pdf ? "<p><a " + pdf(A.pdf) + ">看舊網站的原文（PDF）</a></p>" : "") + "<p>下一篇：<a " + go("read", "id=" + n.id) + ">" + n.t + "</a></p></div></article>");
    document.title = A.t + "｜文華高中數學科"; SHEET.use([]); return;
  }
  /* 推薦的外站文章（試算表「好文章」分頁）：最後加的排最前面 */
  var LIST, G, pick = "";
  function host(u) { return u.replace(/^https?:\/\/(www\.)?/i, "").split(/[\/?#]/)[0]; }
  function all() {
    LIST = SETTINGS.articles.map(function (a, i) { return { t: a.t, s: a.s, g: a.g, url: a.url, n: i }; }).reverse().concat(ARTICLES);
    G = []; ARTICLES.concat(LIST).forEach(function (a) { if (G.indexOf(a.g) < 0) G.push(a.g); });
    if (pick && G.indexOf(pick) < 0) pick = "";
    page("read", band("數學閱讀", "下課十分鐘，讀一篇就好", C.g) + '<div class="sec"><div class="w"><div class="flt" role="group" aria-label="分類"></div><div class="grid"></div></div></div><div class="sec col"><div class="w two">' +
      COLUMNS.map(function (c) { return "<div><h2>" + c[0] + '</h2><p class="big" style="margin:4px 0 16px">' + c[1] + '</p><a class="btn gr" ' + pdf(c[2]) + ">打開 PDF</a></div>"; }).join("") + "</div></div>");
    draw();
  }
  function draw() {
    $(".flt").innerHTML = ["全部 " + LIST.length + " 篇"].concat(G).map(function (x, i) { return '<button aria-pressed="' + (i ? x === pick : !pick) + '" data-g="' + (i ? x : "") + '">' + x + "</button>"; }).join("");
    $(".grid").innerHTML = LIST.filter(function (a) { return !pick || a.g === pick; }).map(function (a) {
      return "<a " + (a.url ? ext(a.url) : go("read", "id=" + a.id)) + ">" + (a.url ? cover.ext(a.n) : cover[a.c]()) + "<h2>" + a.t + "</h2>" + (a.s ? "<p>" + a.s + "</p>" : "") +
        (a.url ? '<p class="from">' + host(a.url) + '<svg width="15" height="15" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round" aria-label="開新分頁"><path d="M6 3H3V13H13V10M9 3H13V7M13 3L7.500 8.500"/></svg></p>' : "") + "</a>";
    }).join("");
    $all(".flt button").forEach(function (b) { b.onclick = function () { pick = b.getAttribute("data-g"); draw(); }; });
  }
  all(); SHEET.use(["articles"], function (k) { if (k === "articles") all(); });
})();
