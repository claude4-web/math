(function () {
  var L = SETTINGS.links;
  function pub() { return "<a " + ext(L.ceec) + ">大考中心</a>" + L.solutions.map(function (s) { return "<a " + ext(s[1]) + ">" + s[0] + "</a>"; }).join(""); }
  page("gsat", band("學測分主題", "五年的數學 A、數學 B，照單元找題目", C.y, 1) + '<div class="sec" style="padding-bottom:30px"><div class="w"><div class="top"><p class="big">圈圈大小是當年占分。點圈圈看題目，點單元看五年的題目。</p><a class="btn" ' + ext(L.gsat) + '>開新分頁投影上課</a></div></div></div><div class="w" style="max-width:1280px"><iframe class="gf" src="' + L.gsat + '" title="學測數學歷屆試題，依單元分類"></iframe></div><div class="sec soft"><div class="w"><h2>想看原卷和詳解？</h2><div class="pub">' + pub() + '</div><p class="mut" style="margin-top:16px">詳解由各出版社提供，請到出版社網站觀看。</p></div></div>');
  SHEET.use([], function () { $(".pub").innerHTML = pub(); });

  /* 學測網頁放在框框裡。框框的高度跟著內容走，手機上只有一條捲軸；投影時把整個畫面讓給它。
     兩個網頁在同一個網域才量得到內容，量不到就用 gsat.css 裡的固定高度。只有讀，不會改到學測網頁。 */
  var f = $(".gf"), box = f.parentNode, root = document.documentElement, proj = false, keep = 0;
  function jump(y) { root.style.scrollBehavior = "auto"; window.scrollTo(0, y); root.style.scrollBehavior = ""; }
  function fit(move) {
    var d = null; try { d = f.contentDocument; if (!d.getElementById("app").firstChild) return; } catch (e) { return; }
    var unit = !!d.querySelector(".unit"), was = proj; proj = !!d.querySelector(".proj");
    if (proj && !was) keep = window.pageYOffset;
    f.classList.toggle("full", proj); root.classList.toggle("lock", proj); if (proj) return;
    if (unit && window.innerWidth > 760) f.style.height = window.innerHeight + "px";
    else { box.style.height = box.offsetHeight + "px"; f.style.height = "0"; f.style.height = d.documentElement.scrollHeight + "px"; box.style.height = ""; }
    if (was) jump(keep); else if (move === true) { var t = f.getBoundingClientRect().top; if (unit || t < 0) jump(window.pageYOffset + t); }
  }
  f.onload = function () {
    fit(); setTimeout(fit, 400); setTimeout(fit, 1600);
    try { f.contentWindow.addEventListener("hashchange", function () { setTimeout(function () { fit(true); }, 0); }); } catch (e) {}
  };
  window.addEventListener("resize", fit);
})();
