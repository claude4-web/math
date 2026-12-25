/* 數學怎麼選：小圖、路線圖、預告題、小測驗。要改題目，往下找「高二預告」和「小測驗」。 */
var ic=(b,c)=>`<svg viewBox="0 0 120 100"  fill="none" stroke="${c}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">${b}</svg>`;
var G='stroke="#A9B5C9" stroke-width="2"';
var cone=`<path d="M60 10L18 88M60 10L102 88"/><ellipse cx="60" cy="88" rx="42" ry="9" ${G}/><ellipse cx="67" cy="60" rx="29" ry="8" transform="rotate(27 67 60)" fill="${C.b}33"/>`;
var globe=`<circle cx="60" cy="50" r="42"/><g ${G}><ellipse cx="60" cy="50" rx="16" ry="42"/><ellipse cx="60" cy="50" rx="32" ry="42"/><path d="M18 50H102M24 29H96M24 71H96"/></g><circle cx="76" cy="50" r="5" fill="${C.b}"/>`;
var rail=`<path d="M8 92L60 22L112 92"/><path d="M4 22H116" ${G}/><path d="M17 80H103M30 62H90M40 49H80M47 39H73M52 32H68" ${G}/>`;
var paper=`<rect x="8" y="14" width="104" height="73.500"/><path d="M60 14V87.500M60 50.750H112M86 50.750V87.500" ${G}/><path d="M8 87.500L112 14" stroke-width="2" stroke-dasharray="3 6"/>`;
var sumA=`<path d="M14 86H112" ${G}/><path d="M14 86L104 52M14 86L62 12"/><path d="M50 86A36 36 0 0 0 47.7 73.3" stroke-width="3"/><path d="M56 70A45 45 0 0 0 38.5 48.200" stroke-width="3" stroke-dasharray="2 6"/>`;
var planes=`<path d="M10 60L70 82L112 52L52 32Z" fill="${C.a}1f"/><path d="M34 14L34 74L88 90L88 30Z" fill="${C.a}1f"/><path d="M88 12L88 66L32 90L32 38Z" fill="${C.a}1f"/><circle cx="60" cy="57" r="5" fill="${C.a}"/>`;
var shear=`<path d="M8 86H44V50H8Z" ${G}/><path d="M26 86V50M8 68H44" ${G}/><path d="M50 60H62M57 54L63 60L57 66" stroke-width="2.500"/><path d="M66 86H98L114 34H82Z" fill="${C.a}1f"/><path d="M82 86L98 34M74 60H106" stroke-width="2"/>`;
var cross=`<path d="M50 72L108 62L78 88L20 98Z" ${G} transform="translate(0 -6)"/><path d="M50 66L108 56M50 66L20 92M50 66V12"/><path d="M44 20L50 11L56 20M99 52L108 56L100 63M22 82L20 92L30 91"/>`;
(function () {
  var L = SETTINGS.links, F = 'font-family="Barlow,\'Noto Sans TC\',\'PingFang TC\',\'Noto Sans CJK TC\',sans-serif"';
  function st(x, y, t, c, dx, dy) { return '<circle cx="' + x + '" cy="' + y + '" r="16" fill="#fff" stroke="' + c + '" stroke-width="8"/><text x="' + (x + (dx || 0)) + '" y="' + (y + (dy || -34)) + '" text-anchor="' + (dx ? "start" : "middle") + '" font-size="26" font-weight="900" fill="' + C.ink + '">' + t + "</text>"; }
  var wide = '<svg class="d" viewBox="0 0 1140 430" ' + F + ' role="img" aria-label="高一之後，高二選數學 A 或數學 B；數學 A 可接數學甲或數學乙，數學 B 可接數學乙或高三不修"><g fill="none" stroke-width="13" stroke-linecap="round" stroke-linejoin="round"><path d="M110 224H250C320 224 320 104 400 104H840" stroke="' + C.a + '"/><path d="M420 120H560C650 120 640 232 740 232H840" stroke="' + C.t + '"/><path d="M110 240H250C320 240 320 344 400 344H840" stroke="' + C.b + '"/><path d="M450 344H560C650 344 640 232 726 232" stroke="' + C.t + '" stroke-dasharray="2 22"/></g>' + st(110, 232, "高一數學", C.ink) + st(420, 112, "數學 A", C.a) + st(420, 344, "數學 B", C.b) + st(740, 104, "數學甲", C.a) + st(740, 232, "數學乙", C.t) + '<g font-size="21" font-weight="700" fill="' + C.ink + '"><text x="862" y="112">理工、資訊、醫藥、自然科學</text><text x="862" y="240">商管、經濟</text><text x="862" y="352">文史、藝術（高三可不修）</text></g><g font-size="18" fill="#56637A" text-anchor="middle"><text x="110" y="420">高一</text><text x="420" y="420">高二</text><text x="740" y="420">高三</text></g></svg>';
  var tall = '<svg class="m" width="340" viewBox="0 0 340 500" ' + F + ' aria-hidden="true"><g fill="none" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"><path d="M163 40V80C163 130 62 120 62 175V400" stroke="' + C.a + '"/><path d="M74 190V225C74 300 170 270 170 335V400" stroke="' + C.t + '"/><path d="M177 40V80C177 130 278 120 278 175V400" stroke="' + C.b + '"/><path d="M278 200V225C278 300 170 270 170 326" stroke="' + C.t + '" stroke-dasharray="1 19"/></g>' +
    st(170, 38, "高一數學", C.ink, 32, 9) + st(66, 175, "數 A", C.a, 26, 9) + st(278, 175, "數 B", C.b, -82, 9) + st(62, 335, "", C.a) + st(170, 335, "", C.t) + '<g font-size="22" font-weight="900" fill="' + C.ink + '"><text x="86" y="332">甲</text><text x="194" y="332">乙</text></g><g font-size="17" font-weight="700" fill="' + C.ink + '" text-anchor="middle"><text x="62" y="430">理工、資訊</text><text x="62" y="453">醫藥</text><text x="62" y="476">自然科學</text><text x="170" y="430">商管</text><text x="170" y="453">經濟</text><text x="278" y="430">文史、藝術</text><text x="278" y="453">高三可不修</text></g></svg>';
  var U = [["數學 A 才有", C.a, [[sumA, "和角公式", "兩個角加起來，正弦值怎麼算"], [planes, "三元一次方程組", "三個平面，會不會剛好交在一點"], [shear, "線性變換", "用矩陣把圖形旋轉、拉斜"], [cross, "空間向量與外積", "找出同時垂直兩個方向的那一個"]], "還有：正餘弦疊合、空間中的平面與直線方程式"],
    ["數學 B 才有", C.b, [[globe, "地球的經緯線", "用數學說清楚你在地球的哪裡"], [cone, "圓錐曲線", "斜斜切開圓錐，會切出什麼形狀"], [rail, "透視", "遠方的鐵軌為什麼會變窄"], [paper, "生活中的比例", "A4 紙對摺，形狀為什麼不變"]], "共同單元裡，生活應用的題材比較多"]];

  /* ---- 高二預告：只用高一學過的東西 ---- */
  var latP = '<svg viewBox="0 0 330 180" ' + F + '><circle cx="110" cy="92" r="80" fill="none" stroke="#A9B5C9" stroke-width="2.5"/><ellipse cx="110" cy="92" rx="80" ry="14" fill="none" stroke="' + C.ink + '" stroke-width="4"/><ellipse cx="110" cy="22.7" rx="40" ry="7" fill="none" stroke="' + C.b + '" stroke-width="5"/><g font-size="19" font-weight="700"><text x="202" y="99" fill="' + C.ink + '">赤道</text><text x="164" y="29" fill="' + C.b + '">北緯 60 度</text></g></svg>';
  var sinP = '<svg viewBox="0 0 330 180" ' + F + ' font-size="18" font-weight="700"><path d="M75 160H275M85 170V10" stroke="#A9B5C9" stroke-width="2.5"/><path d="M85 20A140 140 0 0 1 225 160" fill="none" stroke="#A9B5C9" stroke-width="2.5"/><path d="M85 160L206.2 90M85 160L184 61" stroke="' + C.ink + '" stroke-width="3"/><path d="M206.2 90V160M184 61V160" stroke="' + C.a + '" stroke-width="6"/><text x="214" y="88" fill="' + C.ink + '">30°</text><text x="190" y="54" fill="' + C.ink + '">45°</text></svg>';
  var turnP = '<svg viewBox="0 0 330 180"><path d="M15 90H315M165 5V175" stroke="#A9B5C9" stroke-width="2.5"/><path d="M190 80V20H232M190 48H222" fill="none" stroke="' + C.a + '" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  var pensP = '<svg viewBox="0 0 330 170"><path d="M40 110L190 60L300 105L150 160Z" fill="#EEF2F8"/><path d="M85 118L255 98" stroke="' + C.a + '" stroke-width="10" stroke-linecap="round"/><path d="M130 78L210 138" stroke="' + C.ink + '" stroke-width="10" stroke-linecap="round"/></svg>';
  var lampP = '<svg viewBox="0 0 330 170"><path d="M250 10V160" stroke="' + C.ink + '" stroke-width="6" stroke-linecap="round"/><path d="M74 118L250 26V104Z" fill="#F6D9C6"/><path d="M40 118l30 -16 14 26 -30 16z" fill="' + C.ink + '"/><text x="282" y="80" font-size="40" font-weight="700" text-anchor="middle" fill="' + C.b + '" font-family="Barlow">?</text></svg>';
  var a4P = '<svg viewBox="0 0 330 160" ' + F + ' font-size="19" font-weight="700"><rect x="30" y="22" width="164" height="116" fill="#fff" stroke="' + C.b + '" stroke-width="4"/><path d="M112 22V138" stroke="' + C.b + '" stroke-width="3" stroke-dasharray="7 6"/><rect x="226" y="22" width="82" height="116" fill="#F6D9C6" stroke="' + C.b + '" stroke-width="4"/><text x="58" y="86" fill="' + C.ink + '">A4</text><text x="254" y="86" fill="' + C.ink + '">A5</text></svg>';
  var V = [
    { k: "A", t: "sin 30°＋sin 45° 會等於 sin 75° 嗎？", p: sinP, o: ["會", "不會"], a: 1, e: "0.5＋0.707＝1.207，可是正弦值最大只有 1，不可能相等。那 sin 75° 該怎麼算？這就是高二的「和角公式」。" },
    { k: "B", t: "沿著北緯 60 度繞地球一圈，路程是赤道的幾分之幾？", p: latP, o: ["一半", "三分之一", "三分之二"], a: 0, e: "北緯 60 度那一圈，半徑是地球半徑乘以 cos 60°，剛好一半，所以路程也是一半。用角度算地球上的路，是數學 B 的「經緯線」。" },
    { k: "A", t: "把每個點 (x, y) 都搬到 (−y, x)，整張圖會怎樣？", p: turnP, o: ["左右翻面", "往左移", "逆時針轉 90 度"], a: 2, e: "拿幾個點試試看：(1, 0) 變成 (0, 1)，(0, 1) 變成 (−1, 0)，都轉了 90 度。一個規則就能搬動整張圖，這是「線性變換」。" },
    { k: "B", t: "手電筒正正照在牆上是圓形。斜一點照，會變成什麼形狀？", p: lampP, o: ["橢圓形", "還是圓形", "長方形"], a: 0, e: "手電筒的光像一個圓錐，牆就像一把刀，斜斜切過去會切出橢圓。再更斜，還會切出別的曲線。這是「圓錐曲線」。" },
    { k: "A", t: "桌上兩支筆交叉。通過交叉點、又同時和兩支筆垂直的直線，有幾條？", p: pensP, o: ["沒有", "一條", "無限多條"], a: 1, e: "只有一條，就是直直穿過桌面的那一條。知道兩支筆的方向，怎麼算出這條線的方向？這就是「外積」。" },
    { k: "B", t: "A4 紙對摺變成 A5，形狀一模一樣。A4 的長是寬的幾倍？", p: a4P, o: ["1.25 倍", "1.5 倍", "約 1.41 倍"], a: 2, e: "設寬是 1、長是 x。對摺後長是 1、寬是 x÷2，比例要一樣：x：1＝1：(x÷2)，所以 x²＝2，x＝√2，約 1.41。這是「生活中的比例」。" }];
  var seen = [], like = [];

  page("pick", band("數學怎麼選", "看路線、認識單元、試試預告，再做小測驗", C.ink) +
    '<div class="sec"><div class="w map"><h2>先看三條路線</h2>' + wide + tall + '<p class="mut">虛線：從數學 B 也可以接數學乙，選之前先和數學老師聊聊。高三的數學甲、數學乙都是選修。</p></div></div>' +
    '<div class="sec soft"><div class="w"><h2>兩科各自才有的單元</h2><p class="big" style="margin:4px 0 22px">這裡列出主要的差別。其他單元兩科大多都會學，深淺不同。</p><div class="two">' + U.map(function (u) { return '<div class="uc"><h3 style="background:' + u[1] + '">' + u[0] + "</h3>" + u[2].map(function (i) { return '<div class="ui">' + ic(i[0], u[1]) + "<div><b>" + i[1] + "</b><p>" + i[2] + "</p></div></div>"; }).join("") + "<p>" + u[3] + "</p></div>"; }).join("") + "</div></div></div>" +
    '<div class="sec"><div class="w"><h2>高二預告</h2><p class="big" style="margin:4px 0 22px">只用高一學過的東西，每題大約一分鐘。猜錯沒關係，看你想不想繼續追下去。</p><div class="two" id="pv"></div></div></div>' +
    '<div class="sec quiz" id="quiz"><div class="w"><h2>小測驗：我比較適合哪一科？</h2><div id="qz" aria-live="polite"></div></div></div>' +
    '<div class="sec end"><div class="w two"><div class="card"><h2>想讀的系看哪一科？</h2><p class="big" style="margin:6px 0 18px">用招聯會的查詢系統，看校系採計哪一科數學。最後以當年度招生簡章為準。</p><a class="btn" ' + ext(L.mathsys) + '>查校系採計</a></div><div class="card"><h2>學校怎麼開課？</h2><p class="big" style="margin:6px 0 18px">各班群實際開課，以教務處公告為準。</p><a class="btn" ' + ext(L.school) + ">到教務處選課資料</a></div></div></div>");

  function previews() {
    $("#pv").innerHTML = V.map(function (v, i) {
      var c = v.k === "A" ? C.a : C.b, s = seen[i];
      return '<div class="pv" style="color:' + c + '"><span class="k">數學 ' + v.k + " 預告</span><h3>" + v.t + "</h3>" + (v.p || "") + '<div class="row">' + v.o.map(function (o, j) { return '<button class="ob" data-i="' + i + '" data-j="' + j + '" aria-pressed="' + (s === j) + '" style="' + (s === j ? "background:" + c + ";border-color:" + c : "") + '">' + o + "</button>"; }).join("") + "</div>" +
        (s === undefined ? "" : '<div class="ans"><b>' + (s === v.a ? "猜對了。" : "答案是「" + v.o[v.a] + "」。") + "</b>" + v.e + '</div><p class="c"><b>這種問題，想繼續追下去嗎？</b></p><div class="row">' + ["想", "還好"].map(function (t, j) { var on = like[i] === 1 - j; return '<button class="ob" data-l="' + i + '" data-v="' + (1 - j) + '" aria-pressed="' + on + '" style="' + (on ? "background:" + c + ";border-color:" + c : "") + '">' + t + "</button>"; }).join("") + "</div>") + "</div>";
    }).join("");
    $all("[data-j]").forEach(function (b) { b.onclick = function () { seen[+b.getAttribute("data-i")] = +b.getAttribute("data-j"); previews(); }; });
    $all("[data-l]").forEach(function (b) { b.onclick = function () { like[+b.getAttribute("data-l")] = +b.getAttribute("data-v"); previews(); }; });
  }

  /* ---- 小測驗 ----
     每個選項：[文字, 分數]。正分偏數學 A，負分偏數學 B。
     校系採計（第 2 題）優先於其他題目。題目和分數都可以直接改這裡。 */
  var Q = [
    { t: "你想讀哪個方向？", o: [["理工、資訊", 3], ["數學、物理、化學等自然科學", 3], ["醫藥、衛生、生命科學", 2], ["商管、經濟", 1], ["法律、政治、社會、教育", -1], ["文史、外語", -2], ["藝術、設計", -2], ["還沒想好", 0]] },
    { t: "你想讀的校系，採計哪一科數學？", o: [["數學 A", 0], ["數學 B", 0], ["A、B 都可以", 0], ["不看數學", 0], ["還沒查", 0], ["還沒有目標", 0]], link: 1 },
    { t: "三題數學 A 預告，你想繼續追的有幾題？", o: [["0 題", 0], ["1 題", 1], ["2 題", 2], ["3 題", 3]], auto: "A" },
    { t: "三題數學 B 預告，你想繼續追的有幾題？", o: [["0 題", 0], ["1 題", -1], ["2 題", -2], ["3 題", -3]], auto: "B" },
    { t: "學到一個新公式，你比較想先知道什麼？", o: [["它是怎麼證明出來的", 1], ["它可以用在哪裡", -1], ["兩個都想", 0]] },
    { t: "看到一個立體圖形，你會先想什麼？", o: [["裡面的角度和距離怎麼算", 1], ["建築、地圖、設計怎麼用到它", -1], ["都還好", 0]] },
    { t: "高三還想繼續修數學嗎？", o: [["想", 1], ["不想", -1], ["還不確定", 0]] },
    { t: "數學 A 的內容比較多，也比較抽象。你的想法是？", o: [["我願意多花時間", 2], ["我想把時間留給其他科", -2], ["還不確定", 0]] }];
  var an = [], at = -1;
  function pre(k) { var idx = V.map(function (v, i) { return i; }).filter(function (i) { return V[i].k === k; }); return idx.every(function (i) { return like[i] !== undefined; }) ? idx.reduce(function (a, i) { return a + like[i]; }, 0) : undefined; }
  function judge() {
    var s = Q.reduce(function (a, q, i) { return a + q.o[an[i]][1]; }, 0), dir = an[0], sch = an[1], why = [], r, stem = dir <= 2;
    var likeA = an[2], likeB = an[3];
    var open = sch >= 4; /* 校系還沒查，或還沒有目標 */
    if (sch === 0) r = "A"; else if (sch === 1) r = "B"; else r = s >= 3 ? "A" : stem ? (open ? "S" : "E") : s <= -3 ? "B" : "E";
    if (sch === 0) why.push("你想讀的校系採計數學 A，這一點最重要"); if (sch === 1) why.push("你想讀的校系採計數學 B，這一點最重要");
    if (sch === 2) why.push("你想讀的校系，A、B 都可以"); if (sch === 3) why.push("你想讀的校系不看數學");
    if (dir !== 7) why.push("你想讀的方向是「" + Q[0].o[dir][0] + "」" + (dir === 2 ? "，各系看的科目差很多，醫學系等常看數學 A" : stem ? "，這些系常會看數學 A" : dir === 3 ? "，商管各系看的科目不一樣，要逐一查" : ""));
    if (likeA !== likeB) why.push("預告題裡，你比較想追數學 " + (likeA > likeB ? "A" : "B") + " 的問題"); else if (likeA) why.push("兩科的預告，你都有想追的問題");
    if (an[7] === 0) why.push("你願意多花時間在數學上"); if (an[7] === 1) why.push("你想把時間留給其他科");
    var tip = [];
    if ((r === "A" && (sch === 0 || (stem && open)) || r === "S") && likeB > likeA) tip.push("你比較喜歡數學 B 的問題，可是你的目標常需要數學 A。先確認目標，再想想怎麼準備。");
    if (r === "A" && an[7] === 1) tip.push("數學 A 的內容比較多。你想把時間留給其他科，選之前先想好怎麼安排。");
    if (r === "B" && stem) tip.push("你的方向常會看數學 A，但你填的校系採計數學 B。請再查一次，也看看其他想讀的系。");
    if (r === "B" && !stem && likeA > likeB) tip.push("你對數學 A 的問題也有興趣，可以把這一點也告訴老師。");
    if (sch === 4) tip.push("校系採計還沒查。查了之後，結果可能會改變。");
    if (sch === 5 || dir === 7) tip.push("還沒有目標的話，記得：數學 A 之後，數甲、數乙都能接；數學 B 之後，課綱規劃的是接數乙。有了想讀的系，再查一次採計科目。");
    return { r: r, why: why, tip: tip };
  }
  function quiz() {
    var el = $("#qz"), i = at;
    if (i < 0) {
      el.innerHTML = '<div class="note go"><div><h3>開始之前，請先看這段</h3><p class="big">本頁內容和測驗結果僅供參考，不能代替選課決定。每個人的情況不同，選課前請到數學科辦公室，和老師聊聊會更準確。</p></div><button class="btn">我知道了，開始測驗</button></div>';
      $("button", el).onclick = function () { at = 0; an = []; quiz(); }; return;
    }
    if (i >= Q.length) {
      var j = judge(), h = { A: ["比較偏向數學 A", C.a], B: ["比較偏向數學 B", C.b], S: ["你的方向常看數學 A，先查校系", C.t], E: [an[1] === 2 || an[1] === 3 ? "兩邊都可以，照興趣和時間選" : "兩邊都可以，先查校系", C.t] }[j.r];
      el.innerHTML = '<div class="res"><header style="background:' + h[1] + '">你的傾向<b>' + h[0] + "</b></header><div><h3>為什麼這樣建議</h3><ul>" + (j.why.length ? j.why : ["你的答案沒有明顯偏向哪一邊"]).map(function (w) { return "<li>" + w + "</li>"; }).join("") + "</ul>" + j.tip.map(function (t) { return '<p style="margin-bottom:12px">' + t + "</p>"; }).join("") + '<p class="note" style="margin-bottom:18px">這是傾向，不是決定。帶著這個結果，到數學科辦公室和老師聊聊。</p><div class="row"><a class="btn" ' + ext(L.mathsys) + '>查校系採計</a><button class="btn o" id="again">重做一次</button></div></div></div>';
      $("#again").onclick = function () { at = -1; quiz(); }; return;
    }
    var q = Q[i]; if (q.auto && an[i] === undefined) an[i] = pre(q.auto);
    el.innerHTML = '<div class="qz"><div class="pg">' + Q.map(function (_, k) { return "<i" + (k <= i ? ' class="on"' : "") + "></i>"; }).join("") + '</div><b class="mut">第 ' + (i + 1) + " 題，共 " + Q.length + " 題</b><h3>" + q.t + "</h3>" + q.o.map(function (o, k) { return '<button class="qo" data-k="' + k + '" aria-pressed="' + (an[i] === k) + '">' + o[0] + "</button>"; }).join("") +
      (q.link ? '<p style="margin:8px 0 0"><a ' + ext(L.mathsys) + ">現在去招聯會查</a>（會開新分頁）</p>" : "") + (q.auto && pre(q.auto) !== undefined ? '<p class="mut">已經照你剛才的回答選好，可以改。</p>' : "") + '<div class="row" style="margin-top:14px">' + '<button class="btn o" id="bk">' + (i ? "上一題" : "回說明") + "</button>" + (an[i] !== undefined ? '<button class="btn" id="nx">下一題</button>' : "") + "</div></div>";
    $all("[data-k]", el).forEach(function (b) { b.onclick = function () { an[i] = +b.getAttribute("data-k"); at++; quiz(); }; });
    $("#bk").onclick = function () { at--; quiz(); }; var n = $("#nx"); if (n) n.onclick = function () { at++; quiz(); };
  }
  previews(); quiz();
})();
