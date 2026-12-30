/* ============================================================
   بيسك — ويدجت الشات (ملف واحد، بدون أي مكتبة خارجية)
   ------------------------------------------------------------
   طريقة التركيب:
   1) حط widget.css و widget.js في نفس الفولدر بتاع صفحتك
   2) في <head>:        <link rel="stylesheet" href="widget.css">
   3) قبل </body>:      <script src="widget.js"></script>

   الويدجت بيبني نفسه لوحده، مش محتاج تكتب أي HTML.
   ============================================================ */

(function () {
  'use strict';

  /* ============================================================
     1) الإجابات والتنقل — ده المكان اللي بتعدّل منه
     ------------------------------------------------------------
     كل عنصر في ANSWERS فيه:
       keys  : الكلمات اللي لو المستخدم كتبها أو قالها، بنرد بالرد ده
       reply : نص الرد (بالعامية المصرية، ده اللي بيتكتب وبيتقال)
       go    : (اختياري) الوجهة اللي الويدجت بيوديه عليها
               '#' + id القسم في نفس الصفحة   →  مثال '#hoodies'
               اسم صفحة تانية                →  مثال 'hoodies.html'

     الترتيب مش مهم قوي: الويدجت بيختار العنصر اللي طابق أطول كلمة.
     يعني "الشحن بكام؟" بيروح للشحن مش للسعر.
     عدّل الأجوبة والوجهات على منتجاتك انت.
  ============================================================ */
  const ANSWERS = [
    /* ---------- الأقسام (بتوديه على القسم نفسه) ---------- */
    {
      keys: ['هودي', 'هوديز', 'سويت شيرت', 'هوديه'],
      reply: 'تمام، ده قسم الهوديز. الخامات تقيلة والمقاسات من S لـ XXL.',
      go: '#hoodies'
    },
    {
      keys: ['تيشيرت', 'تيشرت', 'تشيرت', 'تيشيرتات', 'تي شيرت'],
      reply: 'تحت أمرك، دي التيشيرتات. قطن 100% وسعرها بيبدأ من 450 ج.م.',
      go: '#tshirts'
    },
    {
      keys: ['بنطلون', 'بناطيل', 'جينز', 'بانت'],
      reply: 'دي البناطيل. قصّات واسعة ومظبوطة، والمقاسات من 28 لـ 40.',
      go: '#pants'
    },
    {
      keys: ['عروض', 'عرض', 'خصم', 'خصومات', 'اوفر', 'تخفيض', 'سيل'],
      reply: 'في عروض شغالة دلوقتي، ودي آخر الخصومات.',
      go: '#offers'
    },
    {
      keys: ['منتجات', 'عندكم', 'عندك', 'تشكيله', 'كولكشن', 'بتعملوا', 'بتبيعوا'],
      reply: 'عندنا هوديز وتيشيرتات وبناطيل. دي الأقسام كلها.',
      go: '#collection'
    },

    /* ---------- المقاسات ---------- */
    {
      keys: ['مقاس', 'مقاسات', 'سايز', 'قياس', 'قياسات', 'كبير', 'صغير', 'طويل'],
      reply: 'المقاسات من S لـ XXL، وجدول المقاسات بالسنتيمتر موجود تحت في الصفحة.',
      go: '#sizes'
    },

    /* ---------- الألوان ---------- */
    {
      keys: ['الوان', 'لون', 'اللون', 'درجات', 'درجة'],
      reply: 'عندنا أسود، أبيض، بيج، كحلي، ورمادي. وألوان كل منتج مكتوبة تحت صورته.',
      go: '#collection'
    },

    /* ---------- الشحن والتوصيل ---------- */
    {
      keys: ['شحن', 'مصاريف', 'الشحن'],
      reply: 'الشحن بـ 50 ج.م، ومجاني لو الأوردر فوق 1500 ج.م.',
      go: '#info'
    },
    {
      keys: ['توصيل', 'يوصل', 'بيوصل', 'التوصيل', 'امتى هيوصل', 'كام يوم'],
      reply: 'التوصيل للقاهرة والجيزة من يوم لاتنين، وباقي المحافظات من 2 لـ 4 أيام عمل.',
      go: '#info'
    },

    /* ---------- الاستبدال ---------- */
    {
      keys: ['استبدال', 'استرجاع', 'ارجاع', 'أرجع', 'ترجيع', 'مرتجع', 'تبديل', 'اغير'],
      reply: 'تقدر تستبدل أو ترجّع خلال 14 يوم من الاستلام، بشرط إن التاج يكون لسه عليها والمنتج مش مستعمل.',
      go: '#info'
    },

    /* ---------- المحل ---------- */
    {
      keys: ['عنوان', 'فين المحل', 'المحل', 'فرع', 'فروع', 'مكانكم'],
      reply: 'المحل في المنصورة، شارع الجيش، جنب بريد المنصورة.',
      go: '#info'
    },
    {
      keys: ['مواعيد', 'مفتوح', 'بتفتحوا', 'بتقفلوا', 'ساعات العمل', 'امتى بتفتح'],
      reply: 'بنفتح كل يوم من 11 الصبح لـ 11 بالليل، والجمعة من 2 العصر.',
      go: '#info'
    },

    /* ---------- السعر (آخر واحد، عشان "الشحن بكام" تروح للشحن) ---------- */
    {
      keys: ['سعر', 'سعار', 'بكام', 'بكم', 'كام', 'ثمن', 'فلوس', 'غالي', 'رخيص'],
      reply: 'التيشيرتات من 450 ج.م، الهوديز من 750 ج.م، والبناطيل من 600 ج.م. والسعر النهائي مكتوب على كل منتج.',
      go: '#collection'
    }
  ];

  /* الرد لما مفيش حاجة مطابقة */
  const FALLBACK = 'مش فاهم قصدك أوي. اسألني عن السعر أو المقاسات أو الشحن، أو اختار من الاقتراحات:';

  /* ============================================================
     2) إعدادات الشكل والكلام
  ============================================================ */
  const CONFIG = {
    greeting: 'أهلاً بيك في بيسك. تحب أجبلك إيه؟',
    placeholder: 'اكتب سؤالك...',
    /* لابلات الحالة اللي بتظهر تحت الأفاتار */
    stateListening: 'بيسمعك',
    stateThinking: 'بيفكر',
    stateSpeaking: 'بيتكلم',
    listenHint: 'بسمعتك... اضغط للتحدث',
    noVoiceHint: 'اكتب سؤالك وأنا أرد عليك',
    loopStopNote: 'مش سامع حاجة. اكتبلي وأنا أرد عليك.',
    micDeniedNote: 'مش قادر أستخدم الميكروفون. اكتبلي وأنا أرد عليك.',
    micStartLabel: 'اتكلم',
    micStopLabel: 'إيقاف الاستماع',
    credit: 'مدعوم بـ بيسك',
    hideLabel: 'إخفاء',

    /* الاقتراحات اللي بتظهر تحت الترحيب */
    suggestions: [
      'عايز تيشيرت أسود',
      'اللون بكم؟',
      'عايز أشوف المقاسات',
      'عايز أشوف الألوان'
    ],

    /* الصوت */
    speakReplies: true,
    lang: 'ar-EG',
    voiceSample: 'أهلاً بيك، أنا مساعد بيسك. تحب أجبلك إيه؟',
    voiceLabel: 'صوت المساعد',
    genderLabels: { male: 'راجل', female: 'ست' },
    noArabicVoiceNote: 'مفيش صوت عربي على الجهاز ده، بس تقدر تكتب وأنا أرد عليك.',

    /* على الموبايل: بعد ما يوديه على قسم، البانل بيقفل لوحده عشان يشوف القسم */
    closeAfterNavOnMobile: true,

    /* مسافة فوق القسم بعد التنقل. سيبها 0 وهو بيقيس ارتفاع الهيدر الثابت لوحده،
       ولو عايز رقم ثابت حطّه هنا بالبكسل (مثال: 90) */
    scrollOffsetPx: 0,

    typingMinMs: 650,
    typingMaxMs: 1500,
    navDelayMs: 650,

    /* ثانية صغيرة بين ما يخلص كلامه وما يفتح المايك تاني (عشان ما يسمعش نفسه) */
    listenGuardMs: 450
  };

  /* حالة الويدجت */
  let typing = false;
  let typingRow = null;
  let queue = [];
  let busy = false;
  let userCount = 0;
  let chipsEl = null;
  let greeted = false;
  let listening = false;
  let micFailed = false;
  let rec = null;
  let loopOn = false;        /* وضع المحادثة المستمرة */
  let phase = 'idle';        /* idle | listening | thinking | speaking */
  let emptyRounds = 0;
  let restartTimer = null;
  let aborting = false;
  let speakingNow = false;

  /* ============================================================
     3) الوجه المبتسم (SVG)
  ============================================================ */
  let faceSeq = 0;
  function faceSVG() {
    const id = 'bw' + (++faceSeq);
    return '' +
      '<svg viewBox="0 0 100 100" aria-hidden="true" focusable="false">' +
        '<defs>' +
          '<radialGradient id="' + id + 'g" cx="36%" cy="24%" r="88%">' +
            '<stop offset="0%" stop-color="#ffffff"/>' +
            '<stop offset="40%" stop-color="#fdfcff"/>' +
            '<stop offset="70%" stop-color="#f4f1fa"/>' +
            '<stop offset="100%" stop-color="#e1dcec"/>' +
          '</radialGradient>' +
          '<radialGradient id="' + id + 'h" cx="50%" cy="50%" r="50%">' +
            '<stop offset="0%" stop-color="#ffffff" stop-opacity=".9"/>' +
            '<stop offset="100%" stop-color="#ffffff" stop-opacity="0"/>' +
          '</radialGradient>' +
          '<radialGradient id="' + id + 'b" cx="50%" cy="50%" r="50%">' +
            '<stop offset="0%" stop-color="#ffc3d5" stop-opacity=".8"/>' +
            '<stop offset="100%" stop-color="#ffc3d5" stop-opacity="0"/>' +
          '</radialGradient>' +
          '<radialGradient id="' + id + 's" cx="50%" cy="50%" r="50%">' +
            '<stop offset="0%" stop-color="#7c719c" stop-opacity=".26"/>' +
            '<stop offset="100%" stop-color="#7c719c" stop-opacity="0"/>' +
          '</radialGradient>' +
        '</defs>' +
        /* ظل ناعم تحت الوش عشان يبان جسم له عمق */
        '<ellipse cx="50" cy="87" rx="30" ry="6" fill="url(#' + id + 's)"/>' +
        '<path d="M50 9c24 0 44 16 44 37.5S74 84 50 84 6 68 6 46.5 26 9 50 9z" fill="url(#' + id + 'g)"/>' +
        '<ellipse cx="34" cy="26" rx="20" ry="12" fill="url(#' + id + 'h)"/>' +
        '<ellipse cx="26" cy="57" rx="10" ry="6" fill="url(#' + id + 'b)"/>' +
        '<ellipse cx="74" cy="57" rx="10" ry="6" fill="url(#' + id + 'b)"/>' +
        '<ellipse class="bw-eye" cx="37" cy="43" rx="6.2" ry="7.6" fill="#141419"/>' +
        '<ellipse class="bw-eye" cx="63" cy="43" rx="6.2" ry="7.6" fill="#141419"/>' +
        '<circle cx="35" cy="41.6" r="1.9" fill="#fff" opacity=".95"/>' +
        '<circle cx="61" cy="41.6" r="1.9" fill="#fff" opacity=".95"/>' +
        '<path d="M42.5 57.5q7.5 7 15 0" fill="none" stroke="#141419" stroke-width="4.4" stroke-linecap="round"/>' +
      '</svg>';
  }

  const CURSOR_ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="M5 3.2 18.6 11l-5.7 1.5L10.4 18 5 3.2Z"/></svg>';
  const MIC_ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3a3 3 0 0 0-3 3v5.5a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3z"/><path d="M5.5 11.5a6.5 6.5 0 0 0 13 0"/><path d="M12 18v3"/></svg>';
  const ARROW_ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 19V6"/><path d="M6 12l6-6 6 6"/></svg>';
  const X_ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19"/></svg>';

  /* ============================================================
     4) بناء الواجهة
  ============================================================ */
  const root = document.createElement('div');
  root.className = 'bw-root';
  root.setAttribute('dir', 'rtl');
  root.setAttribute('lang', 'ar');
  root.setAttribute('data-open', 'false');
  root.innerHTML = '' +
    '<button class="bw-launcher" type="button" aria-label="افتح المحادثة">' + faceSVG() + '</button>' +
    '<div class="bw-panel" role="dialog" aria-modal="false" aria-label="مساعد بيسك" aria-hidden="true">' +
      '<button class="bw-close" type="button" aria-label="إغلاق">' + X_ICON + '</button>' +
      '<div class="bw-voice" role="group" aria-label="' + CONFIG.voiceLabel + '">' +
        '<button class="bw-voice-opt" type="button" data-gender="male" aria-pressed="false">' + CONFIG.genderLabels.male + '</button>' +
        '<button class="bw-voice-opt" type="button" data-gender="female" aria-pressed="false">' + CONFIG.genderLabels.female + '</button>' +
      '</div>' +
      '<div class="bw-head">' +
        '<div class="bw-avatar">' + faceSVG() + '</div>' +
        '<p class="bw-status" data-typing="false"></p>' +
        '<p class="bw-note"></p>' +
      '</div>' +
      '<div class="bw-thread" role="log" aria-live="polite"></div>' +
      '<div class="bw-dock"></div>' +
      '<div class="bw-composer">' +
        '<form class="bw-form" novalidate>' +
          '<div class="bw-inputrow">' +
            '<input class="bw-input" type="text" autocomplete="off" placeholder="' + CONFIG.placeholder + '" aria-label="اكتب سؤالك">' +
            '<button class="bw-mic" type="button" aria-label="اتكلم">' + MIC_ICON + '</button>' +
            '<button class="bw-send" type="submit" aria-label="إرسال">' + ARROW_ICON + '</button>' +
          '</div>' +
        '</form>' +
        '<div class="bw-footer">' +
          '<button class="bw-hide" type="button">' + CONFIG.hideLabel + '</button>' +
          '<span class="bw-credit">' + CONFIG.credit + '</span>' +
        '</div>' +
      '</div>' +
    '</div>';

  const el = {
    launcher: root.querySelector('.bw-launcher'),
    panel: root.querySelector('.bw-panel'),
    close: root.querySelector('.bw-close'),
    hide: root.querySelector('.bw-hide'),
    avatar: root.querySelector('.bw-avatar'),
    status: root.querySelector('.bw-status'),
    note: root.querySelector('.bw-note'),
    voice: root.querySelector('.bw-voice'),
    voiceOpts: root.querySelectorAll('.bw-voice-opt'),
    thread: root.querySelector('.bw-thread'),
    dock: root.querySelector('.bw-dock'),
    form: root.querySelector('.bw-form'),
    input: root.querySelector('.bw-input'),
    mic: root.querySelector('.bw-mic'),
    send: root.querySelector('.bw-send')
  };

  /* ============================================================
     5) الصوت: النطق والسمع
  ============================================================ */
  const synth = window.speechSynthesis || null;

  /* أسماء الأصوات العربية المعروفة — بنعرف منها الصوت راجل ولا ست */
  const FEMALE_NAMES = ['salma', 'سلمى', 'hoda', 'هدى', 'zeina', 'زينة', 'zariyah', 'زارية',
    'laila', 'layla', 'ليلى', 'mariam', 'maryam', 'مريم', 'amany', 'أماني', 'sana', 'سناء',
    'yasmin', 'ياسمين', 'nora', 'noura', 'نورا', 'fatima', 'فاطمة', 'aya', 'آية', 'shaimaa', 'شيماء'];
  const MALE_NAMES = ['shakir', 'شاكر', 'naayf', 'نايف', 'نائف', 'hamed', 'حامد', 'hamid',
    'majed', 'maged', 'ماجد', 'tarik', 'tariq', 'طارق', 'omar', 'عمر', 'ahmed', 'أحمد',
    'ali', 'علي', 'khalid', 'خالد', 'yousef', 'يوسف', 'hassan', 'حسن', 'hamza', 'حمزة'];

  function voiceGenderOf(v) {
    const n = ((v && v.name) || '').toLowerCase();
    let i;
    for (i = 0; i < FEMALE_NAMES.length; i++) if (n.indexOf(FEMALE_NAMES[i]) !== -1) return 'female';
    for (i = 0; i < MALE_NAMES.length; i++) if (n.indexOf(MALE_NAMES[i]) !== -1) return 'male';
    return null;
  }

  function arabicVoices() {
    if (!synth || typeof synth.getVoices !== 'function') return [];
    return (synth.getVoices() || []).filter(function (v) { return /^ar/i.test(v.lang || ''); });
  }

  /* أصوات ar-EG الأول، وبعدين أي صوت عربي */
  function voicePool() {
    const ar = arabicVoices();
    const eg = ar.filter(function (v) { return /^ar[-_]eg/i.test(v.lang || ''); });
    const rest = ar.filter(function (v) { return eg.indexOf(v) === -1; });
    return eg.concat(rest);
  }

  function hasVoiceFor(gender) {
    const pool = voicePool();
    for (let i = 0; i < pool.length; i++) if (voiceGenderOf(pool[i]) === gender) return true;
    return false;
  }

  function pickVoiceFor(gender) {
    const pool = voicePool();
    if (!pool.length) return null;
    if (gender) {
      for (let i = 0; i < pool.length; i++) if (voiceGenderOf(pool[i]) === gender) return pool[i];
    }
    return pool[0];
  }

  function loadGender() {
    try {
      const v = window.localStorage.getItem('bw-voice-gender');
      if (v === 'male' || v === 'female') return v;
    } catch (e) {}
    return null;
  }
  function saveGender(g) {
    try { window.localStorage.setItem('bw-voice-gender', g); } catch (e) {}
  }

  let arVoice = null;
  let voiceGender = loadGender();
  let voicesChecked = false;

  function refreshVoice() {
    const pool = voicePool();
    if (!voiceGender) {
      /* مفيش اختيار محفوظ: نبدأ بالصوت المصري الموجود على الجهاز */
      const first = pool[0] || null;
      voiceGender = (first && voiceGenderOf(first)) || 'female';
    }
    arVoice = pickVoiceFor(voiceGender);
    if (pool.length) voicesChecked = true;
    refreshVoiceUI(pool);
  }

  function refreshVoiceUI(pool) {
    const list = pool || voicePool();
    const anyArabic = list.length > 0;

    /* زر اختيار الصوت بيظهر بس لو فيه أصوات عربية */
    el.voice.classList.toggle('is-hidden', !anyArabic);

    for (let i = 0; i < el.voiceOpts.length; i++) {
      const b = el.voiceOpts[i];
      const g = b.getAttribute('data-gender');
      const available = anyArabic && hasVoiceFor(g);
      b.setAttribute('aria-pressed', g === voiceGender ? 'true' : 'false');
      b.disabled = !available;
      b.setAttribute('title', available ? '' : 'الصوت ده مش متاح على الجهاز');
    }

    /* لو مفيش أي صوت عربي، نقولها بوضوح بدل ما نسكت */
    const showNote = voicesChecked && !anyArabic;
    el.note.textContent = showNote ? CONFIG.noArabicVoiceNote : '';
    el.note.classList.toggle('is-on', showNote);
  }

  function canSpeak() { return !!(synth && CONFIG.speakReplies); }

  function speak(text) {
    if (!CONFIG.speakReplies || !canSpeak() || !text) return;
    if (root.getAttribute('data-open') !== 'true') return;   /* مفيش كلام والبانل مقفول */
    try {
      abortRecognition();      /* ما يسمعش نفسه وهو بيتكلم */
      synth.cancel();
      /* كروم على أندرويد بيسكت لو نطقت على طول بعد cancel، فبنستنى لحظة */
      setTimeout(function () { utter(text); }, 130);
    } catch (e) { /* لو حصل أي مشكلة، الويدجت بيكمل عادي بالكتابة */ }
  }

  function utter(text) {
    let started = false;
    let u;
    function build() {
      u = new SpeechSynthesisUtterance(text);
      if (arVoice) { try { u.voice = arVoice; } catch (e) {} }
      u.lang = (arVoice && arVoice.lang) || CONFIG.lang;
      u.rate = 1;
      u.pitch = 1;
      u.onstart = function () {
        started = true;
        speakingNow = true;
        if (!loopOn) return;
        phase = 'speaking';
        updateMicUI();
        refreshStatus();
      };
      /* لما يخلص كلامه، بيفتح المايك تاني لوحده (بعد ثانية صغيرة) */
      u.onend = function () {
        speakingNow = false;
        if (!loopOn) return;
        scheduleListen();
      };
      u.onerror = function () {
        speakingNow = false;
        if (!loopOn) return;
        scheduleListen();
      };
    }
    function fire() {
      try {
        if (synth.paused) synth.resume();
        synth.speak(u);
      } catch (e) {}
    }
    build();
    fire();
    /* لو مبدأش يتكلم خالص، بنجرب مرة تانية */
    setTimeout(function () {
      if (started) return;
      try { synth.cancel(); } catch (e) {}
      setTimeout(function () {
        build();
        fire();
      }, 150);
    }, 900);
  }

  function stopSpeaking() {
    if (synth) { try { synth.cancel(); } catch (e) {} }
  }

  if (synth) {
    refreshVoice();
    if (typeof synth.addEventListener === 'function') {
      synth.addEventListener('voiceschanged', refreshVoice);
    } else {
      synth.onvoiceschanged = refreshVoice;
    }
    /* في كروم getVoices() بترجع فاضية أول مرة، فبنعيد المحاولة بعد شوية */
    setTimeout(function () { voicesChecked = true; refreshVoice(); }, 1500);
  } else {
    voicesChecked = true;
    refreshVoiceUI([]);
  }

  for (let vi = 0; vi < el.voiceOpts.length; vi++) {
    el.voiceOpts[vi].addEventListener('click', function () {
      const g = this.getAttribute('data-gender');
      if (!hasVoiceFor(g)) return;
      voiceGender = g;
      saveGender(g);
      arVoice = pickVoiceFor(g);
      refreshVoiceUI();
      speak(CONFIG.voiceSample);   /* نسمّعه الفرق على طول */
    });
  }

  const SR = window.SpeechRecognition || window.webkitSpeechRecognition || null;
  const STOP_ICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9.6 6.5h4.8A3.1 3.1 0 0 1 17.5 9.6v4.8a3.1 3.1 0 0 1-3.1 3.1H9.6a3.1 3.1 0 0 1-3.1-3.1V9.6A3.1 3.1 0 0 1 9.6 6.5z" fill="currentColor"/></svg>';

  function updateMicUI() {
    el.mic.classList.toggle('is-looping', loopOn);
    el.mic.classList.toggle('is-listening', loopOn && phase === 'listening');
    el.mic.innerHTML = loopOn ? STOP_ICON : MIC_ICON;
    el.mic.setAttribute('aria-label', loopOn ? CONFIG.micStopLabel : CONFIG.micStartLabel);
  }

  /* بيقطع السمع فورًا — بنستخدمه قبل ما يتكلم ووقت ما يقفل */
  function abortRecognition() {
    if (!rec) return;
    aborting = true;
    try { rec.abort(); } catch (e) {}
    setTimeout(function () { aborting = false; }, 320);
    listening = false;
    el.mic.classList.remove('is-listening');
  }

  function startListening() {
    if (!rec || micFailed || !loopOn || listening) return;
    clearTimeout(restartTimer);
    stopSpeaking();            /* ما يسمعش صوته */
    try { rec.start(); } catch (e) { /* شغال خلاص */ }
  }

  /* بيفتح المايك تاني بعد ما الكلام يخلص، بشرط إنه مش بيفكر ولا بيتكلم */
  function scheduleListen(delay) {
    clearTimeout(restartTimer);
    restartTimer = setTimeout(function () {
      if (!loopOn || busy || listening || speakingNow) return;
      startListening();
    }, delay == null ? CONFIG.listenGuardMs : delay);
  }

  function stopLoop() {
    loopOn = false;
    emptyRounds = 0;
    phase = 'idle';
    speakingNow = false;
    clearTimeout(restartTimer);
    abortRecognition();
    stopSpeaking();
    updateMicUI();
    refreshStatus();
  }

  /* جولة من غير كلام: بيعيد المحاولة مرة، وبعدها بيقفل الوضع ويقولها */
  function emptyRound() {
    if (!loopOn) return;
    emptyRounds++;
    if (emptyRounds >= 2) {
      stopLoop();
      addBot(CONFIG.loopStopNote);
      return;
    }
    scheduleListen(700);
  }

  function buildRecognition() {
    if (!SR) return null;
    try {
      const r = new SR();
      r.lang = CONFIG.lang;
      r.interimResults = true;
      r.continuous = false;
      r.maxAlternatives = 1;

      r.onstart = function () {
        listening = true;
        phase = 'listening';
        updateMicUI();
        refreshStatus();
      };

      r.onresult = function (ev) {
        let interim = '';
        let final = '';
        for (let i = ev.resultIndex; i < ev.results.length; i++) {
          const res = ev.results[i];
          if (res.isFinal) final += res[0].transcript;
          else interim += res[0].transcript;
        }
        if (interim) el.input.value = interim;
        if (final && final.trim()) {
          el.input.value = '';
          emptyRounds = 0;
          phase = 'thinking';
          updateMicUI();
          refreshStatus();
          send(final.trim());
        }
      };

      r.onerror = function (ev) {
        if (aborting) return;
        listening = false;
        el.mic.classList.remove('is-listening');
        const err = ev && ev.error;
        if (err === 'not-allowed' || err === 'service-not-allowed') {
          micFailed = true;
          stopLoop();
          el.mic.classList.add('is-off');
          el.mic.setAttribute('title', 'الميكروفون مش متاح');
          addBot(CONFIG.micDeniedNote);
          refreshStatus();
          return;
        }
        if (loopOn) {
          phase = 'thinking';
          emptyRound();
        }
        refreshStatus();
      };

      r.onend = function () {
        if (aborting) return;
        const wasListening = listening;
        listening = false;
        el.mic.classList.remove('is-listening');
        /* الجولة خلصت من غير أي كلام */
        if (loopOn && wasListening && phase === 'listening' && !busy) {
          emptyRound();
        }
        updateMicUI();
        refreshStatus();
      };

      return r;
    } catch (e) {
      return null;
    }
  }

  if (SR) {
    rec = buildRecognition();
    el.mic.addEventListener('click', function () {
      if (!rec || micFailed) return;
      if (loopOn) { stopLoop(); return; }      /* زر الإيقاف */
      loopOn = true;
      emptyRounds = 0;
      phase = 'listening';
      updateMicUI();
      startListening();
    });
  } else {
    el.mic.classList.add('is-off');
    el.mic.setAttribute('aria-hidden', 'true');
    el.mic.setAttribute('tabindex', '-1');
  }
  updateMicUI();

  function refreshStatus() {
    let text = '';
    let on = false;
    if (loopOn && phase === 'listening') {
      text = CONFIG.stateListening;
      on = true;
    } else if (loopOn && phase === 'speaking') {
      text = CONFIG.stateSpeaking;
      on = true;
    } else if (loopOn || typing) {
      text = CONFIG.stateThinking;
      on = true;
    } else if (rec && !micFailed) {
      text = CONFIG.listenHint;
      on = true;
    } else if (root.getAttribute('data-open') === 'true') {
      text = CONFIG.noVoiceHint;
      on = true;
    }
    el.status.textContent = text;
    el.status.setAttribute('data-typing', on ? 'true' : 'false');
  }

  /* ============================================================
     6) المحادثة
  ============================================================ */
  function syncThreadFade() {
    el.thread.classList.toggle('is-scrolled', el.thread.scrollTop > 4);
  }

  function scrollThread() {
    el.thread.scrollTop = el.thread.scrollHeight;
    syncThreadFade();
  }

  function addBot(text) {
    const row = document.createElement('div');
    row.className = 'bw-msg bw-msg--bot';
    const dot = document.createElement('span');
    dot.className = 'bw-dot';
    const p = document.createElement('div');
    p.className = 'bw-text';
    p.textContent = text;
    row.appendChild(dot);
    row.appendChild(p);
    el.thread.appendChild(row);
    scrollThread();
  }

  function addUser(text) {
    const row = document.createElement('div');
    row.className = 'bw-msg bw-msg--user';
    const b = document.createElement('div');
    b.className = 'bw-bubble';
    b.textContent = text;
    row.appendChild(b);
    el.thread.appendChild(row);
    scrollThread();
  }

  function showTyping() {
    typing = true;
    typingRow = document.createElement('div');
    typingRow.className = 'bw-typing';
    typingRow.innerHTML = '<span class="bw-dot"></span><span class="bw-dots"><i></i><i></i><i></i></span>';
    el.thread.appendChild(typingRow);
    scrollThread();
    refreshStatus();
  }

  function hideTyping() {
    typing = false;
    if (typingRow && typingRow.parentNode) typingRow.parentNode.removeChild(typingRow);
    typingRow = null;
    refreshStatus();
  }

  /* تطبيع الكلام العربي قبل المطابقة: نشيل التشكيل، نوحّد الألف والياء والتاء */
  function norm(s) {
    return String(s || '')
      .replace(/[\u064B-\u0652\u0670\u0640]/g, '')
      .replace(/[أإآٱ]/g, 'ا')
      .replace(/ى/g, 'ي')
      .replace(/ة/g, 'ه')
      .replace(/ؤ/g, 'و')
      .replace(/ئ/g, 'ي')
      .replace(/[\u0660-\u0669]/g, function (d) { return String(d.charCodeAt(0) - 0x0660); })
      .replace(/[^\p{L}\p{N} ]/gu, ' ')
      .replace(/\s+/g, ' ')
      .trim()
      .toLowerCase();
  }

  function findAnswer(text) {
    const t = norm(text);
    if (!t) return null;
    let best = null;
    let bestScore = 0;
    for (let i = 0; i < ANSWERS.length; i++) {
      const a = ANSWERS[i];
      let score = 0;
      for (let k = 0; k < a.keys.length; k++) {
        const nk = norm(a.keys[k]);
        if (nk && t.indexOf(nk) !== -1) score += nk.length;
      }
      if (score > bestScore) { bestScore = score; best = a; }
    }
    return best;
  }

  /* بيدوّر على هيدر ثابت (sticky/fixed) فوق الصفحة عشان القسم ما يختفيش تحته */
  function stickyOffset() {
    if (CONFIG.scrollOffsetPx > 0) return CONFIG.scrollOffsetPx;
    let off = 24;
    const first = [].slice.call(document.body.children).slice(0, 30);
    const list = first.concat(first.reduce(function (acc, n) {
      return acc.concat([].slice.call(n.children).slice(0, 10));
    }, []));
    for (let i = 0; i < list.length; i++) {
      const n = list[i];
      if (!n.getBoundingClientRect) continue;
      const cs = window.getComputedStyle(n);
      if (cs.position !== 'sticky' && cs.position !== 'fixed') continue;
      const r = n.getBoundingClientRect();
      if (r.top > 8 || r.height <= 0) continue;
      if (r.height > window.innerHeight * 0.4) continue;
      if (r.width < window.innerWidth * 0.5) continue;
      off = Math.max(off, Math.round(r.height) + 16);
    }
    return off;
  }

  /* الوجهة: '#قسم' في نفس الصفحة، أو اسم صفحة تانية */
  function goTo(target) {
    if (!target) return;
    if (target.charAt(0) === '#') {
      const node = document.querySelector(target);
      if (!node) return;
      const top = node.getBoundingClientRect().top + window.pageYOffset - stickyOffset();
      window.scrollTo({ top: top < 0 ? 0 : top, behavior: 'smooth' });
      node.classList.remove('bw-flash');
      void node.offsetWidth;
      node.classList.add('bw-flash');
    } else {
      window.location.href = target;
    }
  }

  function answerAndAct(text) {
    const hit = findAnswer(text);
    const reply = hit ? hit.reply : FALLBACK;
    addBot(reply);
    speak(reply);

    if (hit && hit.go) {
      setTimeout(function () {
        goTo(hit.go);
        if (CONFIG.closeAfterNavOnMobile && window.innerWidth <= 480) {
          setTimeout(close, 900);
        }
      }, CONFIG.navDelayMs);
    }

    if (!hit) showChips(true);
  }

  function pump() {
    if (busy || !queue.length) return;
    busy = true;
    const text = queue.shift();
    addUser(text);
    userCount++;
    if (chipsEl) {
      if (userCount === 1 && chipsEl.parentNode !== el.dock) {
        el.dock.appendChild(chipsEl);
        chipsEl.classList.add('bw-chips--docked');
      }
      if (userCount >= 3) {
        chipsEl.classList.add('bw-chips--hidden');
      }
    }
    showTyping();
    const delay = Math.min(CONFIG.typingMaxMs, Math.max(CONFIG.typingMinMs, 550 + text.length * 14));
    setTimeout(function () {
      hideTyping();
      answerAndAct(text);
      busy = false;
      pump();
    }, delay);
  }

  function send(text) {
    const t = String(text || '').trim();
    if (!t) return;
    if (listening && rec) { try { rec.stop(); } catch (e) {} }
    queue.push(t);
    pump();
  }

  /* ============================================================
     7) الاقتراحات
  ============================================================ */
  function buildChips() {
    chipsEl = document.createElement('div');
    chipsEl.className = 'bw-chips';
    CONFIG.suggestions.forEach(function (s) {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'bw-chip';
      b.innerHTML = CURSOR_ICON + '<span></span>';
      b.querySelector('span').textContent = s;
      b.addEventListener('click', function () { send(s); });
      chipsEl.appendChild(b);
    });
    el.thread.appendChild(chipsEl);
  }

  function showChips(force) {
    if (!chipsEl) return;
    if (chipsEl.classList.contains('bw-chips--hidden') || force) {
      chipsEl.classList.remove('bw-chips--hidden');
      if (chipsEl.parentNode !== el.thread && chipsEl.parentNode !== el.dock) {
        el.thread.appendChild(chipsEl);
      }
      scrollThread();
    }
  }

  /* ============================================================
     8) الفتح والقفل
  ============================================================ */
  function open() {
    if (root.getAttribute('data-open') === 'true') return;
    root.setAttribute('data-open', 'true');
    el.panel.setAttribute('aria-hidden', 'false');
    refreshStatus();
    if (!greeted) {
      greeted = true;
      typing = true;
      refreshStatus();
      setTimeout(function () {
        typing = false;
        addBot(CONFIG.greeting);
        speak(CONFIG.greeting);
        buildChips();
        scrollThread();
        refreshStatus();
      }, 650);
    }
    if (window.innerWidth > 480) {
      setTimeout(function () { try { el.input.focus(); } catch (e) {} }, 260);
    }
  }

  function close() {
    root.setAttribute('data-open', 'false');
    el.panel.setAttribute('aria-hidden', 'true');
    stopLoop();          /* بيقفل المايك والكلام — مفيش حاجة تفضل سامعة */
    refreshStatus();
  }

  function toggle() {
    if (root.getAttribute('data-open') === 'true') close(); else open();
  }

  /* ============================================================
     9) الأحداث
  ============================================================ */
  el.thread.addEventListener('scroll', syncThreadFade);
  el.launcher.addEventListener('click', toggle);
  el.close.addEventListener('click', close);
  el.hide.addEventListener('click', close);
  el.form.addEventListener('submit', function (e) {
    e.preventDefault();
    const v = el.input.value;
    el.input.value = '';
    send(v);
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && root.getAttribute('data-open') === 'true') close();
  });

  /* ============================================================
     10) التركيب
  ============================================================ */
  function mount() { document.body.appendChild(root); }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', mount);
  } else {
    mount();
  }

  /* للتحكم من بره الصفحة لو حبيت: BasicWidget.open() / close() */
  window.BasicWidget = { open: open, close: close, toggle: toggle, send: send };
})();
