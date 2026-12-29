(function () {
  "use strict";

  var W = 1280, H = 720, DUR = 30000;

  var COL = {
    bg: "#070b14", panel: "#101a2c", text: "#eef3ff", muted: "#8ea2c4",
    accent: "#5fe3c0", accent2: "#f5c26b", line: "#22314f", dark: "#0b1526"
  };

  var CHAPTERS = [
    { id: "s1", name: "开场", start: 0, end: 4500, headline: "LUMEN", sub: "把影院装进口袋" },
    { id: "s2", name: "产品亮相", start: 4500, end: 11000, headline: "LUMEN ONE", sub: "口袋里的 1080P 影院" },
    { id: "s3", name: "激光光源", start: 11000, end: 19000, headline: "1080P 激光光源", sub: "420 ANSI 流明 · 30000 小时" },
    { id: "s4", name: "自动对焦与梯形校正", start: 19000, end: 25000, headline: "自动对焦 · 自动梯形校正", sub: "0.8 秒完成画面校正" },
    { id: "s5", name: "参数与售价", start: 25000, end: 30000, headline: "LUMEN ONE", sub: "¥2,499 · 现已开售" }
  ];

  var cv = document.getElementById("cv");
  var ctx = cv.getContext("2d");

  // ---------- math helpers ----------
  function clamp01(x) { return x < 0 ? 0 : (x > 1 ? 1 : x); }
  function seg(t, a, b) { return clamp01((t - a) / (b - a)); }
  function lerp(a, b, p) { return a + (b - a) * p; }
  function easeOutCubic(x) { x = clamp01(x); return 1 - Math.pow(1 - x, 3); }
  function easeInOutCubic(x) {
    x = clamp01(x);
    return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
  }
  function rgba(hex, a) {
    var h = hex.replace("#", "");
    var r = parseInt(h.substr(0, 2), 16), g = parseInt(h.substr(2, 2), 16), b = parseInt(h.substr(4, 2), 16);
    return "rgba(" + r + "," + g + "," + b + "," + a + ")";
  }
  function sceneIndexAt(t) {
    for (var i = 0; i < CHAPTERS.length; i++) if (t < CHAPTERS[i].end) return i;
    return CHAPTERS.length - 1;
  }
  function sceneAt(t) { return CHAPTERS[sceneIndexAt(t)]; }

  function roundRect(x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  function text(str, x, y, size, weight, color, alpha, align, spacing) {
    ctx.save();
    ctx.globalAlpha = clamp01(alpha);
    ctx.fillStyle = color;
    ctx.textAlign = align || "left";
    ctx.textBaseline = "alphabetic";
    ctx.font = weight + " " + size + "px 'Microsoft YaHei', 'PingFang SC', system-ui, sans-serif";
    if (spacing && "letterSpacing" in ctx) ctx.letterSpacing = spacing + "px";
    ctx.fillText(str, x, y);
    ctx.restore();
  }

  function sceneTag(idx, t) {
    text("0" + (idx + 1) + " / 05", 1200, 64, 16, "400", COL.muted, 0.9, "right");
  }

  // ---------- scene 1: brand opening ----------
  function drawS1(t) {
    var g = easeOutCubic(seg(t, 0, 1200));
    ctx.save();
    ctx.strokeStyle = rgba(COL.line, 0.9 * g);
    ctx.lineWidth = 1;
    for (var x = 80; x < W; x += 80) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke(); }
    for (var y = 80; y < H; y += 80) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }
    ctx.restore();

    var letters = ["L", "U", "M", "E", "N"];
    for (var i = 0; i < 5; i++) {
      var lp = easeOutCubic(seg(t, 300 + i * 110, 900 + i * 110));
      if (lp > 0) {
        var lx = 640 + (i - 2) * 92;
        text(letters[i], lx, 350 + (1 - lp) * 26, 116, "700", COL.text, lp, "center");
      }
    }
    var ul = easeOutCubic(seg(t, 1500, 2300));
    if (ul > 0) {
      ctx.save();
      ctx.strokeStyle = COL.accent;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(640 - 120 * ul, 398);
      ctx.lineTo(640 + 120 * ul, 398);
      ctx.stroke();
      ctx.restore();
    }
    text("把影院装进口袋", 640, 462, 34, "400", COL.text, easeOutCubic(seg(t, 1900, 2800)) * 0.92, "center");
    text("2026 NEW PRODUCT FILM · 30 s", 640, 640, 15, "400", COL.muted, easeOutCubic(seg(t, 2800, 3600)), "center");
  }

  // ---------- scene 2: product reveal ----------
  function drawS2(t) {
    sceneTag(1, t);
    var a1 = easeOutCubic(seg(t, 4700, 5600));
    text("LUMEN ONE", 96, 238, 20, "700", COL.accent, a1, "left", 3);
    text("口袋里的", 96, 318, 54, "700", COL.text, easeOutCubic(seg(t, 4800, 5700)), "left");
    text("1080P 影院", 96, 388, 54, "700", COL.text, easeOutCubic(seg(t, 4950, 5850)), "left");
    ctx.save();
    ctx.strokeStyle = rgba(COL.line, 1);
    ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(96, 420); ctx.lineTo(520, 420); ctx.stroke();
    ctx.restore();

    var rows = [["420 g 轻量机身", 5600], ["75 mm 口袋尺寸", 6100], ["USB-C 供电", 6600]];
    for (var r = 0; r < rows.length; r++) {
      var p = easeOutCubic(seg(t, rows[r][1], rows[r][1] + 600));
      if (p > 0) {
        ctx.save();
        ctx.globalAlpha = p;
        ctx.fillStyle = COL.accent2;
        ctx.beginPath();
        ctx.arc(102, 470 + r * 50 + (1 - p) * 8, 4, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
        text(rows[r][0], 120, 477 + r * 50 + (1 - p) * 8, 24, "400", COL.text, p, "left");
      }
    }

    // product silhouette (slides in from right)
    var sl = easeOutCubic(seg(t, 4500, 5500));
    var off = (1 - sl) * 180;
    ctx.save();
    ctx.globalAlpha = sl;
    // light cone
    var pulse = 0.10 + 0.05 * Math.sin(t / 500);
    ctx.fillStyle = rgba(COL.accent, pulse);
    ctx.beginPath();
    ctx.moveTo(1122 + off, 312);
    ctx.lineTo(W, 232);
    ctx.lineTo(W, 448);
    ctx.lineTo(1122 + off, 368);
    ctx.closePath();
    ctx.fill();
    // body
    ctx.fillStyle = COL.panel;
    ctx.strokeStyle = COL.line;
    ctx.lineWidth = 2;
    roundRect(742 + off, 258, 310, 164, 26);
    ctx.fill();
    ctx.stroke();
    // accent rim
    ctx.strokeStyle = rgba(COL.accent, 0.55);
    ctx.lineWidth = 1.5;
    roundRect(742 + off, 258, 310, 164, 26);
    ctx.stroke();
    // lens
    ctx.fillStyle = COL.dark;
    ctx.beginPath(); ctx.arc(1090 + off, 340, 46, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = COL.accent;
    ctx.lineWidth = 6;
    ctx.beginPath(); ctx.arc(1090 + off, 340, 46, 0, Math.PI * 2); ctx.stroke();
    ctx.strokeStyle = rgba(COL.accent, 0.35);
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(1090 + off, 340, 30, 0, Math.PI * 2); ctx.stroke();
    ctx.fillStyle = rgba(COL.accent, 0.7);
    ctx.beginPath(); ctx.arc(1076 + off, 326, 6, 0, Math.PI * 2); ctx.fill();
    // base shadow
    ctx.fillStyle = "rgba(0,0,0,0.35)";
    ctx.beginPath(); ctx.ellipse(900 + off, 448, 180, 14, 0, 0, Math.PI * 2); ctx.fill();
    ctx.restore();

    // callout pills
    var p1 = easeOutCubic(seg(t, 6000, 6700));
    if (p1 > 0) {
      ctx.save();
      ctx.globalAlpha = p1;
      ctx.fillStyle = rgba(COL.panel, 0.95);
      ctx.strokeStyle = COL.line;
      ctx.lineWidth = 1;
      roundRect(640, 520, 150, 40, 20); ctx.fill(); ctx.stroke();
      ctx.restore();
      text("75 mm", 715, 546, 18, "700", COL.accent, p1, "center");
    }
    var p2 = easeOutCubic(seg(t, 6500, 7200));
    if (p2 > 0) {
      ctx.save();
      ctx.globalAlpha = p2;
      ctx.fillStyle = rgba(COL.panel, 0.95);
      ctx.strokeStyle = COL.line;
      ctx.lineWidth = 1;
      roundRect(820, 520, 150, 40, 20); ctx.fill(); ctx.stroke();
      ctx.restore();
      text("420 g", 895, 546, 18, "700", COL.accent2, p2, "center");
    }
  }

  // ---------- scene 3: laser light source ----------
  function drawS3(t) {
    sceneTag(2, t);
    var glow = easeOutCubic(seg(t, 11000, 12200));
    ctx.save();
    var grad = ctx.createRadialGradient(640, 400, 40, 640, 400, 720);
    grad.addColorStop(0, rgba(COL.accent, 0.30 * glow));
    grad.addColorStop(0.5, rgba(COL.accent, 0.08 * glow));
    grad.addColorStop(1, rgba(COL.accent, 0));
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, W, H);
    ctx.restore();

    var p1 = easeOutCubic(seg(t, 11200, 12300));
    text("1080P", 640, 330 + (1 - p1) * 30, 176, "700", COL.text, p1, "center");
    text("激光光源 · 420 ANSI 流明", 640, 410, 38, "400", COL.accent, easeOutCubic(seg(t, 12000, 13100)), "center");

    var chips = ["1080P 物理分辨率", "420 ANSI 流明", "30000 h 光源寿命"];
    for (var i = 0; i < 3; i++) {
      var cp = easeOutCubic(seg(t, 13300 + i * 450, 14000 + i * 450));
      if (cp > 0) {
        var cx = 320 + i * 320;
        ctx.save();
        ctx.globalAlpha = cp;
        ctx.fillStyle = rgba(COL.panel, 0.92);
        ctx.strokeStyle = COL.line;
        ctx.lineWidth = 1;
        roundRect(cx - 135, 500 + (1 - cp) * 12, 270, 52, 26);
        ctx.fill(); ctx.stroke();
        ctx.restore();
        text(chips[i], cx, 533 + (1 - cp) * 12, 21, "400", COL.text, cp, "center");
      }
    }
  }

  // ---------- scene 4: autofocus + keystone ----------
  function drawS4(t) {
    sceneTag(3, t);
    text("自动对焦 · 自动梯形校正", 640, 96, 42, "700", COL.text, easeOutCubic(seg(t, 19200, 20100)), "center");

    var q = easeInOutCubic(seg(t, 19800, 22400));
    var A = [lerp(250, 200, q), lerp(210, 190, q)];
    var B = [lerp(470, 480, q), lerp(170, 190, q)];
    var C = [lerp(470, 480, q), lerp(470, 470, q)];
    var D = [lerp(230, 200, q), lerp(500, 470, q)];
    function lerpPt(p, r, u) { return [lerp(p[0], r[0], u), lerp(p[1], r[1], u)]; }
    ctx.save();
    ctx.lineWidth = 1.5;
    for (var i = 0; i <= 4; i++) {
      var u = i / 4;
      var p1 = lerpPt(A, B, u), p2 = lerpPt(D, C, u);
      ctx.strokeStyle = rgba(COL.accent, 0.55);
      ctx.beginPath(); ctx.moveTo(p1[0], p1[1]); ctx.lineTo(p2[0], p2[1]); ctx.stroke();
      var p3 = lerpPt(A, D, u), p4 = lerpPt(B, C, u);
      ctx.beginPath(); ctx.moveTo(p3[0], p3[1]); ctx.lineTo(p4[0], p4[1]); ctx.stroke();
    }
    ctx.strokeStyle = COL.accent;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(A[0], A[1]); ctx.lineTo(B[0], B[1]); ctx.lineTo(C[0], C[1]); ctx.lineTo(D[0], D[1]);
    ctx.closePath(); ctx.stroke();
    ctx.restore();

    text(q < 0.5 ? "校正前" : "校正后", 340, 560, 20, "400", COL.muted, 1, "center");

    var rx = 640;
    text("自动对焦", rx, 330, 34, "700", COL.text, easeOutCubic(seg(t, 20300, 21200)), "left");
    text("自动梯形校正", rx, 386, 34, "700", COL.text, easeOutCubic(seg(t, 20800, 21700)), "left");
    var ok = easeOutCubic(seg(t, 21800, 22600));
    if (ok > 0) {
      ctx.save();
      ctx.globalAlpha = ok;
      ctx.strokeStyle = COL.accent;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(rx + 12, 444, 10, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(rx + 6, 444); ctx.lineTo(rx + 11, 449); ctx.lineTo(rx + 19, 438);
      ctx.stroke();
      ctx.restore();
      text("0.8 秒完成对焦与画面校正", rx + 34, 452, 24, "400", COL.accent, ok, "left");
    }
  }

  // ---------- scene 5: specs + price ----------
  function drawS5(t) {
    sceneTag(4, t);
    text("LUMEN ONE", 640, 150, 54, "700", COL.text, easeOutCubic(seg(t, 25000, 25900)), "center");
    text("参数与售价", 640, 196, 22, "400", COL.muted, easeOutCubic(seg(t, 25300, 26200)), "center");

    var cells = [
      ["1080P", "物理分辨率", 320, 280], ["420 ANSI", "流明", 960, 280],
      ["420 g", "机身重量 · 75 mm", 320, 380], ["2.5 h", "续航", 960, 380]
    ];
    for (var i = 0; i < cells.length; i++) {
      var cp = easeOutCubic(seg(t, 25500 + i * 220, 26300 + i * 220));
      if (cp > 0) {
        ctx.save();
        ctx.globalAlpha = cp;
        ctx.fillStyle = rgba(COL.panel, 0.9);
        ctx.strokeStyle = COL.line;
        ctx.lineWidth = 1;
        roundRect(cells[i][2] - 190, cells[i][3] - 52 + (1 - cp) * 10, 380, 88, 16);
        ctx.fill(); ctx.stroke();
        ctx.restore();
        text(cells[i][0], cells[i][2], cells[i][3] + (1 - cp) * 10, 36, "700", COL.text, cp, "center");
        text(cells[i][1], cells[i][2], cells[i][3] + 26 + (1 - cp) * 10, 16, "400", COL.muted, cp, "center");
      }
    }
    var pp = easeOutCubic(seg(t, 27000, 27900));
    text("¥2,499", 640, 580, 72, "700", COL.accent2, pp, "center");
    text("现已开售", 640, 636, 24, "400", COL.accent, easeOutCubic(seg(t, 27700, 28600)), "center", 4);
    text("LUMEN", 640, 682, 14, "400", COL.muted, easeOutCubic(seg(t, 28000, 28800)) * 0.8, "center", 6);
  }


  // ---------- art pass (deterministic, depends only on t) ----------
  function polish(idx, t) {
    // cinematic vignette
    var vg = ctx.createRadialGradient(640, 360, 300, 640, 360, 820);
    vg.addColorStop(0, "rgba(0,0,0,0)");
    vg.addColorStop(1, "rgba(0,0,0,0.44)");
    ctx.fillStyle = vg; ctx.fillRect(0, 0, W, H);
    // film slate: top-left label + bottom-right timecode
    text("LUMEN ONE · 2026 PRODUCT FILM", 64, 40, 11, "400", COL.muted, 0.62, "left", 2);
    var sec = t / 1000, mm = Math.floor(sec / 60), ss = sec - mm * 60;
    var tc = "00:" + (mm < 10 ? "0" : "") + mm + ":" + (ss < 10 ? "0" : "") + ss.toFixed(1) + " / 00:30.0";
    text(tc, 1216, 688, 11, "400", COL.muted, 0.62, "right", 1);

    if (idx === 0) {
      var ga = easeOutCubic(seg(t, 200, 1800));
      var gg = ctx.createRadialGradient(640, 320, 20, 640, 320, 500);
      gg.addColorStop(0, rgba(COL.accent, 0.14 * ga));
      gg.addColorStop(1, rgba(COL.accent, 0));
      ctx.fillStyle = gg; ctx.fillRect(0, 0, W, H);
      // corner crop marks
      ctx.save(); ctx.globalAlpha = 0.5 * ga; ctx.strokeStyle = COL.muted; ctx.lineWidth = 1.5;
      var m = 38, L = 18;
      [[m, m, 1, 1], [W - m, m, -1, 1], [m, H - m, 1, -1], [W - m, H - m, -1, -1]].forEach(function (c) {
        ctx.beginPath(); ctx.moveTo(c[0] + c[2] * L, c[1]); ctx.lineTo(c[0], c[1]); ctx.lineTo(c[0], c[1] + c[3] * L); ctx.stroke();
      });
      ctx.restore();
    } else if (idx === 1) {
      var sl = easeOutCubic(seg(t, 4500, 5500));
      var off = (1 - sl) * 180;
      if (sl > 0) {
        ctx.save(); ctx.globalAlpha = sl * 0.95;
        ctx.strokeStyle = "rgba(238,243,255,0.18)"; ctx.lineWidth = 3; ctx.lineCap = "round";
        for (var k = 0; k < 5; k++) { var sx = 766 + off + k * 13; ctx.beginPath(); ctx.moveTo(sx, 292); ctx.lineTo(sx, 388); ctx.stroke(); }
        ctx.fillStyle = rgba(COL.text, 0.62); ctx.textAlign = "left";
        ctx.font = "700 15px 'Microsoft YaHei', system-ui, sans-serif"; ctx.fillText("LUMEN", 852 + off, 320);
        ctx.fillStyle = rgba(COL.muted, 0.85); ctx.font = "400 10px 'Microsoft YaHei', system-ui, sans-serif"; ctx.fillText("ONE · 1080P", 852 + off, 338);
        ctx.fillStyle = COL.accent2; ctx.beginPath(); ctx.arc(1004 + off, 392, 4, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = "rgba(255,255,255,0.32)"; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(1090 + off, 340, 36, Math.PI * 1.08, Math.PI * 1.42); ctx.stroke();
        ctx.restore();
      }
    } else if (idx === 2) {
      var gl = easeOutCubic(seg(t, 11200, 12400));
      if (gl > 0) {
        ctx.save(); ctx.globalAlpha = gl * 0.5;
        ctx.strokeStyle = rgba(COL.accent, 0.30); ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.arc(640, 300, 312, -0.34, 0.34); ctx.stroke();
        ctx.beginPath(); ctx.arc(640, 300, 312, Math.PI - 0.34, Math.PI + 0.34); ctx.stroke();
        ctx.beginPath(); ctx.arc(640, 300, 392, 0, Math.PI * 2); ctx.stroke();
        var oa = (t / 1500) % (Math.PI * 2);
        ctx.fillStyle = COL.accent2; ctx.beginPath(); ctx.arc(640 + 392 * Math.cos(oa), 300 + 392 * Math.sin(oa), 5, 0, Math.PI * 2); ctx.fill();
        ctx.globalAlpha = gl * 0.08; ctx.strokeStyle = COL.accent; ctx.lineWidth = 2;
        for (var r2 = 0; r2 < 16; r2++) {
          var an2 = r2 * Math.PI / 8 + 0.18;
          ctx.beginPath(); ctx.moveTo(640 + Math.cos(an2) * 400, 300 + Math.sin(an2) * 400);
          ctx.lineTo(640 + Math.cos(an2) * 700, 300 + Math.sin(an2) * 700); ctx.stroke();
        }
        ctx.restore();
      }
    } else if (idx === 3) {
      var a4 = easeOutCubic(seg(t, 19200, 20100));
      if (a4 > 0) {
        ctx.save(); ctx.globalAlpha = a4 * 0.9; ctx.strokeStyle = COL.accent2; ctx.lineWidth = 2; ctx.lineCap = "square";
        var L2 = 22;
        [[200, 190, 1, 1], [480, 190, -1, 1], [480, 470, -1, -1], [200, 470, 1, -1]].forEach(function (c) {
          ctx.beginPath(); ctx.moveTo(c[0] + c[2] * L2, c[1]); ctx.lineTo(c[0], c[1]); ctx.lineTo(c[0], c[1] + c[3] * L2); ctx.stroke();
        });
        ctx.strokeStyle = rgba(COL.muted, 0.55); ctx.lineWidth = 1;
        ctx.beginPath(); ctx.moveTo(340 - 16, 330); ctx.lineTo(340 + 16, 330); ctx.moveTo(340, 314); ctx.lineTo(340, 346); ctx.stroke();
        ctx.restore();
      }
    } else if (idx === 4) {
      var a5 = easeOutCubic(seg(t, 25200, 26000));
      if (a5 > 0) {
        ctx.save(); ctx.globalAlpha = a5;
        ctx.fillStyle = rgba(COL.accent2, 0.12); ctx.strokeStyle = rgba(COL.accent2, 0.55); ctx.lineWidth = 1;
        roundRect(640 - 72, 56, 144, 30, 15); ctx.fill(); ctx.stroke();
        ctx.restore();
        text("新品首发 · 2026", 640, 76, 13, "400", COL.accent2, a5, "center", 2);
      }
      var pp2 = easeOutCubic(seg(t, 27700, 28600));
      if (pp2 > 0) {
        ctx.save(); ctx.globalAlpha = pp2;
        ctx.strokeStyle = rgba(COL.accent, 0.65); ctx.lineWidth = 1.5;
        roundRect(640 - 112, 602, 224, 50, 25); ctx.stroke();
        ctx.restore();
      }
    }
  }

  var SCENES = [drawS1, drawS2, drawS3, drawS4, drawS5];

  function drawFrame(t) {
    t = Math.max(0, Math.min(DUR, t));
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.globalAlpha = 1;
    ctx.fillStyle = COL.bg;
    ctx.fillRect(0, 0, W, H);
    var idx = sceneIndexAt(t);
    var sc = CHAPTERS[idx];
    var fin = idx === 0 ? 1 : easeOutCubic(seg(t, sc.start, sc.start + 320));
    ctx.save();
    ctx.globalAlpha = fin;
    SCENES[idx](t);
    polish(idx, t);
    ctx.restore();
    var tail = easeOutCubic(seg(t, sc.end - 260, sc.end));
    if (tail > 0.001) {
      ctx.save();
      ctx.globalAlpha = tail;
      ctx.fillStyle = COL.bg;
      ctx.fillRect(0, 0, W, H);
      ctx.restore();
    }
    return idx;
  }

  // ---------- state / UI ----------
  var q = new URLSearchParams(location.search);
  var S = { t: 0, playing: false, speed: 1, clean: q.get("clean") === "1" };
  var freezeT = q.has("t") ? parseFloat(q.get("t")) : null;
  if (freezeT !== null && isFinite(freezeT)) { S.t = Math.max(0, Math.min(DUR, freezeT)); S.playing = false; }
  if (S.clean) document.body.classList.add("clean");

  function $(id) { return document.getElementById(id); }

  function chapterButton(label, i) {
    var li = document.createElement("li");
    var b = document.createElement("button");
    b.className = "chap";
    b.setAttribute("data-start", String(CHAPTERS[i].start));
    b.setAttribute("data-id", CHAPTERS[i].id);
    b.innerHTML = '<span class="no">0' + (i + 1) + '</span><span class="nm">' + CHAPTERS[i].name +
      '</span><span class="tm">' + (CHAPTERS[i].start / 1000).toFixed(1) + '–' + (CHAPTERS[i].end / 1000).toFixed(1) + ' s</span>';
    b.addEventListener("click", function () { setTime(CHAPTERS[i].start); });
    li.appendChild(b);
    return li;
  }

  function buildChapters() {
    var ol = $("chapterList");
    for (var i = 0; i < CHAPTERS.length; i++) ol.appendChild(chapterButton(CHAPTERS[i].name, i));
  }

  function updateChrome() {
    var idx = sceneIndexAt(S.t);
    $("timecode").textContent = (S.t / 1000).toFixed(2) + " / 30.00 s";
    $("scrub").value = String(Math.round(S.t));
    $("btn-play").textContent = S.playing ? "⏸ 暂停" : "▶ 播放";
    $("nowScene").textContent = CHAPTERS[idx].id.toUpperCase() + " · " + CHAPTERS[idx].name;
    var btns = document.querySelectorAll("#chapterList .chap");
    for (var i = 0; i < btns.length; i++) btns[i].classList.toggle("active", i === idx);
    var sp = document.querySelectorAll("#speedRow button");
    for (var j = 0; j < sp.length; j++) sp[j].classList.toggle("active", parseFloat(sp[j].getAttribute("data-speed")) === S.speed);
    syncDiag();
  }

  function frame() {
    drawFrame(S.t);
    updateChrome();
  }

  function setTime(t) {
    S.t = Math.max(0, Math.min(DUR, t));
    S.playing = false;
    last = 0;
    frame();
  }

  function togglePlay() {
    if (!S.playing && S.t >= DUR) S.t = 0;
    S.playing = !S.playing;
    last = 0;
    frame();
  }

  var last = 0;
  function tick(ts) {
    if (S.playing) {
      if (!last) last = ts;
      var dt = Math.min(120, ts - last);
      last = ts;
      S.t += dt * S.speed;
      if (S.t >= DUR) { S.t = DUR; S.playing = false; }
      drawFrame(S.t);
      updateChrome();
    } else {
      last = 0;
    }
    window.requestAnimationFrame(tick);
  }

  // ---------- wiring ----------
  $("btn-play").addEventListener("click", togglePlay);
  $("btn-reset").addEventListener("click", function () { setTime(0); });
  $("scrub").addEventListener("input", function () { setTime(parseFloat($("scrub").value) || 0); });
  Array.prototype.forEach.call(document.querySelectorAll("#speedRow button"), function (b) {
    b.addEventListener("click", function () { S.speed = parseFloat(b.getAttribute("data-speed")); updateChrome(); });
  });
  $("btn-export").addEventListener("click", function () {
    var url = cv.toDataURL("image/png");
    window.__app.lastExport = { t: S.t, len: url.length, head: url.slice(0, 30) };
    try {
      var a = document.createElement("a");
      a.href = url;
      a.download = "lumen-frame-" + String(Math.round(S.t)).padStart(5, "0") + ".png";
      document.body.appendChild(a); a.click(); a.remove();
    } catch (e) {}
    $("status").textContent = "已导出帧 t=" + Math.round(S.t) + " ms（PNG，" + url.length + " 字符）";
  });
  window.addEventListener("keydown", function (e) {
    var tag = (e.target && e.target.tagName) || "";
    if (tag === "INPUT" && e.target.type !== "range") return;
    if (e.code === "Space") { e.preventDefault(); togglePlay(); }
    else if (e.code === "ArrowLeft") { e.preventDefault(); setTime(S.t - 500); }
    else if (e.code === "ArrowRight") { e.preventDefault(); setTime(S.t + 500); }
  });

  function diag() {
    return {
      t: S.t, playing: S.playing, speed: S.speed, scene: sceneIndexAt(S.t), sceneId: CHAPTERS[sceneIndexAt(S.t)].id,
      clean: S.clean, scrollWidth: document.documentElement.scrollWidth, innerWidth: window.innerWidth,
      errors: window.__consoleErrors || 0
    };
  }
  function syncDiag() {
    if (q.get("diag") === "1" && $("diagFlag")) $("diagFlag").textContent = JSON.stringify(diag());
  }

  window.__app = {
    ready: true, W: W, H: H, DURATION: DUR,
    chapters: function () { return CHAPTERS.map(function (c) { return { id: c.id, name: c.name, start: c.start, end: c.end }; }); },
    sceneIndexAt: sceneIndexAt,
    sceneAt: function (t) { var c = sceneAt(t); return { id: c.id, name: c.name, start: c.start, end: c.end }; },
    easeOutCubic: easeOutCubic,
    easeInOutCubic: easeInOutCubic,
    state: function () { return { t: S.t, playing: S.playing, speed: S.speed, clean: S.clean }; },
    setTime: setTime,
    setSpeed: function (s) { S.speed = s; updateChrome(); },
    play: function () { if (!S.playing) togglePlay(); },
    pause: function () { if (S.playing) togglePlay(); },
    drawAt: function (t) { drawFrame(t); },
    pngAt: function (t) { drawFrame(t); return cv.toDataURL("image/png").length; },
    recordSupported: !!(window.MediaRecorder && cv.captureStream),
    diag: diag, lastExport: null
  };

  // ---------- boot ----------
  buildChapters();
  drawFrame(S.t);
  updateChrome();
  window.requestAnimationFrame(tick);
})();
