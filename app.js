/* ==========================================================================
   عيادة طبيب أسنان - د. عبد الكريم الصويص
   Interactive Clinical Triage, Medical Library, Booking & Live Utilities
   ========================================================================== */

(() => {
  'use strict';

  const CLINIC = {
    emergencyPhone: '962797216820',
    emergencyDisplay: '07 9721 6820',
    appointmentsPhone: '962791416170',
    appointmentsDisplay: '+962 79 141 6170',
  };

  /* ------------------------------------------------------------------------
     1. Emergency Triage Scenarios (6 authentic clinic scenarios)
     ------------------------------------------------------------------------ */
  const EMERGENCY_SCENARIOS = [
    {
      id: 'nerve-pain',
      num: '01',
      title: 'ألم عصب شديد أو نبض ليلي',
      badge: 'حالة طارئة — يُنصح بالمراجعة الفورية',
      badgeType: 'urgent',
      desc: 'الألم الشديد الذي يزداد عند الاستلقاء أو مع المشروبات الساخنة يشير غالباً إلى التهاب حاد في العصب ويحتاج تدخلاً فورياً لتخفيف الضغط والألم.',
      steps: [
        'تجنّب المشروبات الساخنة أو الباردة جداً والمضغ على الجهة المصابة.',
        'لا تضع أي مسكنات أو قرنفل مباشرة على السن أو اللثة لتجنب حروق الأنسجة.',
        'توجه للعيادة فوراً؛ نعمل على مدار ٢٤ ساعة لفتح العصب وتخفيف الألم خلال دقائق.'
      ]
    },
    {
      id: 'abscess-swelling',
      num: '02',
      title: 'تورم في الخد أو خراج لثوي',
      badge: 'حالة طارئة عاجلة — لا تؤجل المراجعة',
      badgeType: 'urgent',
      desc: 'تورم الوجه أو اللثة يدل على التهاب بكتيري أو خراج سني يستدعي تقييماً وتصريفاً طبياً فورياً لمنع انتشار الالتهاب.',
      steps: [
        'ضع كمادات ماء باردة من الخارج على الخد لمدة ١٠ دقائق لتخفيف التورم.',
        'تجنّب الكمادات الدافئة تماماً لأنها تزيد من انتشار التورم.',
        'تواصل معنا فوراً للمعاينة وتحديد العلاج اللازم على مدار الساعة.'
      ]
    },
    {
      id: 'broken-tooth',
      num: '03',
      title: 'كسر أو سقوط سن بسبب إصابة',
      badge: 'طوارئ فورية — الدقائق الأولى حاسمة',
      badgeType: 'urgent',
      desc: 'في حال سقوط سن دائم بالكامل، فإن الوصول السريع للعيادة يزيد بشكل كبير من فرص إعادة تثبيته بنجاح.',
      steps: [
        'أمسك السن من التاج (الجزء الأبيض) وتجنب لمس الجذر أو فركه.',
        'احفظ السن في كوب من الحليب البارد أو محلول ملحي حتى تصل للعيادة.',
        'إذا كان هناك نزيف، اضغط برفق بشاش طبي نظيف واتصل بنا وأنت في الطريق.'
      ]
    },
    {
      id: 'bleeding',
      num: '04',
      title: 'نزيف مستمر بعد قلع سن',
      badge: 'حالة طارئة — تستدعي تقييماً فورياً',
      badgeType: 'urgent',
      desc: 'الرشح البسيط طبيعي في الساعات الأولى، أما النزيف النشط والمستمر فيحتاج لتدخل طبي لإيقافه وتأمين الجرح.',
      steps: [
        'عضّ بثبات على قطعة شاش طبي نظيف مبللة قليلاً لمدة ٣٠ دقيقة متواصلة.',
        'تجنب المضمضة الشديدة أو البصق المتكرر أو الشرب بالماصة أو التدخين.',
        'أبقِ رأسك مرفوعاً وتوجه للعيادة فوراً إذا استمر النزيف.'
      ]
    },
    {
      id: 'fallen-crown',
      num: '05',
      title: 'سقوط حشوة أو تلبيسة (تركيبة)',
      badge: 'عاجل — يفضّل المراجعة السريعة',
      badgeType: 'amber',
      desc: 'سقوط التلبيسة أو الحشوة يعرّض السن للحساسية الشديدة أو الكسر عند الأكل، ويمكن إعادة تثبيتها أو ترميم السن بسهولة.',
      steps: [
        'احتفظ بالتركيبة الساقطة في علبة نظيفة وأحضرها معك للعيادة.',
        'تجنب استخدام أي مواد لاصقة منزلية لتثبيتها لأنها تتلف السن.',
        'تجنب المضغ على تلك الجهة وتواصل معنا لترتيب زيارة سريعة.'
      ]
    },
    {
      id: 'wisdom-tooth',
      num: '06',
      title: 'ألم حاد في ضرس العقل أو التهاب اللثة',
      badge: 'عاجل — متوفر علاج فوري ٢٤ ساعة',
      badgeType: 'amber',
      desc: 'انطمار ضرس العقل أو التهاب اللثة المحيطة به يسبب ألماً شديداً وصعوبة في فتح الفم أو البلع.',
      steps: [
        'تمضمض بلطف بماء فاتر مع القليل من الملح لتنظيف المنطقة.',
        'تجنب الأطعمة القاسية والساخنة على جهة الألم.',
        'راجعنا للفحص الفوري وتنظيف المنطقة أو إجراء الخلع الجراحي اللازم.'
      ]
    }
  ];

  /* ------------------------------------------------------------------------
     2. Medical Library Articles (8 authentic clinic articles)
     ------------------------------------------------------------------------ */
  const ARTICLES = [
    {
      id: 'night-pain',
      category: 'طوارئ ليلية',
      time: 'قراءة دقيقتين',
      title: 'ألم الأسنان الشديد ليلاً في الزرقاء والرصيفة: أسبابه، وماذا تفعل فوراً قبل الوصول للعيادة؟',
      summary: 'لماذا يشتد وجع الضرس فجأة عند الاستلقاء للنوم؟ وكيف تتجنب الأخطاء الشائعة التي تزيد الالتهاب لحين وصولك إلى عيادة طوارئ أسنان ٢٤ ساعة.',
      subhead: 'لماذا يزداد ألم الأسنان في ساعات الليل؟',
      intro: 'عند الاستلقاء يزداد تدفق الدم نحو الرأس، ما يرفع الضغط داخل لبّ السن الملتهب (العصب) ويسبب ألماً نابضاً حاداً لا يستجيب بسهولة للمسكنات العادية.',
      listTitle: 'إرشادات آمنة حتى تصل إلى الطبيب:',
      points: [
        'ارفع رأسك بوسادة إضافية لتخفيف ضغط الدم داخل السن.',
        'تجنب المشروبات الساخنة أو الباردة جداً والمضغ على الجهة المصابة.',
        'لا تضع حبوب المسكن أو زيت القرنفل المركز مباشرة على اللثة لأنها قد تسبب حرقاً كيميائياً للأنسجة.'
      ],
      callout: 'في عيادة د. عبد الكريم الصويص (إسكان طلال، شارع ياجوز، الزرقاء)، نستقبل حالات ألم العصب الليلي على مدار ٢٤ ساعة لفتح العصب وتخفيف الألم فوراً. للطوارئ: 0797216820.'
    },
    {
      id: 'abscess-guide',
      category: 'الخراج والتورم',
      time: 'قراءة دقيقتين',
      title: 'تورم الخد وخراج الأسنان: متى يكون حالة طارئة لا تحتمل التأجيل؟',
      summary: 'تعرّف على الفرق بين الالتهاب البسيط والخراج المتقدم، ولماذا لا يكفي المضاد الحيوي وحده لعلاج سبب المشكلة جذرياً.',
      subhead: 'ما سبب تورم الخد المفاجئ؟',
      intro: 'ينتج خراج الأسنان عن وصول البكتيريا إلى جذور السن أو اللثة العميقة وتكوّن تجمع صديدي. إهمال التورم قد يؤدي إلى امتداده نحو العين أو الرقبة أو التسبب بصعوبة في فتح الفم.',
      listTitle: 'خطوات مهمة يجب الالتزام بها:',
      points: [
        'استخدم كمادات ماء باردة من الخارج فقط لتقليل الانتفاخ، وتجنب الكمادات الدافئة تماماً.',
        'لا تحاول ثقب الخراج في المنزل بأي أداة لأن ذلك يفاقم العدوى.',
        'العلاج الحقيقي يتم داخل العيادة عبر تصريف الالتهاب وتنظيف القنوات العصبية أو التعامل الجراحي المناسب.'
      ],
      callout: 'إذا لاحظت تورماً متزايداً في الوجه أو ارتفاعاً في الحرارة، تواصل فوراً مع قسم الطوارئ في عيادة د. عبد الكريم الصويص بالزرقاء على الرقم 0797216820.'
    },
    {
      id: 'tooth-avulsion',
      category: 'الإصابات والجراحة',
      time: 'قراءة دقيقتين',
      title: 'كسر أو سقوط السن الدائم فجأة: الدليل السريع لأول ٣٠ دقيقة',
      summary: 'التصرف الصحيح في الدقائق الأولى بعد السقوط أو الإصابة الرياضية يصنع الفارق الكامل في إمكانية إنقاذ السن وإعادة تثبيته.',
      subhead: 'كيف تحافظ على السن الساقط حتى تصل للعيادة؟',
      intro: 'تبقى الخلايا الحية حول جذر السن قادرة على الالتحام مجدداً إذا حُفظ السن بشكل سليم ووصل المريض خلال الساعة الأولى من الإصابة.',
      listTitle: 'خطوات الإنقاذ الفورية:',
      points: [
        'أمسك السن من منطقة التاج (الجزء الأبيض) فقط وتجنّب لمس الجذر أو تنظيفه بالصابون.',
        'إذا كان متسخاً، اشطفه برفق شديد لثوانٍ بماء بارد أو محلول ملحي دون فرك.',
        'ضعه فوراً في كوب من الحليب البارد أو محلول ملحي طبي وتوجه للعيادة خلال ٣٠ إلى ٦٠ دقيقة.'
      ],
      callout: 'عيادة د. عبد الكريم الصويص في شارع ياجوز – إسكان طلال مجهزة لاستقبال إصابات الأسنان للأطفال والكبار ٢٤ ساعة يومياً: 0797216820.'
    },
    {
      id: 'post-extraction',
      category: 'الإصابات والجراحة',
      time: 'قراءة دقيقتين',
      title: 'النزيف والألم بعد قلع الضرس أو ضرس العقل: ما هو الطبيعي ومتى تراجع الطوارئ؟',
      summary: 'تعليمات واضحة لحماية الجلطة الدموية بعد الخلع، وعلامات التهاب موضع القلع أو النزيف النشط الذي يتطلب مراجعة الطبيب.',
      subhead: 'أهم قواعد أول ٢٤ ساعة بعد القلع',
      intro: 'حماية الجلطة الدموية المتكوّنة في موضع القلع هي الأساس لالتئام سريع وتجنب آلام السنخ الجاف.',
      listTitle: 'إرشادات ما بعد القلع:',
      points: [
        'العضّ بثبات على قطعة شاش طبي نظيف لمدة ٣٠ إلى ٤٥ دقيقة دون التبديل المتكرر.',
        'تجنّب المضمضة القوية، البصق المتكرر، التدخين، والمشروبات الساخنة أو استخدام الماصة.',
        'إذا استمر النزيف الأحمر النشط بعد الضغط المنتظم أو ظهر ألم حاد بعد ٣ أيام (السنخ الجاف)، يلزم تقييم طبي فوري.'
      ],
      callout: 'نستقبل حالات النزيف ومضاعفات ما بعد القلع في أي ساعة ليلاً أو نهاراً في عيادة د. عبد الكريم الصويص بالزرقاء: 0797216820.'
    },
    {
      id: 'clinic-sterilization',
      category: 'التجهيزات والإجراءات',
      time: 'قراءة دقيقتين',
      title: 'التجهيزات الحديثة ومعايير التعقيم في عيادة د. عبد الكريم الصويص بالزرقاء',
      summary: 'كيف تساعد الأدوات الحديثة والتعقيم الدقيق في تقليل مدة الجلسة، رفع دقة علاج العصب والحشوات، وتوفير تجربة علاجية آمنة ومريحة.',
      subhead: 'أبرز تجهيزات العيادة لخدمة المرضى على مدار الساعة',
      intro: 'تجمع العيادة بين الأجهزة العلاجية الدقيقة وبروتوكولات التعقيم الصارمة لتقديم علاج مريح وآمن في كل جلسة.',
      listTitle: 'معاييرنا اليومية داخل العيادة:',
      points: [
        'كرسي أسنان طبي حديث ومريح: مصمم لتقليل التوتر وإراحة الظهر والرقبة حتى في الجلسات العلاجية الدقيقة.',
        'أجهزة متكاملة لعلاج العصب والترميم: أدوات دقيقة لتنظيف قنوات الجذور وتجفيفها، وأجهزة تصليب ضوئي حديثة للحشوات التجميلية المتينة.',
        'بروتوكول تعقيم شامل: تعقيم الأدوات المعدنية حرارياً وتغليفها قبل كل مراجع، مع استخدام مستلزمات أحادية الاستخدام (الإبر، الأكواب، الماصات) لضمان أقصى درجات الأمان.'
      ],
      callout: 'تجمع عيادة د. عبد الكريم الصويص في إسكان طلال – شارع ياجوز بين التجهيز الطبي الحديث والجاهزية المتواصلة ٢٤ ساعة. للمواعيد: 0791416170.'
    },
    {
      id: 'procedures-guide',
      category: 'التجهيزات والإجراءات',
      time: 'قراءة ٣ دقائق',
      title: 'دليل الإجراءات السنية المتوفرة في العيادة: من طوارئ العصب إلى التجميل والزراعة',
      summary: 'نظرة شاملة على جميع العلاجات والإجراءات السنية التي نقدمها في الزرقاء والرصيفة لجميع أفراد العائلة في مكان واحد.',
      subhead: 'ما الإجراءات التي يمكنك إجراؤها في عيادة د. عبد الكريم الصويص؟',
      intro: 'نوفر رعاية متكاملة تغطي الاحتياجات الطارئة والعلاجية والتجميلية لجميع أفراد الأسرة تحت سقف واحد.',
      listTitle: 'أقسام الرعاية السنية:',
      points: [
        'الطوارئ وعلاج العصب: إيقاف الألم الحاد، فتح وسحب العصب، وتصريف الخراجات على مدار ٢٤ ساعة.',
        'الجراحة الفموية والزراعة: الخلع البسيط والجراحي، إزالة أضراس العقل المنطمرة، وزراعة الأسنان لتعويض الأسنان المفقودة.',
        'الترميم والتجميل: الحشوات التجميلية بلون السن، تلبيسات الزيركون والتركيبات الثابتة، الفينير، وتنظيف وتبييض الأسنان.',
        'طب أسنان الأطفال: فحوصات دورية، حشوات وقائية وعلاجية للأطفال بأسلوب هادئ ويد خفيفة.'
      ],
      callout: 'للاستفسار عن أي إجراء أو حجز تقييم شامل، تواصل على رقم المواعيد 0791416170 أو للطوارئ ٢٤ ساعة 0797216820.'
    },
    {
      id: 'transparent-pricing',
      category: 'المراعاة والراحة',
      time: 'قراءة دقيقتين',
      title: 'أسعار مناسبة ومراعاة مادية للمرضى في الزرقاء والرصيفة: خطط علاج مرنة وشفافة',
      summary: 'كيف نوازن بين جودة المواد الطبية والتعقيم الصارم وبين تقديم أسعار عادلة وخيارات مرنة تناسب ظروف كل مريض دون قلق مادي.',
      subhead: 'التزامنا تجاه المراجع من الناحية المادية',
      intro: 'نحرص على أن تكون جودة الرعاية السنية متاحة وواضحة للجميع دون أي تكاليف مفاجئة.',
      listTitle: 'مبادئ الشفافية والمرونة:',
      points: [
        'وضوح مسبق بدون تكاليف مخفية: يتم فحص الحالة وشرح التكلفة بالتفصيل قبل البدء بأي علاج.',
        'بدائل علاجية مدروسة: نوفر للمريض أكثر من خيار علاجي مناسب لميزانيته مع شرح مزايا كل خيار بكل أمانة طبية.',
        'تقسيم العلاج على مراحل مريحة: نبدأ دائماً بعلاج السن المؤلم أو الأكثر استعجالاً، ثم نكمل بقية الخطة العلاجية بالتدريج بما يناسب إمكانيات المراجع.'
      ],
      callout: 'أشاد العديد من مراجعي العيادة على خرائط جوجل (بتقييم ٤.٨ من ٥) بأسعارها المناسبة للجميع وتعاملها الراقي. تواصل معنا للاستفسار عبر 0791416170.'
    },
    {
      id: 'fear-free-kids',
      category: 'المراعاة والراحة',
      time: 'قراءة دقيقتين',
      title: 'زيارة طبيب الأسنان بدون خوف: رعاية بيد خفيفة للأطفال والمرضى القلقين',
      summary: 'لماذا يرتاح الأطفال والكبار في عيادتنا؟ خطوات بسيطة نعتمدها لجعل جلسة علاج الأسنان هادئة ومطمئنة من اللحظة الأولى.',
      subhead: 'كيف نزيل رهبة كرسي الأسنان؟',
      intro: 'نؤمن أن التجربة الأولى المريحة للأطفال والمرضى القلقين تصنع علاقة صحية طويلة الأمد مع العناية بالأسنان.',
      listTitle: 'أسلوبنا الهادئ في التعامل:',
      points: [
        'الشرح الهادئ قبل كل خطوة: نخبر المريض أو الطفل بما سنفعله بلغة بسيطة ومطمئنة حتى لا يشعر بأي مفاجأة.',
        'تخدير لطيف وفعال: ننتظر الوقت الكافي لتمام مفعول التخدير الموضعي لضمان إجراء العلاج بأقل شعور ممكن.',
        'بيئة مريحة وتعامل صبور: أجواء العيادة الهادئة وصبر الطبيب وخفة يده جعلت تجربة الأطفال محل إشادة متكررة من الأهالي.'
      ],
      callout: 'نستقبل الأطفال والكبار يومياً في إسكان طلال – شارع ياجوز بالزرقاء. لحجز موعد مريح لطفلك اتصل على 0791416170.'
    }
  ];

  /* ------------------------------------------------------------------------
     Helper: Toast Notification
     ------------------------------------------------------------------------ */
  const toastEl = document.getElementById('toast');
  let toastTimer = null;

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove('is-visible');
    }, 2800);
  }

  /* ------------------------------------------------------------------------
     3. Live Zarqa Clock & Today Highlight
     ------------------------------------------------------------------------ */
  function initClockAndHours() {
    const clockEl = document.getElementById('zarqa-clock');
    const formatter = new Intl.DateTimeFormat('ar-JO', {
      timeZone: 'Asia/Amman',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: true
    });

    function tick() {
      if (clockEl) {
        clockEl.textContent = formatter.format(new Date());
      }
    }
    tick();
    setInterval(tick, 1000);

    // Highlight current day in Zarqa timezone
    const hoursItems = document.querySelectorAll('#hours-list li[data-day]');
    try {
      const ammanNow = new Date(new Date().toLocaleString('en-US', { timeZone: 'Asia/Amman' }));
      const todayIndex = String(ammanNow.getDay());
      hoursItems.forEach((li) => {
        if (li.dataset.day === todayIndex) {
          li.classList.add('is-today');
        }
      });
    } catch (_) {
      // Fallback safely if timezone lookup unavailable
    }
  }

  /* ------------------------------------------------------------------------
     4. Sticky Header & Mobile Drawer
     ------------------------------------------------------------------------ */
  function initNavigation() {
    const header = document.getElementById('site-header');
    const mobileDock = document.querySelector('.mobile-dock');
    const drawer = document.getElementById('mobile-drawer');
    const openBtn = document.getElementById('mobile-menu-open');
    const closeBtn = document.getElementById('mobile-menu-close');

    function handleScroll() {
      const y = window.scrollY;
      if (header) {
        header.classList.toggle('is-scrolled', y > 18);
      }
      if (mobileDock) {
        mobileDock.classList.toggle('is-visible', y > 360);
      }
    }
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });

    function setDrawer(open) {
      if (!drawer || !openBtn) return;
      drawer.classList.toggle('is-open', open);
      drawer.setAttribute('aria-hidden', String(!open));
      openBtn.setAttribute('aria-expanded', String(open));
      document.body.style.overflow = open ? 'hidden' : '';
    }

    openBtn?.addEventListener('click', () => setDrawer(true));
    closeBtn?.addEventListener('click', () => setDrawer(false));
    drawer?.addEventListener('click', (e) => {
      if (e.target === drawer) setDrawer(false);
    });
    drawer?.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => setDrawer(false));
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && drawer?.classList.contains('is-open')) {
        setDrawer(false);
      }
    });
  }

  /* ------------------------------------------------------------------------
     5. Interactive Emergency Triage Console
     ------------------------------------------------------------------------ */
  function initEmergencyTriage() {
    const tablist = document.getElementById('symptom-tablist');
    const resultEl = document.getElementById('triage-result');
    if (!tablist || !resultEl) return;

    function renderResult(scenario) {
      const waText = encodeURIComponent(
        `السلام عليكم، لدي حالة أسنان طارئة: (${scenario.title}) وأرغب بالحضور إلى عيادة د. عبد الكريم الصويص.`
      );
      const badgeClass = scenario.badgeType === 'amber'
        ? 'triage-result__badge triage-result__badge--amber'
        : 'triage-result__badge';

      resultEl.innerHTML = `
        <div class="triage-result__meta">
          <span class="${badgeClass}">${scenario.badge}</span>
        </div>
        <h4 class="triage-result__title">${scenario.title}</h4>
        <p class="triage-result__desc">${scenario.desc}</p>
        <ul class="triage-steps">
          <li class="triage-steps__heading">ماذا تفعل الآن لحين وصولك للعيادة؟</li>
          ${scenario.steps.map((step) => `
            <li>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>
              <span>${step}</span>
            </li>
          `).join('')}
        </ul>
        <div class="triage-result__actions">
          <a href="tel:+${CLINIC.emergencyPhone}" class="btn btn--urgent">
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
            اتصل للطوارئ (<span class="ltr-num">${CLINIC.emergencyDisplay}</span>)
          </a>
          <a href="https://wa.me/${CLINIC.emergencyPhone}?text=${waText}" target="_blank" rel="noopener noreferrer" class="btn btn--wa">
            إبلاغ العيادة عبر واتساب
          </a>
        </div>
      `;
    }

    tablist.innerHTML = EMERGENCY_SCENARIOS.map((item, idx) => `
      <button type="button" class="symptom-btn" role="tab" aria-selected="${idx === 0 ? 'true' : 'false'}" data-scenario="${item.id}">
        <span class="symptom-btn__num">${item.num}</span>
        <span class="symptom-btn__label">${item.title}</span>
      </button>
    `).join('');

    renderResult(EMERGENCY_SCENARIOS[0]);

    tablist.addEventListener('click', (e) => {
      const btn = e.target.closest('.symptom-btn');
      if (!btn) return;
      const found = EMERGENCY_SCENARIOS.find((s) => s.id === btn.dataset.scenario);
      if (!found) return;

      tablist.querySelectorAll('.symptom-btn').forEach((b) => {
        b.setAttribute('aria-selected', String(b === btn));
      });
      renderResult(found);
    });
  }

  /* ------------------------------------------------------------------------
     6. Services Category Filter & Smart Booking Pre-select
     ------------------------------------------------------------------------ */
  function initServices() {
    const filterBar = document.getElementById('service-filters');
    const cards = document.querySelectorAll('#services-grid .service-card');

    filterBar?.addEventListener('click', (e) => {
      const tab = e.target.closest('.filter-tab');
      if (!tab) return;
      const filter = tab.dataset.filter;

      filterBar.querySelectorAll('.filter-tab').forEach((t) => {
        const active = t === tab;
        t.classList.toggle('is-active', active);
        t.setAttribute('aria-selected', String(active));
      });

      cards.forEach((card) => {
        const show = filter === 'all' || card.dataset.category === filter;
        card.classList.toggle('is-hidden', !show);
      });
    });

    // Clicking "احجز هذه الخدمة" jumps to booking & pre-fills service + mode
    document.querySelectorAll('[data-book-service]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const serviceName = btn.dataset.bookService;
        const mode = btn.dataset.bookMode || 'regular';
        setBookingMode(mode);

        const select = document.getElementById('patient-service');
        if (select && serviceName) {
          select.value = serviceName;
        }
        document.getElementById('booking')?.scrollIntoView({ behavior: 'smooth' });
        showToast(`تم اختيار: ${serviceName}`);
      });
    });

    document.querySelectorAll('[data-jump-emergency="true"]').forEach((btn) => {
      btn.addEventListener('click', () => {
        setBookingMode('emergency');
      });
    });
  }

  /* ------------------------------------------------------------------------
     7. Care Standards Tabs (Equipment vs Financial Care)
     ------------------------------------------------------------------------ */
  function initCareTabs() {
    const tabs = document.querySelectorAll('.care-tab');
    const panes = {
      equipment: document.getElementById('care-pane-equipment'),
      pricing: document.getElementById('care-pane-pricing')
    };

    tabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        const target = tab.dataset.careTab;
        tabs.forEach((t) => {
          const active = t === tab;
          t.classList.toggle('is-active', active);
          t.setAttribute('aria-selected', String(active));
        });
        Object.entries(panes).forEach(([key, pane]) => {
          pane?.classList.toggle('is-active', key === target);
        });
      });
    });
  }

  /* ------------------------------------------------------------------------
     8. Medical Knowledge Library + Slide-Over Article Reader
     ------------------------------------------------------------------------ */
  function initArticles() {
    const grid = document.getElementById('articles-grid');
    const emptyEl = document.getElementById('articles-empty');
    const filterBar = document.getElementById('article-filters');
    const searchInput = document.getElementById('article-search-input');

    const modal = document.getElementById('article-modal');
    const modalClose = document.getElementById('article-modal-close');
    const modalCat = document.getElementById('article-modal-cat');
    const modalTime = document.getElementById('article-modal-time');
    const modalBody = document.getElementById('article-modal-body');
    const modalBook = document.getElementById('article-modal-book');

    if (!grid) return;

    let activeCategory = 'all';
    let searchTerm = '';

    grid.innerHTML = ARTICLES.map((art) => `
      <article class="article-card" data-article-id="${art.id}" data-category="${art.category}">
        <div class="article-card__meta">
          <span class="article-card__cat">${art.category}</span>
          <span class="article-card__time">${art.time}</span>
        </div>
        <h3 class="article-card__title">${art.title}</h3>
        <p class="article-card__summary">${art.summary}</p>
        <div class="article-card__foot">
          <button type="button" class="article-read-btn" data-open-article="${art.id}">
            <span>قراءة المقال كاملاً</span>
            <span aria-hidden="true">←</span>
          </button>
          <a href="#booking" class="btn btn--outline btn--sm">استشارة أو حجز</a>
        </div>
      </article>
    `).join('');

    function applyFilter() {
      const q = searchTerm.trim().toLowerCase();
      let visibleCount = 0;

      grid.querySelectorAll('.article-card').forEach((card) => {
        const art = ARTICLES.find((a) => a.id === card.dataset.articleId);
        const matchesCat = activeCategory === 'all' || card.dataset.category === activeCategory;
        const searchable = `${art.title} ${art.summary} ${art.category} ${art.intro}`.toLowerCase();
        const matchesQuery = !q || searchable.includes(q);
        const show = matchesCat && matchesQuery;
        card.classList.toggle('is-hidden', !show);
        if (show) visibleCount++;
      });

      emptyEl?.classList.toggle('is-visible', visibleCount === 0);
    }

    filterBar?.addEventListener('click', (e) => {
      const tab = e.target.closest('.filter-tab');
      if (!tab) return;
      activeCategory = tab.dataset.articleCat || 'all';
      filterBar.querySelectorAll('.filter-tab').forEach((t) => {
        const active = t === tab;
        t.classList.toggle('is-active', active);
        t.setAttribute('aria-selected', String(active));
      });
      applyFilter();
    });

    searchInput?.addEventListener('input', (e) => {
      searchTerm = e.target.value;
      applyFilter();
    });

    function openArticle(articleId) {
      const art = ARTICLES.find((a) => a.id === articleId);
      if (!art || !modal || !modalBody) return;

      if (modalCat) modalCat.textContent = art.category;
      if (modalTime) modalTime.textContent = art.time;

      modalBody.innerHTML = `
        <h2 class="article-modal__title" id="article-modal-title">${art.title}</h2>
        <h3 class="article-modal__subhead">${art.subhead}</h3>
        <p style="color: var(--ink-700); line-height: 1.85;">${art.intro}</p>
        <strong style="font-family: var(--font-display); color: var(--teal-950);">${art.listTitle}</strong>
        <ul class="article-modal__list">
          ${art.points.map((pt) => `<li><span>${pt}</span></li>`).join('')}
        </ul>
        <div class="article-modal__callout">${art.callout}</div>
      `;

      modal.classList.add('is-open');
      modal.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
      modalClose?.focus();
    }

    function closeArticle() {
      if (!modal) return;
      modal.classList.remove('is-open');
      modal.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
    }

    grid.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-open-article]');
      if (btn) openArticle(btn.dataset.openArticle);
    });

    modalClose?.addEventListener('click', closeArticle);
    modalBook?.addEventListener('click', closeArticle);
    modal?.addEventListener('click', (e) => {
      if (e.target === modal) closeArticle();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modal?.classList.contains('is-open')) {
        closeArticle();
      }
    });
  }

  /* ------------------------------------------------------------------------
     9. Dual-Mode Booking & Emergency Form
     ------------------------------------------------------------------------ */
  let currentBookingMode = 'emergency';

  function setBookingMode(mode) {
    currentBookingMode = mode === 'regular' ? 'regular' : 'emergency';
    const emergencyBtn = document.getElementById('mode-emergency-btn');
    const regularBtn = document.getElementById('mode-regular-btn');
    const submitBtn = document.getElementById('booking-submit-btn');
    const submitLabel = document.getElementById('booking-submit-label');
    const callBtn = document.getElementById('booking-call-btn');
    const noteEl = document.getElementById('booking-mode-note');
    const timeSelect = document.getElementById('patient-time');
    const serviceSelect = document.getElementById('patient-service');

    const isEmergency = currentBookingMode === 'emergency';

    emergencyBtn?.classList.toggle('is-active', isEmergency);
    emergencyBtn?.setAttribute('aria-selected', String(isEmergency));
    regularBtn?.classList.toggle('is-active', !isEmergency);
    regularBtn?.setAttribute('aria-selected', String(!isEmergency));

    if (submitBtn) {
      submitBtn.classList.toggle('btn--urgent', isEmergency);
      submitBtn.classList.toggle('btn--wa', !isEmergency);
    }
    if (submitLabel) {
      submitLabel.textContent = isEmergency
        ? 'إرسال طلب الطوارئ عبر واتساب'
        : 'إرسال طلب حجز الموعد عبر واتساب';
    }
    if (callBtn) {
      callBtn.href = isEmergency
        ? `tel:+${CLINIC.emergencyPhone}`
        : `tel:+${CLINIC.appointmentsPhone}`;
      callBtn.innerHTML = isEmergency
        ? `اتصال طوارئ (<span class="ltr-num">0797216820</span>)`
        : `اتصال للمواعيد (<span class="ltr-num">0791416170</span>)`;
    }
    if (noteEl) {
      noteEl.innerHTML = isEmergency
        ? '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/></svg> سيتم فتح محادثة واتساب مباشرة مع خط الطوارئ ٢٤ ساعة (0797216820) برسالة جاهزة ومرتبة.'
        : '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/></svg> سيتم فتح محادثة واتساب مع خط المواعيد والاستفسارات (0791416170) لتأكيد وقتك المناسب.';
    }
    if (timeSelect) {
      timeSelect.value = isEmergency ? 'فوراً (حالة طارئة الآن)' : 'الفترة الصباحية';
    }
    if (serviceSelect && isEmergency) {
      serviceSelect.value = 'طوارئ الأسنان وتخفيف الألم الفوري (٢٤ ساعة)';
    }
  }

  function initBookingForm() {
    document.getElementById('mode-emergency-btn')?.addEventListener('click', () => setBookingMode('emergency'));
    document.getElementById('mode-regular-btn')?.addEventListener('click', () => setBookingMode('regular'));

    const form = document.getElementById('booking-form');
    const nameInput = document.getElementById('patient-name');
    const phoneInput = document.getElementById('patient-phone');
    const errName = document.getElementById('error-name');
    const errPhone = document.getElementById('error-phone');

    form?.addEventListener('submit', (e) => {
      e.preventDefault();
      let valid = true;

      const name = (nameInput?.value || '').trim();
      const phone = (phoneInput?.value || '').trim();
      const service = document.getElementById('patient-service')?.value || '';
      const time = document.getElementById('patient-time')?.value || '';
      const notes = (document.getElementById('patient-notes')?.value || '').trim();

      if (name.length < 2) {
        if (errName) errName.textContent = 'يرجى إدخال الاسم الكامل.';
        valid = false;
      } else if (errName) {
        errName.textContent = '';
      }

      if (phone.replace(/\D/g, '').length < 9) {
        if (errPhone) errPhone.textContent = 'يرجى إدخال رقم هاتف صحيح للتواصل.';
        valid = false;
      } else if (errPhone) {
        errPhone.textContent = '';
      }

      if (!valid) {
        showToast('يرجى التأكد من الاسم ورقم الهاتف');
        return;
      }

      const isEmergency = currentBookingMode === 'emergency';
      const targetPhone = isEmergency ? CLINIC.emergencyPhone : CLINIC.appointmentsPhone;
      const headerLine = isEmergency
        ? '🚨 *طلب طوارئ أسنان ٢٤ ساعة — عيادة د. عبد الكريم الصويص*'
        : '📅 *طلب حجز موعد — عيادة د. عبد الكريم الصويص*';

      const lines = [
        headerLine,
        `الاسم: ${name}`,
        `رقم الهاتف: ${phone}`,
        `الخدمة المطلوبة: ${service}`,
        `الوقت المفضل: ${time}`,
      ];
      if (notes) lines.push(`وصف الحالة: ${notes}`);

      const waUrl = `https://wa.me/${targetPhone}?text=${encodeURIComponent(lines.join('\n'))}`;
      showToast('تم تجهيز رسالتك — جاري فتح واتساب العيادة...');
      window.open(waUrl, '_blank', 'noopener,noreferrer');
    });
  }

  /* ------------------------------------------------------------------------
     10. FAQ Accordion
     ------------------------------------------------------------------------ */
  function initFaq() {
    const list = document.getElementById('faq-list');
    if (!list) return;

    list.addEventListener('click', (e) => {
      const trigger = e.target.closest('.faq-trigger');
      if (!trigger) return;
      const item = trigger.closest('.faq-item');
      const isOpen = item.classList.contains('is-open');

      list.querySelectorAll('.faq-item').forEach((other) => {
        other.classList.remove('is-open');
        other.querySelector('.faq-trigger')?.setAttribute('aria-expanded', 'false');
      });

      if (!isOpen) {
        item.classList.add('is-open');
        trigger.setAttribute('aria-expanded', 'true');
      }
    });
  }

  /* ------------------------------------------------------------------------
     11. Copy to Clipboard Buttons
     ------------------------------------------------------------------------ */
  function initCopyButtons() {
    document.querySelectorAll('[data-copy]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const text = btn.dataset.copy;
        try {
          await navigator.clipboard.writeText(text);
          showToast('تم النسخ بنجاح ✓');
        } catch (_) {
          const temp = document.createElement('textarea');
          temp.value = text;
          document.body.appendChild(temp);
          temp.select();
          document.execCommand('copy');
          document.body.removeChild(temp);
          showToast('تم النسخ بنجاح ✓');
        }
      });
    });
  }

  /* ------------------------------------------------------------------------
     12. Scroll Reveal Observer
     ------------------------------------------------------------------------ */
  function initScrollReveal() {
    const items = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window)) {
      items.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -32px 0px' }
    );

    items.forEach((el) => observer.observe(el));
  }

  /* ------------------------------------------------------------------------
     Boot
     ------------------------------------------------------------------------ */
  document.addEventListener('DOMContentLoaded', () => {
    initClockAndHours();
    initNavigation();
    initEmergencyTriage();
    initServices();
    initCareTabs();
    initArticles();
    initBookingForm();
    initFaq();
    initCopyButtons();
    initScrollReveal();
  });
})();
