(function () {
  function pdf(id) { return ext("https://drive.google.com/file/d/" + id + "/view"); }
  var id = param("id"), A = ARTICLES.filter(function (a) { return a.id === id && a.b; })[0];
  if (A) {
    var l = A.link, i = ARTICLES.indexOf(A), n = ARTICLES[(i + 1) % ARTICLES.length];
    page("read", '<article class="art"><a class="back" ' + go("read") + ">← 全部文章</a>" + cover[A.c]() + "<h1>" + A.t + '</h1><p class="sub">' + A.s + "</p>" + A.b + '<div class="end">' +
      (l ? '<p><a class="btn gr" ' + (l[1] ? go(l[0], "").replace(/href="([^"]*)"/, 'href="$1' + l[1] + '"') : go(l[0])) + ">" + l[2] + "</a></p>" : "") +
      (A.src ? '<p class="mut">' + A.src + "</p>" : "") + (A.pdf ? "<p><a " + pdf(A.pdf) + ">看舊網站的原文（PDF）</a></p>" : "") + "<p>下一篇：<a " + go("read", "id=" + n.id) + ">" + n.t + "</a></p></div></article>");
    document.title = A.t + "｜文華高中數學科"; return;
  }
  var G = []; ARTICLES.forEach(function (a) { if (G.indexOf(a.g) < 0) G.push(a.g); });
  page("read", band("數學閱讀", "下課十分鐘，讀一篇就好", C.g) + '<div class="sec"><div class="w"><div class="flt" role="group" aria-label="分類"></div><div class="grid"></div></div></div><div class="sec col"><div class="w two">' +
    COLUMNS.map(function (c) { return "<div><h2>" + c[0] + '</h2><p class="big" style="margin:4px 0 16px">' + c[1] + '</p><a class="btn gr" ' + pdf(c[2]) + ">打開 PDF</a></div>"; }).join("") + "</div></div>");
  function draw(g) {
    $(".flt").innerHTML = ["全部 " + ARTICLES.length + " 篇"].concat(G).map(function (x, i) { return '<button aria-pressed="' + (i ? x === g : !g) + '" data-g="' + (i ? x : "") + '">' + x + "</button>"; }).join("");
    $(".grid").innerHTML = ARTICLES.filter(function (a) { return !g || a.g === g; }).map(function (a) { return "<a " + (a.url ? ext(a.url) : go("read", "id=" + a.id)) + ">" + cover[a.c]() + "<h2>" + a.t + "</h2><p>" + a.s + "</p></a>"; }).join("");
    $all(".flt button").forEach(function (b) { b.onclick = function () { draw(b.getAttribute("data-g")); }; });
  }
  draw("");
})();
