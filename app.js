(function () {
  "use strict";

  var OPTION_LABELS = ["完全不是", "不太像", "一般般", "有点像", "就是我"];

  var DIM_META = {
    CS: { left: "辅助 S", right: "C 核心", leftName: "辅助", rightName: "核心" },
    AD: { left: "苟 D",   right: "A 莽",   leftName: "苟",   rightName: "莽" },
    TI: { left: "独 I",   right: "T 团",   leftName: "独",   rightName: "团" },
    EL: { left: "稳 L",   right: "E 速",   leftName: "稳",   rightName: "速" },
  };

  /* ---- State ---- */
  var currentQ = 0;
  var answers = new Array(QUESTIONS.length).fill(null);
  var autoAdvanceTimer = null;

  /* ---- DOM refs ---- */
  var pageLanding  = document.getElementById("page-landing");
  var pageQuiz     = document.getElementById("page-quiz");
  var pageResults  = document.getElementById("page-results");

  var btnStart       = document.getElementById("btn-start");
  var btnBackLanding = document.getElementById("btn-back-landing");
  var btnPrev        = document.getElementById("btn-prev");
  var btnNext        = document.getElementById("btn-next");
  var btnSubmit      = document.getElementById("btn-submit");
  var btnRestart     = document.getElementById("btn-restart");
  var btnCopyText    = document.getElementById("btn-copy-text");
  var btnCopyLink    = document.getElementById("btn-copy-link");

  var progressText = document.getElementById("progress-text");
  var progressFill = document.getElementById("progress-fill");
  var questionNum  = document.getElementById("question-number");
  var questionText = document.getElementById("question-text");
  var optionsGroup = document.getElementById("options-group");

  var toastEl = document.getElementById("toast");

  /* ======== Page Navigation ======== */
  function showPage(id) {
    [pageLanding, pageQuiz, pageResults].forEach(function (p) {
      p.classList.remove("active");
    });
    document.getElementById("page-" + id).classList.add("active");
    window.scrollTo(0, 0);
  }

  /* ======== Quiz Rendering ======== */
  function renderQuestion() {
    var q = QUESTIONS[currentQ];
    questionNum.textContent = "Q" + (currentQ + 1) + " / " + QUESTIONS.length;
    questionText.textContent = q.text;
    progressText.textContent = (currentQ + 1) + " / " + QUESTIONS.length;
    progressFill.style.width = ((currentQ + 1) / QUESTIONS.length * 100) + "%";

    var card = document.getElementById("question-card");
    card.style.animation = "none";
    card.offsetHeight;
    card.style.animation = "";

    optionsGroup.innerHTML = "";
    for (var i = 0; i < 5; i++) {
      var btn = document.createElement("button");
      btn.className = "option-btn";
      btn.textContent = OPTION_LABELS[i];
      btn.dataset.value = i + 1;
      if (answers[currentQ] === i + 1) btn.classList.add("selected");
      btn.addEventListener("click", onOptionClick);
      optionsGroup.appendChild(btn);
    }

    btnPrev.disabled = currentQ === 0;
    updateNavButtons();
  }

  function updateNavButtons() {
    var isLast = currentQ === QUESTIONS.length - 1;
    var hasAnswer = answers[currentQ] !== null;

    btnNext.disabled = !hasAnswer;
    btnNext.style.display = isLast ? "none" : "";
    btnSubmit.style.display = isLast ? "" : "none";

    if (isLast) {
      var answered = allAnswered();
      btnSubmit.disabled = !answered;
      if (!answered) {
        var count = answers.filter(function (a) { return a === null; }).length;
        btnSubmit.textContent = "还有 " + count + " 题未答";
      } else {
        btnSubmit.textContent = "查看结果";
      }
    }
  }

  function allAnswered() {
    return answers.every(function (a) { return a !== null; });
  }

  function onOptionClick(e) {
    var val = parseInt(e.currentTarget.dataset.value, 10);
    var wasUnanswered = answers[currentQ] === null;
    answers[currentQ] = val;

    var btns = optionsGroup.querySelectorAll(".option-btn");
    btns.forEach(function (b) { b.classList.remove("selected"); });
    e.currentTarget.classList.add("selected");

    updateNavButtons();

    if (autoAdvanceTimer) {
      clearTimeout(autoAdvanceTimer);
      autoAdvanceTimer = null;
    }

    if (currentQ < QUESTIONS.length - 1) {
      autoAdvanceTimer = setTimeout(function () {
        autoAdvanceTimer = null;
        goNext();
      }, wasUnanswered ? 280 : 400);
    }
  }

  function goNext() {
    if (autoAdvanceTimer) { clearTimeout(autoAdvanceTimer); autoAdvanceTimer = null; }
    if (currentQ < QUESTIONS.length - 1) {
      currentQ++;
      renderQuestion();
    }
  }

  function goPrev() {
    if (autoAdvanceTimer) { clearTimeout(autoAdvanceTimer); autoAdvanceTimer = null; }
    if (currentQ > 0) {
      currentQ--;
      renderQuestion();
    }
  }

  /* ======== Scoring ======== */
  function calculateScores() {
    var scores = { CS: 0, AD: 0, TI: 0, EL: 0 };
    QUESTIONS.forEach(function (q, i) {
      var val = answers[i];
      if (val === null) return;
      if (q.reversed) val = 6 - val;
      scores[q.dimension] += val;
    });
    return scores;
  }

  function determineType(scores) {
    return (
      (scores.CS > 21 ? "C" : "S") +
      (scores.AD > 21 ? "A" : "D") +
      (scores.TI > 21 ? "T" : "I") +
      (scores.EL > 21 ? "E" : "L")
    );
  }

  function calculateMatch(scores) {
    var dims = ["CS", "AD", "TI", "EL"];
    var total = 0;
    dims.forEach(function (d) {
      total += Math.abs(scores[d] - 21) / 14;
    });
    var avg = total / 4;
    return Math.round(60 + avg * 39);
  }

  /* ======== Results Rendering ======== */
  function showResults(scores) {
    var typeCode = determineType(scores);
    var hero = HEROES[typeCode];
    if (!hero) {
      hero = HEROES["CDTL"];
      typeCode = "CDTL";
    }
    var match = calculateMatch(scores);

    document.getElementById("hero-portrait").src =
      HERO_CDN + "/" + hero.slug + ".png";
    document.getElementById("hero-portrait").alt = hero.hero;
    document.getElementById("result-type-code").textContent = typeCode;
    document.getElementById("result-hero-name").textContent =
      hero.hero + "（" + hero.cnName + "）";
    document.getElementById("result-hero-title").textContent = hero.title;
    document.getElementById("result-match").innerHTML =
      match + "%<span>匹配度</span>";
    document.getElementById("result-quote").textContent = "「" + hero.quote + "」";
    document.getElementById("result-description").textContent = hero.description;

    renderDimensionBars(scores);
    showPage("results");

    window._dbtiResult = { scores: scores, typeCode: typeCode, hero: hero, match: match };
  }

  function renderDimensionBars(scores) {
    var container = document.getElementById("dim-bars");
    container.innerHTML = "";
    var dims = ["CS", "AD", "TI", "EL"];

    dims.forEach(function (dim) {
      var raw = scores[dim];
      var pct = Math.round(((raw - 7) / 28) * 100);
      pct = Math.max(3, Math.min(97, pct));
      var meta = DIM_META[dim];
      var leftPct = 100 - pct;
      var dominant = pct >= 50 ? meta.rightName : meta.leftName;
      var dominantPct = pct >= 50 ? pct : leftPct;

      var row = document.createElement("div");
      row.className = "dim-bar-row";

      var labels = document.createElement("div");
      labels.className = "dim-bar-labels";
      labels.innerHTML =
        '<span class="dim-bar-label-left">' + meta.left + "</span>" +
        '<span class="dim-bar-label-right">' + meta.right + "</span>";

      var track = document.createElement("div");
      track.className = "dim-bar-track";

      var fillL = document.createElement("div");
      fillL.className = "dim-bar-fill-left";

      var fillR = document.createElement("div");
      fillR.className = "dim-bar-fill-right";

      var info = document.createElement("div");
      info.className = "dim-bar-percent";
      info.textContent = dominantPct + "% " + dominant;

      track.appendChild(fillL);
      track.appendChild(fillR);
      row.appendChild(labels);
      row.appendChild(track);
      row.appendChild(info);
      container.appendChild(row);

      requestAnimationFrame(function () {
        requestAnimationFrame(function () {
          fillL.style.width = leftPct + "%";
          fillR.style.width = pct + "%";
        });
      });
    });
  }

  /* ======== Share ======== */
  function buildShareText() {
    var r = window._dbtiResult;
    if (!r) return "";
    return (
      "【DBTI 刀塔人格测试】\n" +
      "我的 Dota 2 英雄人格是：" + r.typeCode + " — " +
      r.hero.hero + "（" + r.hero.cnName + "）\n" +
      "「" + r.hero.title + "」\n" +
      "匹配度：" + r.match + "%\n\n" +
      "「" + r.hero.quote + "」\n\n" +
      "快来测测你是哪个英雄 → " + location.origin + location.pathname
    );
  }

  function buildShareLink() {
    var r = window._dbtiResult;
    if (!r) return location.href;
    var s = r.scores;
    return (
      location.origin +
      location.pathname +
      "#r=" + s.CS + "," + s.AD + "," + s.TI + "," + s.EL
    );
  }

  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    setTimeout(function () {
      toastEl.classList.remove("show");
    }, 2000);
  }

  function copyToClipboard(text, successMsg) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () {
        showToast(successMsg);
      });
    } else {
      var ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.left = "-9999px";
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand("copy");
        showToast(successMsg);
      } catch (e) {
        showToast("复制失败，请手动复制");
      }
      document.body.removeChild(ta);
    }
  }

  /* ======== URL Hash ======== */
  function checkUrlHash() {
    var hash = location.hash;
    if (!hash || hash.indexOf("#r=") !== 0) return false;
    var parts = hash.slice(3).split(",");
    if (parts.length !== 4) return false;

    var scores = {
      CS: parseInt(parts[0], 10),
      AD: parseInt(parts[1], 10),
      TI: parseInt(parts[2], 10),
      EL: parseInt(parts[3], 10),
    };

    var valid = ["CS", "AD", "TI", "EL"].every(function (d) {
      return !isNaN(scores[d]) && scores[d] >= 7 && scores[d] <= 35;
    });
    if (!valid) return false;

    document.getElementById("results-tagline").textContent =
      "这位刀友的 Dota 2 人格是……";
    showResults(scores);
    return true;
  }

  /* ======== Reset ======== */
  function resetQuiz() {
    currentQ = 0;
    answers = new Array(QUESTIONS.length).fill(null);
    history.replaceState(null, "", location.pathname);
    document.getElementById("results-tagline").textContent =
      "你的 Dota 2 人格是……";
    showPage("landing");
  }

  /* ======== Init ======== */
  function init() {
    btnStart.addEventListener("click", function () {
      showPage("quiz");
      renderQuestion();
    });
    btnBackLanding.addEventListener("click", function () {
      showPage("landing");
    });
    btnPrev.addEventListener("click", goPrev);
    btnNext.addEventListener("click", goNext);
    btnSubmit.addEventListener("click", function () {
      if (!allAnswered()) {
        var unanswered = [];
        answers.forEach(function (a, i) { if (a === null) unanswered.push(i + 1); });
        showToast("还有第 " + unanswered.slice(0, 3).join("、") + " 题没答完！");
        return;
      }
      btnSubmit.disabled = true;
      btnSubmit.textContent = "正在匹配英雄...";
      setTimeout(function () {
        var scores = calculateScores();
        history.replaceState(null, "", "#r=" + scores.CS + "," + scores.AD + "," + scores.TI + "," + scores.EL);
        showResults(scores);
        btnSubmit.textContent = "查看结果";
        btnSubmit.disabled = false;
      }, 350);
    });
    btnRestart.addEventListener("click", resetQuiz);
    btnCopyText.addEventListener("click", function () {
      copyToClipboard(buildShareText(), "结果文案已复制!");
    });
    btnCopyLink.addEventListener("click", function () {
      copyToClipboard(buildShareLink(), "分享链接已复制!");
    });

    document.addEventListener("keydown", function (e) {
      if (!pageQuiz.classList.contains("active")) return;
      var key = e.key;
      if (key >= "1" && key <= "5") {
        var idx = parseInt(key, 10) - 1;
        var btns = optionsGroup.querySelectorAll(".option-btn");
        if (btns[idx]) btns[idx].click();
      } else if (key === "ArrowLeft" || key === "ArrowUp") {
        e.preventDefault();
        goPrev();
      } else if (key === "ArrowRight" || key === "ArrowDown") {
        e.preventDefault();
        if (answers[currentQ] !== null) goNext();
      }
    });

    checkUrlHash();
  }

  init();
})();
