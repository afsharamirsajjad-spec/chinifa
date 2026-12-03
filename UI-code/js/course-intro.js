/* ============================================================
   course-intro.js — بخش معرفی دوره پیش از شروع درس اول HSK 1
   课程介绍 · Course Introduction (3 صفحه + صفحه شروع یادگیری)
   ============================================================ */
!function(window) {
  "use strict";

  var ESC = function(s) { return window.UI ? UI.esc(s) : String(s || ""); };
  var ACT = function(a, p) { return window.UI ? UI.act(a, p) : ""; };
  var ICON = function(n, sz) { return window.UI ? UI.icon(n, sz) : ""; };
  var ASSET = function(p) { return (window.CC && CC.asset) ? CC.asset(p) : p; };

  var CHARACTERS = [
    // گروه اول: شخصیت‌های خارج از کشور (海外场景)
    {
      id: "wangyifei",
      group: "abroad",
      groupZh: "海外场景",
      groupFa: "شخصیت‌های خارج از کشور",
      zh: "王一飞",
      py: "Wáng Yīfēi",
      roleFa: "معلم زبان چینی",
      descFa: "معلم زن زبان چینی، اهل پکن، حدود ۳۰ ساله.",
      img: "art/cast/lilaoshi.webp"
    },
    {
      id: "baijiayue",
      group: "abroad",
      groupZh: "海外场景",
      groupFa: "شخصیت‌های خارج از کشور",
      zh: "白家月",
      py: "Bái Jiāyuè",
      roleFa: "دانشجوی فرانسوی",
      descFa: "دانشجوی فرانسوی، حدود ۲۰ ساله، شاگرد کلاس وانگ ییفِی.",
      img: "art/cast/anna.webp"
    },
    {
      id: "anni",
      group: "abroad",
      groupZh: "海外场景",
      groupFa: "شخصیت‌های خارج از کشور",
      zh: "安妮",
      py: "Ānnī",
      roleFa: "دانشجوی کانادایی",
      descFa: "دانشجوی کانادایی، حدود ۲۰ ساله، شاگرد کلاس وانگ ییفِی.",
      img: "art/cast/xiaozhou.webp"
    },
    {
      id: "chentianzhong",
      group: "abroad",
      groupZh: "海外场景",
      groupFa: "شخصیت‌های خارج از کشور",
      zh: "陈天中",
      py: "Chén Tiānzhōng",
      roleFa: "دانشجوی تایلندی",
      descFa: "دانشجوی تایلندی، حدود ۲۰ ساله، شاگرد کلاس وانگ ییفِی.",
      img: "art/cast/jack.webp"
    },
    {
      id: "liwen",
      group: "abroad",
      groupZh: "海外场景",
      groupFa: "شخصیت‌های خارج از کشور",
      zh: "李文",
      py: "Lǐ Wén",
      roleFa: "دانشجوی پزشکی",
      descFa: "دانشجوی پزشکی چینی در خارج از کشور و دوست دانشجویان دیگر.",
      img: "art/cast/liqiang.webp"
    },
    // گروه دوم: شخصیت‌های داخل چین (中国国内场景)
    {
      id: "wangyixue",
      group: "china",
      groupZh: "中国国内场景",
      groupFa: "شخصیت‌های داخل چین",
      zh: "王一雪",
      py: "Wáng Yīxuě",
      roleFa: "کارمند شرکت چندملیتی",
      descFa: "زن اهل پکن، کارمند دفتری یک شرکت چندملیتی و دخترعموی وانگ ییفِی.",
      img: "art/cast/xiaoyu.webp"
    },
    {
      id: "liuming",
      group: "china",
      groupZh: "中国国内场景",
      groupFa: "شخصیت‌های داخل چین",
      zh: "刘明",
      py: "Liú Míng",
      roleFa: "پزشک",
      descFa: "مرد اهل پکن، پزشک و همسر وانگ ییشوئه.",
      img: "art/cast/chenyisheng.webp"
    },
    {
      id: "liuxiaoxue",
      group: "china",
      groupZh: "中国国内场景",
      groupFa: "شخصیت‌های داخل چین",
      zh: "刘小雪",
      py: "Liú Xiǎoxuě",
      roleFa: "دانش‌آموز دبستانی",
      descFa: "دختر ۱۲ ساله خانواده و دانش‌آموز دبستانی.",
      img: "art/intro/char-liuxiaoxue.jpg"
    },
    {
      id: "liuxiaoming",
      group: "china",
      groupZh: "中国国内场景",
      groupFa: "شخصیت‌های داخل چین",
      zh: "刘小明",
      py: "Liú Xiǎomíng",
      roleFa: "دانش‌آموز مهدکودک",
      descFa: "پسر ۵ ساله خانواده و دانش‌آموز مهدکودک.",
      img: "art/intro/char-liuxiaoming.jpg"
    },
    {
      id: "yangtongle",
      group: "china",
      groupZh: "中国国内场景",
      groupFa: "شخصیت‌های داخل چین",
      zh: "杨同乐",
      py: "Yáng Tónglè",
      roleFa: "همکار وانگ ییشوئه",
      descFa: "مرد اهل شانگهای و همکار وانگ ییشوئه.",
      img: "art/cast/wangming.webp"
    }
  ];

  var AI_LINES = [
    {
      zh: "你好！我是AI小语，很高兴认识你！",
      py: "Nǐ hǎo! Wǒ shì AI Xiǎoyǔ, hěn gāoxìng rènshi nǐ!",
      fa: "سلام! من شیائویو هستم، از آشنایی با تو خوشحالم!"
    },
    {
      zh: "从今天开始，我会陪你一起学习中文。",
      py: "Cóng jīntiān kāishǐ, wǒ huì péi nǐ yìqǐ xuéxí Zhōngwén.",
      fa: "از امروز همراه تو زبان چینی را یاد می‌گیرم."
    },
    {
      zh: "遇到困难的时候，别担心，我会帮助你！",
      py: "Yùdào kùnnan de shíhou, bié dānxīn, wǒ huì bāngzhù nǐ!",
      fa: "وقتی با مشکلی روبه‌رو شدی، نگران نباش، من به تو کمک می‌کنم!"
    },
    {
      zh: "让我们一起开始中文学习之旅吧！",
      py: "Ràng wǒmen yìqǐ kāishǐ Zhōngwén xuéxí zhīlǚ ba!",
      fa: "بیا سفر یادگیری زبان چینی را با هم شروع کنیم!"
    }
  ];

  var state = {
    step: 0,
    totalSteps: 4,
    aiActiveIdx: 0,
    aiSpeakingIdx: -1,
    afterLesson: true
  };

  var _ciAudio = null;
  var _ciSpeechIdx = null;
  var _ciSpeechLoading = null;
  var _ciSeq = 0;

  function ensureCiSpeech() {
    if (_ciSpeechIdx) return Promise.resolve(_ciSpeechIdx);
    if (_ciSpeechLoading) return _ciSpeechLoading;
    _ciSpeechLoading = fetch(ASSET("content/speech/index.json"))
      .then(function(r) { return r.ok ? r.json() : {}; })
      .then(function(d) { _ciSpeechIdx = d || {}; return _ciSpeechIdx; })
      .catch(function() { _ciSpeechIdx = {}; return _ciSpeechIdx; });
    return _ciSpeechLoading;
  }
  ensureCiSpeech();

  function stopSpeech() {
    _ciSeq++;
    state.aiSpeakingIdx = -1;
    if (_ciAudio) {
      try { _ciAudio.pause(); _ciAudio.currentTime = 0; } catch (e) {}
      _ciAudio = null;
    }
    if (window.speechSynthesis && (window.speechSynthesis.speaking || window.speechSynthesis.pending)) {
      try { window.speechSynthesis.cancel(); } catch (e) {}
    }
    if (window.Audio2 && Audio2.stop) Audio2.stop();
  }

  function speakZh(text, idx, autoNext) {
    stopSpeech();
    if (!text) return;
    var seq = _ciSeq;
    if (typeof idx === "number") {
      state.aiSpeakingIdx = idx;
      if (window.App && App.rerender) App.rerender();
      requestAnimationFrame(function() {
        var el = document.querySelector(".ci-ai-line.is-active, .ci-ai-line.is-speaking");
        if (el && el.scrollIntoView) el.scrollIntoView({ behavior: "smooth", block: "center" });
      });
    }

    function onDone() {
      if (seq !== _ciSeq) return;
      if (state.aiSpeakingIdx === idx) {
        if (autoNext && state.step === 2 && idx < AI_LINES.length - 1) {
          state.aiActiveIdx = idx + 1;
          speakZh(AI_LINES[idx + 1].zh, idx + 1, true);
        } else {
          state.aiSpeakingIdx = -1;
          if (window.App && App.rerender) App.rerender();
        }
      }
    }

    ensureCiSpeech().then(function(sp) {
      if (seq !== _ciSeq) return;
      var t = String(text).trim();
      var noP = t.replace(/[。．.！!？?，,]+$/, "").trim();
      var code = sp && (sp[t] || sp[noP]);
      if (code) {
        try {
          var a = new Audio(ASSET("content/speech/" + code + ".mp3"));
          _ciAudio = a;
          a.onended = onDone;
          a.onerror = function() {
            if (seq === _ciSeq && window.Audio2 && Audio2.speak) Audio2.speak(text, { lang: "zh-CN" });
          };
          var p = a.play();
          if (p && p.catch) p.catch(function() {});
          return;
        } catch (e) {}
      }
      if (window.Audio2 && Audio2.speak) {
        Audio2.speak(text, { lang: "zh-CN" });
      }
    });
  }

  function renderPage1() {
    return '<div class="ci-page ci-page--world">' +
      '<div class="ci-hero-head">' +
        '<div class="ci-title-zh han" dir="ltr">欢迎来到中文世界</div>' +
        '<div class="ci-title-fa" dir="rtl">به دنیای زبان چینی خوش آمدید</div>' +
        '<p class="ci-lead" dir="rtl">داستان این دوره در دو محیط واقعی و جذاب جریان دارد تا زبان چینی را در دل زندگی روزمره یاد بگیری.</p>' +
      '</div>' +

      '<div class="ci-env-card">' +
        '<div class="ci-env-img-wrap">' +
          '<img src="' + ESC(ASSET("art/intro/scene-abroad.jpg")) + '" alt="محیط دانشگاهی بین‌المللی" class="ci-env-img" loading="eager">' +
          '<span class="ci-env-badge" dir="ltr">海外场景</span>' +
        '</div>' +
        '<div class="ci-env-body" dir="rtl">' +
          '<h3 class="ci-env-title">محیط اول: زندگی در خارج از کشور</h3>' +
          '<p class="ci-env-desc">همراه با معلم زبان چینی <b class="han" dir="ltr">王一飞</b> و دانشجویان بین‌المللی او در مسیر یادگیری زبان چینی.</p>' +
          '<div class="ci-tags">' +
            '<span>زندگی دانشگاهی</span>' +
            '<span>کلاس‌های زبان چینی</span>' +
            '<span>ارتباط میان دانشجویان بین‌المللی</span>' +
            '<span>یادگیری در موقعیت‌های روزمره</span>' +
          '</div>' +
        '</div>' +
      '</div>' +

      '<div class="ci-env-card">' +
        '<div class="ci-env-img-wrap">' +
          '<img src="' + ESC(ASSET("art/intro/scene-china.jpg")) + '" alt="زندگی در چین و پکن" class="ci-env-img" loading="eager">' +
          '<span class="ci-env-badge ci-env-badge--warm" dir="ltr">中国国内场景</span>' +
        '</div>' +
        '<div class="ci-env-body" dir="rtl">' +
          '<h3 class="ci-env-title">محیط دوم: زندگی در چین</h3>' +
          '<p class="ci-env-desc">همراه با زندگی روزمره خانواده <b class="han" dir="ltr">王一雪</b> و اطرافیان او در شهر پکن.</p>' +
          '<div class="ci-tags">' +
            '<span>زندگی خانوادگی</span>' +
            '<span>محیط کار و شرکت</span>' +
            '<span>بیمارستان</span>' +
            '<span>روابط اجتماعی و روزمره</span>' +
          '</div>' +
        '</div>' +
      '</div>' +
    '</div>';
  }

  function renderCharCard(c) {
    return '<button type="button" class="ci-char-card" ' + ACT("ciCharOpen", { id: c.id }) + '>' +
      '<div class="ci-char-avatar-wrap">' +
        '<img src="' + ESC(ASSET(c.img)) + '" alt="' + ESC(c.zh) + '" class="ci-char-avatar" loading="lazy">' +
      '</div>' +
      '<div class="ci-char-zh han" dir="ltr">' + ESC(c.zh) + '</div>' +
      '<div class="ci-char-py py" dir="ltr">' + ESC(c.py) + '</div>' +
      '<div class="ci-char-role" dir="rtl">' + ESC(c.roleFa) + '</div>' +
    '</button>';
  }

  function renderPage2() {
    var abroad = CHARACTERS.filter(function(c) { return c.group === "abroad"; });
    var china = CHARACTERS.filter(function(c) { return c.group === "china"; });

    return '<div class="ci-page ci-page--chars">' +
      '<div class="ci-hero-head">' +
        '<div class="ci-title-zh han" dir="ltr">认识故事中的人物</div>' +
        '<div class="ci-title-fa" dir="rtl">آشنایی با شخصیت‌های داستان</div>' +
        '<p class="ci-lead" dir="rtl">روی هر شخصیت بزن تا نقش و مشخصات کامل او را ببینی.</p>' +
      '</div>' +

      '<div class="ci-group">' +
        '<div class="ci-group-head" dir="rtl">' +
          '<h3>گروه اول: شخصیت‌های خارج از کشور</h3>' +
          '<span class="ci-group-zh han" dir="ltr">海外场景</span>' +
        '</div>' +
        '<div class="ci-char-grid">' + abroad.map(renderCharCard).join("") + '</div>' +
      '</div>' +

      '<div class="ci-group">' +
        '<div class="ci-group-head" dir="rtl">' +
          '<h3>گروه دوم: شخصیت‌های داخل چین</h3>' +
          '<span class="ci-group-zh han" dir="ltr">中国国内场景</span>' +
        '</div>' +
        '<div class="ci-char-grid">' + china.map(renderCharCard).join("") + '</div>' +
      '</div>' +
    '</div>';
  }

  function renderPage3() {
    var isSpeaking = state.aiSpeakingIdx >= 0;
    return '<div class="ci-page ci-page--ai">' +
      '<div class="ci-hero-head">' +
        '<div class="ci-title-zh han" dir="ltr">认识你的学习助手</div>' +
        '<div class="ci-title-fa" dir="rtl">آشنایی با دستیار هوشمند یادگیری</div>' +
      '</div>' +

      '<div class="ci-ai-stage">' +
        '<div class="ci-ai-mascot-wrap' + (isSpeaking ? ' is-speaking' : '') + '">' +
          '<div class="ci-ai-glow" aria-hidden="true"></div>' +
          '<img src="' + ESC(ASSET("art/intro/ai-guide.jpg")) + '" alt="AI小语" class="ci-ai-mascot">' +
        '</div>' +
        '<div class="ci-ai-identity">' +
          '<div class="ci-ai-name han" dir="ltr">AI小语</div>' +
          '<div class="ci-ai-py py" dir="ltr">AI Xiǎoyǔ</div>' +
          '<div class="ci-ai-role" dir="rtl">دستیار هوشمند راهنمای یادگیری در این دوره</div>' +
        '</div>' +
      '</div>' +

      '<div class="ci-ai-lines">' +
        AI_LINES.map(function(line, idx) {
          var isActive = state.aiActiveIdx === idx;
          var speakingNow = state.aiSpeakingIdx === idx;
          return '<div class="ci-ai-line' + (isActive ? ' is-active' : '') + (speakingNow ? ' is-speaking' : '') + '" ' + ACT("ciAiSpeak", { idx: idx }) + ' role="button" tabindex="0">' +
            '<div class="ci-ai-line__top">' +
              '<div class="ci-ai-line__zh-wrap" dir="ltr">' +
                '<div class="ci-ai-line__zh han">' + ESC(line.zh) + '</div>' +
                '<div class="ci-ai-line__py py">' + ESC(line.py) + '</div>' +
              '</div>' +
              '<button type="button" class="ci-ai-play' + (speakingNow ? ' is-on' : '') + '" ' + ACT("ciAiSpeak", { idx: idx }) + ' aria-label="پخش صدا">' +
                ICON(speakingNow ? "pause" : "volume-2", 16) +
              '</button>' +
            '</div>' +
            '<div class="ci-ai-line__fa" dir="rtl">' + ESC(line.fa) + '</div>' +
          '</div>';
        }).join("") +
      '</div>' +
    '</div>';
  }

  function renderPage4() {
    return '<div class="ci-page ci-page--ready">' +
      '<div class="ci-ready-card">' +
        '<div class="ci-ready-mascot-wrap">' +
          '<div class="ci-ai-glow" aria-hidden="true"></div>' +
          '<img src="' + ESC(ASSET("art/intro/ai-guide.jpg")) + '" alt="آماده‌ای؟" class="ci-ready-mascot">' +
        '</div>' +
        '<div class="ci-ready-zh han" dir="ltr">准备好了吗？</div>' +
        '<div class="ci-ready-py py" dir="ltr">Zhǔnbèi hǎo le ma?</div>' +
        '<h2 class="ci-ready-fa" dir="rtl">آماده‌ای؟</h2>' +
        '<p class="ci-ready-sub" dir="rtl">همه شخصیت‌ها و دستیار هوشمندت آماده‌اند تا اولین درس HSK 1 را با هم شروع کنیم.</p>' +
        '<button type="button" class="hm-cta ci-start-btn" ' + ACT("ciStartLearning") + '>' +
          '<span class="han" dir="ltr">开始学习</span>' +
          '<span>· شروع یادگیری</span>' +
        '</button>' +
      '</div>' +
    '</div>';
  }

  window.CourseIntro = {
    open: function(opts) {
      opts = opts || {};
      state.step = 0;
      state.aiSpeakingIdx = -1;
      state.afterLesson = opts.afterLesson !== false;
      if (window.App && App.go) {
        App.go("courseIntro");
      }
    },
    isSeen: function() {
      if (window.Store && Store.state && Store.state.hsk1IntroSeen) return true;
      try { return localStorage.getItem("chinifa.hsk1IntroSeen") === "1"; } catch (e) { return false; }
    },
    markSeen: function() {
      try { localStorage.setItem("chinifa.hsk1IntroSeen", "1"); } catch (e) {}
      if (window.Store && Store.set) Store.set({ hsk1IntroSeen: Date.now() });
    },
    CHARACTERS: CHARACTERS
  };

  window.SCREENS = window.SCREENS || {};
  window.SCREENS.courseIntro = {
    render: function() {
      var pct = Math.round(((state.step + 1) / state.totalSteps) * 100);
      var faSteps = ["۱", "۲", "۳", "۴"];
      var body = "";
      if (state.step === 0) body = renderPage1();
      else if (state.step === 1) body = renderPage2();
      else if (state.step === 2) body = renderPage3();
      else body = renderPage4();

      var foot = state.step < 3
        ? '<div class="ci-foot">' +
            '<button type="button" class="hm-cta ci-next-btn" ' + ACT("ciNext") + '>ادامه</button>' +
          '</div>'
        : '';

      return '<div class="col ci-screen">' +
        '<div class="col__head ci-head">' +
          '<button type="button" class="u-back-btn" ' + ACT("ciPrev") + ' aria-label="بازگشت">' + ICON("chevron-left", 22) + '</button>' +
          '<div class="ci-head__mid">' +
            '<div class="ci-head__title"><span class="han" dir="ltr">课程介绍</span> · <span>معرفی دوره</span></div>' +
            '<div class="ci-prog-bar"><span style="width:' + pct + '%"></span></div>' +
          '</div>' +
          '<div class="ci-head__count">' + faSteps[state.step] + ' / ۴</div>' +
        '</div>' +
        '<div class="col__body ci-body">' + body + '</div>' +
        foot +
      '</div>';
    }
  };

  window.CourseIntroActions = {
    ciNext: function() {
      stopSpeech();
      if (state.step < state.totalSteps - 1) {
        state.step++;
        if (state.step === 2) {
          state.aiActiveIdx = 0;
        }
        if (window.Audio2 && Audio2.sfx) Audio2.sfx("tap");
        if (window.App && App.rerender) App.rerender();
        var body = document.querySelector(".ci-body");
        if (body) body.scrollTop = 0;
        if (state.step === 2) {
          setTimeout(function() {
            if (state.step === 2) speakZh(AI_LINES[0].zh, 0, true);
          }, 80);
        }
      }
    },
    ciPrev: function() {
      stopSpeech();
      if (state.step > 0) {
        state.step--;
        if (window.Audio2 && Audio2.sfx) Audio2.sfx("tap");
        if (window.App && App.rerender) App.rerender();
        var body = document.querySelector(".ci-body");
        if (body) body.scrollTop = 0;
      } else {
        if (window.App && App.back) App.back();
        else if (window.App && App.go) App.go("home");
      }
    },
    ciCharOpen: function(arg) {
      var c = CHARACTERS.filter(function(item) { return item.id === arg.id; })[0];
      if (!c || !window.UI || !UI.layer) return;
      if (window.Audio2 && Audio2.sfx) Audio2.sfx("tap");
      var html = '<button class="scrim" ' + ACT("ciCharClose") + ' aria-label="بستن"></button>' +
        '<div class="sheet ci-char-sheet" role="dialog" aria-label="' + ESC(c.zh) + '">' +
          '<div class="sheet__grab"></div>' +
          '<div class="ci-sheet-top">' +
            '<img src="' + ESC(ASSET(c.img)) + '" alt="' + ESC(c.zh) + '" class="ci-sheet-img">' +
            '<div class="ci-sheet-id">' +
              '<span class="ci-sheet-group">' + ESC(c.groupFa) + ' · <span class="han" dir="ltr">' + ESC(c.groupZh) + '</span></span>' +
              '<div class="ci-sheet-zh han" dir="ltr">' + ESC(c.zh) + '</div>' +
              '<div class="ci-sheet-py py" dir="ltr">' + ESC(c.py) + '</div>' +
              '<span class="ci-sheet-role">' + ESC(c.roleFa) + '</span>' +
            '</div>' +
          '</div>' +
          '<p class="ci-sheet-desc" dir="rtl">' + ESC(c.descFa) + '</p>' +
          '<div class="ci-sheet-acts">' +
            '<button type="button" class="ci-sheet-say" ' + ACT("ciCharSay", { zh: c.zh }) + '>' + ICON("volume-2", 18) + ' شنیدن نام شخصیت</button>' +
            '<button type="button" class="hm-cta" ' + ACT("ciCharClose") + '>متوجه شدم</button>' +
          '</div>' +
        '</div>';
      UI.layer(html);
    },
    ciCharClose: function() {
      if (window.UI && UI.closeLayer) UI.closeLayer();
    },
    ciCharSay: function(arg) {
      if (arg && arg.zh) speakZh(arg.zh);
    },
    ciAiSpeak: function(arg) {
      var idx = Number(arg && arg.idx);
      var line = AI_LINES[idx];
      if (!line) return;
      state.aiActiveIdx = idx;
      if (state.aiSpeakingIdx === idx) {
        stopSpeech();
        if (window.App && App.rerender) App.rerender();
        return;
      }
      speakZh(line.zh, idx, true);
    },
    ciStartLearning: function() {
      stopSpeech();
      window.CourseIntro.markSeen();
      if (window.Audio2 && Audio2.sfx) Audio2.sfx("known");
      window.location.href = "lesson.html?lesson=1&direct=1&node=0";
    },
    openCourseIntro: function() {
      window.CourseIntro.open({ afterLesson: false });
    }
  };

  document.addEventListener("click", function(e) {
    var t = e.target && e.target.closest ? e.target.closest("[data-act]") : null;
    if (!t) return;
    var act = t.getAttribute("data-act");
    if (act && window.CourseIntroActions && typeof window.CourseIntroActions[act] === "function") {
      e.preventDefault();
      e.stopPropagation();
      var arg = {};
      var raw = t.getAttribute("data-arg");
      if (raw) {
        try { arg = JSON.parse(raw); } catch (err) { arg = {}; }
      }
      window.CourseIntroActions[act](arg, t);
    }
  }, true);

}(window);
