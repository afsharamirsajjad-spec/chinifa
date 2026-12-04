/* ============================================================
   home.js — صفحه خانه و نوار پایین (chinifa / کان‌چینی)
   مسیر دایره‌ای دولینگویی HSK 1 + ایستگاه‌های HSK 2-5 + نوار ۶ گزینه‌ای
   کاملاً منطبق با CSP بدون هیچ‌گونه onclick درون‌خطی
   ============================================================ */
!function(w) {
  'use strict';

  var BASE = 'art/';

  // ════════════════════════════════════════════════════════════
  // داده‌های ایستگاه‌های HSK 2 تا 5 (HSK 1 از lessons_index.json بارگذاری می‌شود)
  // ════════════════════════════════════════════════════════════
  var STATIONS_HSK2 = [
    {
      id: 1,
      title: 'ایستگاه اول: بندر کهن بادبان‌ها و فانوس‌ها',
      badge: 'درس ۱ تا ۳',
      bgImg: BASE + 'bg_hsk2_st1.jpg',
      bubbleSide: 'right',
      dragonQuote: { title: 'خوش آمدید به سطح دوم HSK!', sub: 'سفر به پکن، تندرستی روزانه و انتخاب لباس را یاد می‌گیرید ⛵' },
      lessons: [
        { num: 1, idx: 0, numFa: 'درس اول', title: 'سفر به پکن در پاییز', zh: '九月去北京旅游最好', py: 'Jiǔyuè qù Běijīng lǚyóu zuì hǎo', mascot: BASE + 'mascot-wave.webp' },
        { num: 2, idx: 1, numFa: 'درس دوم', title: 'برنامه روزانه و تندرستی', zh: '我每天六点起床跑步', py: 'Wǒ měitiān liù diǎn qǐchuáng pǎobù', mascot: BASE + 'mascot-run.webp' },
        { num: 3, idx: 2, numFa: 'درس سوم', title: 'انتخاب رنگ و لباس', zh: '左边那个红色的是我的', py: 'Zuǒbiān nàge hóngsè de shì wǒ de', mascot: BASE + 'mascot-idle.webp' }
      ],
      review: { tag: 'مرور فصل ۱', title: 'آزمون بندر کهن', sub: 'سنجش صفت عالی، برنامه صبحگاهی و صفات مالکیت با 的', isGrand: false }
    },
    {
      id: 2,
      title: 'ایستگاه دوم: بازار بزرگ ابریشم و بسته‌های پستی',
      badge: 'درس ۴ تا ۶',
      bgImg: BASE + 'bg_hsk2_st2.jpg',
      bubbleSide: 'right',
      dragonQuote: { title: 'خرید اینترنتی و طعم‌های دلنشین!', sub: 'تحویل مرسولات، تصمیم‌گیری در خرید و عادات غذایی 🍵' },
      lessons: [
        { num: 4, idx: 3, numFa: 'درس چهارم', title: 'خرید اینترنتی و تحویل بسته پستی', zh: '这个快递是他帮我取的', py: 'Zhège kuàidì shì tā bāng wǒ qǔ de', mascot: BASE + 'mascot-read.webp' },
        { num: 5, idx: 4, numFa: 'درس پنجم', title: 'انتخاب نهایی در مرکز خرید', zh: '就买这件吧', py: 'Jiù mǎi zhè jiàn ba', mascot: BASE + 'mascot-score.webp' },
        { num: 6, idx: 5, numFa: 'درس ششم', title: 'طعم غذاها و عادات غذایی', zh: '你怎么不吃了？', py: 'Nǐ zěnme bù chī le?', mascot: BASE + 'mascot-cheer.webp' }
      ],
      review: { tag: 'مرور فصل ۲', title: 'آزمون بازار ابریشم', sub: 'تثبیت تأکید با 是...的، تأکید تصمیمی با 就 و پرسش چرایی با 怎么', isGrand: false }
    },
    {
      id: 3,
      title: 'ایستگاه سوم: بارگاه شکوفه‌های گیلاس و گذر زمان',
      badge: 'درس ۷ تا ۹',
      bgImg: BASE + 'bg_hsk2_st3.jpg',
      bubbleSide: 'right',
      dragonQuote: { title: 'نیمه راه HSK 2!', sub: 'محاسبه مسافت، مشورت و متمم‌های نتیجه در امتحانات 🌸' },
      lessons: [
        { num: 7, idx: 6, numFa: 'درس هفتم', title: 'فاصله تا محل کار و وسایل نقلیه', zh: '你家离公司远吗？', py: 'Nǐ jiā lí gōngsī yuǎn ma?', mascot: BASE + 'mascot-book.webp' },
        { num: 8, idx: 7, numFa: 'درس هشتم', title: 'فکر کردن و مشورت با دیگران', zh: '让我想想，再告诉你', py: 'Ràng wǒ xiǎngxiang, zài gàosu nǐ', mascot: BASE + 'mascot-point.webp' },
        { num: 9, idx: 8, numFa: 'درس نهم', title: 'امتحان و متمم نتیجه', zh: '题太多，我没做完', py: 'Tí tài duō, wǒ méi zuò wán', mascot: BASE + 'mascot-star.webp' }
      ],
      review: { tag: 'مرور فصل ۳', title: 'آزمون باغ گیلاس', sub: 'سنجش ساختار فاصله با 离، افعال سببی 让 و متمم‌های نتیجه با 完 و 懂', isGrand: false }
    },
    {
      id: 4,
      title: 'ایستگاه چهارم: گذرگاه کوهستانی بامبو و مقایسه‌ها',
      badge: 'درس ۱۰ تا ۱۲',
      bgImg: BASE + 'bg_hsk2_st4.jpg',
      bubbleSide: 'left',
      dragonQuote: { title: 'مهارت‌های زبانی پیشرفته‌تر!', sub: 'جملات نهی، مقایسه قد و سن با 比 و توصیف عملکرد با 得 🎋' },
      lessons: [
        { num: 10, idx: 9, numFa: 'درس دهم', title: 'جملات نهی و پیدا کردن وسایل', zh: '别找了，手机在桌子上呢', py: 'Bié zhǎo le, shǒujī zài zhuōzi shang ne', mascot: BASE + 'mascot-search.webp' },
        { num: 11, idx: 10, numFa: 'درس یازدهم', title: 'مقایسه سن، قد و صفات با 比', zh: '他比我大三岁', py: 'Tā bǐ wǒ dà sān suì', mascot: BASE + 'mascot-peek.webp' },
        { num: 12, idx: 11, numFa: 'درس دوازدهم', title: 'توصیف حالت و چگونگی با 得', zh: '你穿得太少了', py: 'Nǐ chuān de tài shǎo le', mascot: BASE + 'mascot-grad.webp' }
      ],
      review: { tag: 'مرور فصل ۴', title: 'آزمون گذرگاه بامبو', sub: 'تسلط بر نهی با 别، جملات مقایسه‌ای 比 و متمم‌های توصیفی 得', isGrand: false }
    },
    {
      id: 5,
      title: 'ایستگاه پنجم: کاخ ققنوس زرین و جشن سال نو',
      badge: 'درس ۱۳ تا ۱۵',
      bgImg: BASE + 'bg_hsk2_st5.jpg',
      bubbleSide: 'left',
      dragonQuote: { title: 'قله افتخار سطح ۲!', sub: 'استمرار حالت با 着، تجربیات شیرین با 过 و جشن سال نو چینی 🏮' },
      lessons: [
        { num: 13, idx: 12, numFa: 'درس سیزدهم', title: 'استمرار حالت با 着 و آدرس دادن', zh: '门开着呢，请往前走', py: 'Mén kāi zhe ne, qǐng wǎng qián zǒu', mascot: BASE + 'mascot-cheer.webp' },
        { num: 14, idx: 13, numFa: 'درس چهاردهم', title: 'تجربیات گذشته با 过 و ربط تضاد', zh: '你看过那个电影吗？', py: 'Nǐ kàn guo nàge diànyǐng ma?', mascot: BASE + 'mascot-star.webp' },
        { num: 15, idx: 14, numFa: 'درس پانزدهم', title: 'سال نو چینی و جمع‌بندی سطح ۲', zh: '新年就要到了', py: 'Xīnnián jiù yào dào le', mascot: BASE + 'mascot-sleep.webp' }
      ],
      review: { tag: 'جشن فارغ‌التحصیلی HSK 2', title: 'کاخ ققنوس و دریافت نشان سیمین HSK2', sub: 'سنجش ۳۰۰ کلمه رسمی + گواهی اتمام سطح ۲', isGrand: true }
    }
  ];

  var STATIONS_HSK3 = [
    {
      id: 1,
      title: 'ایستگاه اول: جنگل خیزران و پاگودای کهن',
      badge: 'درس ۱ تا ۴',
      bgImg: BASE + 'bg_hsk3_st1.jpg',
      bubbleSide: 'right',
      dragonQuote: { title: 'به سطح سوم HSK خوش آمدید!', sub: 'برنامه‌ریزی، متمم‌های جهت ساده، استمرار با 着 و آداب برخورد 🎋' },
      lessons: [
        { num: 1, idx: 0, numFa: 'درس اول', title: 'برنامه‌ریزی برای آخر هفته', zh: '周末你有什么打算？', py: 'Zhōumò nǐ yǒu shénme dǎsuàn?', mascot: BASE + 'mascot-wave.webp' },
        { num: 2, idx: 1, numFa: 'درس دوم', title: 'متمم‌های جهت ساده و بازگشت', zh: '他什么时候回来？', py: 'Tā shénme shíhou huílái?', mascot: BASE + 'mascot-run.webp' },
        { num: 3, idx: 2, numFa: 'درس سوم', title: 'استمرار حالت و قرارگیری اشیاء با 着', zh: '桌子上放着一瓶饮料', py: 'Zhuōzi shang fàng zhe yì píng yǐnliào', mascot: BASE + 'mascot-idle.webp' },
        { num: 4, idx: 3, numFa: 'درس چهارم', title: 'بیان نحوه انجام کار با 着 و قید 总是', zh: '她总是笑着跟客人说话', py: 'Tā zǒngshì xiào zhe gēn kèrén shuōhuà', mascot: BASE + 'mascot-read.webp' }
      ],
      review: { tag: 'مرور فصل ۱', title: 'آزمون جنگل خیزران', sub: 'سنجش ۸۰ واژه، متمم‌های جهت ساده و کاربردهای 着', isGrand: false }
    },
    {
      id: 2,
      title: 'ایستگاه دوم: پل‌های معلق ابر و قله‌های فانوس',
      badge: 'درس ۵ تا ۸',
      bgImg: BASE + 'bg_hsk3_st2.jpg',
      bubbleSide: 'right',
      dragonQuote: { title: 'بر فراز قله‌های آسمانی!', sub: 'تغییرات تدریجی، متمم توانایی، فرودگاه و ضمایر پرسشی دوتایی 🏮' },
      lessons: [
        { num: 5, idx: 4, numFa: 'درس پنجم', title: 'تغییرات تدریجی با 越来越 و سلامتی', zh: '我最近越来越胖了', py: 'Wǒ zuìjìn yuè lái yuè pàng le', mascot: BASE + 'mascot-score.webp' },
        { num: 6, idx: 5, numFa: 'درس ششم', title: 'متمم‌های توانایی و پیدا کردن اشیاء', zh: '怎么突然找不到了？', py: 'Zěnme tūrán zhǎo bu dào le?', mascot: BASE + 'mascot-cheer.webp' },
        { num: 7, idx: 6, numFa: 'درس هفتم', title: 'سفر هوایی، فرودگاه و ساختار تأکید 是...的', zh: '我是坐飞机来北京的', py: 'Wǒ shì zuò fēijī lái Běijīng de', mascot: BASE + 'mascot-book.webp' },
        { num: 8, idx: 7, numFa: 'درس هشتم', title: 'کاربرد دوگانه ضمایر پرسشی و رستوران', zh: '你去哪儿我就去哪儿', py: 'Nǐ qù nǎr wǒ jiù qù nǎr', mascot: BASE + 'mascot-point.webp' }
      ],
      review: { tag: 'مرور فصل ۲', title: 'آزمون پل‌های آسمانی', sub: 'تثبیت 越来越، متمم توانایی 得/不، ساختار 是...的 و 只要...就', isGrand: false }
    },
    {
      id: 3,
      title: 'ایستگاه سوم: دره گراند کنیون رود یشم',
      badge: 'درس ۹ تا ۱۲',
      bgImg: BASE + 'bg_hsk3_st3.jpg',
      bubbleSide: 'right',
      dragonQuote: { title: 'نیمه راه HSK 3!', sub: 'مقایسه‌های پیشرفته و تسلط کامل بر ساختار پرکاربرد 把 🌊' },
      lessons: [
        { num: 9, idx: 8, numFa: 'درس نهم', title: 'مقایسه برابری با 跟...一样 و متمم توصیفی', zh: '她的汉语说得跟中国人一样好', py: 'Tā de Hànyǔ shuō de gēn Zhōngguórén yíyàng hǎo', mascot: BASE + 'mascot-star.webp' },
        { num: 10, idx: 9, numFa: 'درس دهم', title: 'مقایسه تفصیلی با 多了 و ساختار 一边...一边...', zh: '数学比历史难多了', py: 'Shùxué bǐ lìshǐ nán duō le', mascot: BASE + 'mascot-search.webp' },
        { num: 11, idx: 10, numFa: 'درس یازدهم', title: 'جمله تصرفی 把 و جابجایی اشیاء', zh: '别忘了把空调关了', py: 'Bié wàng le bǎ kōngtiáo guān le', mascot: BASE + 'mascot-peek.webp' },
        { num: 12, idx: 11, numFa: 'درس دوازدهم', title: 'جمله 把 با متمم‌های نتیجه و تمیزکاری', zh: '把这件衣服洗干净', py: 'Bǎ zhè jiàn yīfu xǐ gānjìng', mascot: BASE + 'mascot-grad.webp' }
      ],
      review: { tag: 'مرور فصل ۳', title: 'آزمون دره رود یشم', sub: 'سنجش مقایسه‌ها و تمام قواعد جمله تصرفی 把', isGrand: false }
    },
    {
      id: 4,
      title: 'ایستگاه چهارم: قله برفی اژدها و معبد بلورین یخ',
      badge: 'درس ۱۳ تا ۱۶',
      bgImg: BASE + 'bg_hsk3_st4.jpg',
      bubbleSide: 'left',
      dragonQuote: { title: 'معابد برفی و گرامرهای طلایی!', sub: 'متمم‌های جهت مرکب، استثناء با 除了، تأکید 连 و شدت احساسات ❄️' },
      lessons: [
        { num: 13, idx: 12, numFa: 'درس سیزدهم', title: 'متمم‌های جهت مرکب و حرکت', zh: '我是走回来的', py: 'Wǒ shì zǒu huílái de', mascot: BASE + 'mascot-cheer.webp' },
        { num: 14, idx: 13, numFa: 'درس چهاردهم', title: 'آوردن و بردن با 把 + متمم جهت مرکب', zh: '你把水果拿过来', py: 'Nǐ bǎ shuǐguǒ ná guòlái', mascot: BASE + 'mascot-run.webp' },
        { num: 15, idx: 14, numFa: 'درس پانزدهم', title: 'استثناء با 除了...以外 و تأکید 连...都', zh: '其他都没什么问题', py: 'Qítā dōu méi shénme wèntí', mascot: BASE + 'mascot-book.webp' },
        { num: 16, idx: 15, numFa: 'درس شانزدهم', title: 'شدت احساسات با 极了 و جملات سببی 让', zh: '我现在累极了', py: 'Wǒ xiànzài lèi jí le', mascot: BASE + 'mascot-idle.webp' }
      ],
      review: { tag: 'مرور فصل ۴', title: 'آزمون معبد بلورین یخ', sub: 'تسلط بر متمم‌های مرکب، ساختار 除了 و جملات سببی', isGrand: false }
    },
    {
      id: 5,
      title: 'ایستگاه پنجم: شهر اژدهای آسمانی و ارگ زمردین',
      badge: 'درس ۱۷ تا ۲۰',
      bgImg: BASE + 'bg_hsk3_st5.jpg',
      bubbleSide: 'left',
      dragonQuote: { title: 'قله افتخار و جشن فارغ‌التحصیلی HSK 3!', sub: 'ضمایر همگانی، ساختار مجهول 被، متمم‌های کشف و گواهی سطح سوم 🏆' },
      lessons: [
        { num: 17, idx: 16, numFa: 'درس هفدهم', title: 'ضمایر شمول همگانی (谁都) و 不但...而且', zh: '谁都想去旅行', py: 'Shéi dōu xiǎng qù lǚxíng', mascot: BASE + 'mascot-star.webp' },
        { num: 18, idx: 17, numFa: 'درس هجدهم', title: 'ساختار مجهول 被 و بیان عقیده و توافق', zh: '我相信他们会同意的', py: 'Wǒ xiāngxìn tāmen huì tóngyì de', mascot: BASE + 'mascot-read.webp' },
        { num: 19, idx: 18, numFa: 'درس نوزدهم', title: 'متمم‌های ادراکی و کشف (看出来 / 想起来)', zh: '你没看出来吗？', py: 'Nǐ méi kàn chūlái ma?', mascot: BASE + 'mascot-peek.webp' },
        { num: 20, idx: 19, numFa: 'درس بیستم', title: 'ساختار 被 در زندگی و جشن فارغ‌التحصیلی HSK 3', zh: '祝贺你通过HSK三级考试', py: 'Zhùhè nǐ tōngguò HSK sānjí kǎoshì', mascot: BASE + 'mascot-sleep.webp' }
      ],
      review: { tag: 'جشن فارغ‌التحصیلی HSK 3', title: 'ارگ زمردین و دریافت نشان اژدهای زرین HSK3', sub: 'سنجش جامع ۲۰ درس و ۴۰۰ واژه کلیدی + گواهی رسمی HSK 3', isGrand: true }
    }
  ];

  var STATIONS_HSK4 = [
    {
      id: 1,
      title: 'ایستگاه اول: دروازه آسمانی شهر مدرن و فناوری',
      badge: 'درس ۱ تا ۳',
      bgImg: BASE + 'bg_hsk4_st1.jpg',
      bubbleSide: 'right',
      dragonQuote: { title: 'به سطح چهارم HSK خوش آمدید!', sub: 'رشد سریع شهرها، برداشت اولیه در دیدارها و فرصت‌های شغلی 🏙️' },
      lessons: [
        { num: 1, idx: 0, numFa: 'درس اول', title: 'رشد سریع شهرها و فناوری', zh: '城市发展得非常快', py: 'Chéngshì fāzhǎn de fēicháng kuài', mascot: BASE + 'mascot-wave.webp' },
        { num: 2, idx: 1, numFa: 'درس دوم', title: 'دیدار نخست و ویژگی‌های شخصیتی', zh: '第一次见面的印象', py: 'Dì-yī cì jiànmiàn de yìnxiàng', mascot: BASE + 'mascot-run.webp' },
        { num: 3, idx: 2, numFa: 'درس سوم', title: 'استخدام، مصاحبه و فرصت‌های شغلی', zh: '我们在招聘新员工', py: 'Wǒmen zài zhāopìn xīn yuángōng', mascot: BASE + 'mascot-idle.webp' }
      ],
      review: { tag: 'مرور فصل ۱', title: 'آزمون کلان‌شهر و فناوری', sub: 'سنجش اصطلاحات توسعه شهری، مصاحبه شغلی و شخصیت‌شناسی', isGrand: false }
    },
    {
      id: 2,
      title: 'ایستگاه دوم: پاگودای بلورین برف و کوهستان تندرستی',
      badge: 'درس ۴ تا ۶',
      bgImg: BASE + 'bg_hsk4_st2.jpg',
      bubbleSide: 'right',
      dragonQuote: { title: 'در قله‌های تندرستی و رفاقت!', sub: 'عادات سالم زندگی، ارزش دوستی حقیقی و تطبیق با آب‌وهوا ❄️' },
      lessons: [
        { num: 4, idx: 3, numFa: 'درس چهارم', title: 'سبک زندگی و عادات تندرستی', zh: '健康的生活习惯', py: 'Jiànkāng de shēnghuó xíguàn', mascot: BASE + 'mascot-read.webp' },
        { num: 5, idx: 4, numFa: 'درس پنجم', title: 'دوستی حقیقی و اعتماد متقابل', zh: '真正的朋友是怎样的', py: 'Zhēnzhèng de péngyou shì zěnyàng de', mascot: BASE + 'mascot-score.webp' },
        { num: 6, idx: 5, numFa: 'درس ششم', title: 'برنامه‌ریزی بر اساس آب‌وهوا', zh: '根据天气预报的安排', py: 'Gēnjù tiānqì yùbào de ānpái', mascot: BASE + 'mascot-cheer.webp' }
      ],
      review: { tag: 'مرور فصل ۲', title: 'آزمون کوهستان تندرستی', sub: 'تثبیت استدلال با 根据، اصطلاحات پزشکی و روابط انسانی', isGrand: false }
    },
    {
      id: 3,
      title: 'ایستگاه سوم: بازارگاه باستانی جاده ابریشم و تجارت',
      badge: 'درس ۷ تا ۹',
      bgImg: BASE + 'bg_hsk4_st3.jpg',
      bubbleSide: 'right',
      dragonQuote: { title: 'کاروان‌های تجارت و سفر!', sub: 'خرید هوشمندانه، ایمنی در تردد و انضباط بر اساس قوانین 🐪' },
      lessons: [
        { num: 7, idx: 6, numFa: 'درس هفتم', title: 'خرید هوشمندانه و اقتصاد خانواده', zh: '购物与经济生活', py: 'Gòuwù yǔ jīngjì shēnghuó', mascot: BASE + 'mascot-book.webp' },
        { num: 8, idx: 7, numFa: 'درس هشتم', title: 'سفر، ایمنی تردد و اقامتگاه', zh: '旅行与交通安全', py: 'Lǚxíng yǔ jiāotōng ānquán', mascot: BASE + 'mascot-point.webp' },
        { num: 9, idx: 8, numFa: 'درس نهم', title: 'قوانین، مقررات و برنامه‌ریزی', zh: '按照法律和规则办事', py: 'Ànzhào fǎlǜ hé guīzé bànshì', mascot: BASE + 'mascot-star.webp' }
      ],
      review: { tag: 'مرور فصل ۳', title: 'آزمون جاده ابریشم', sub: 'سنجش ساختار 按照، تعهدات قانونی و اصطلاحات سفر و هتل', isGrand: false }
    },
    {
      id: 4,
      title: 'ایستگاه چهارم: آکادمی فرزانگان و هنر چینی',
      badge: 'درس ۱۰ تا ۱۲',
      bgImg: BASE + 'bg_hsk4_st4.jpg',
      bubbleSide: 'left',
      dragonQuote: { title: 'در حریم دانشمندان و فرهنگ کهن!', sub: 'پژوهش‌های دانشگاهی، شوخ‌طبعی دلنشین و حفاظت از سیاره زمین 🌸' },
      lessons: [
        { num: 10, idx: 9, numFa: 'درس دهم', title: 'پژوهش علمی و فضای دانشگاهی', zh: '科学研究与大学生活', py: 'Kēxué yánjiū yǔ dàxué shēnghuó', mascot: BASE + 'mascot-search.webp' },
        { num: 11, idx: 10, numFa: 'درس یازدهم', title: 'شوخ‌طبعی و آداب معاشرت', zh: '幽默感与人际交往', py: 'Yōumògǎn yǔ rénjì jiāowǎng', mascot: BASE + 'mascot-peek.webp' },
        { num: 12, idx: 11, numFa: 'درس دوازدهم', title: 'حفاظت از محیط زیست و طبیعت', zh: '保护我们的自然环境', py: 'Bǎohù wǒmen de zìrán huánjìng', mascot: BASE + 'mascot-read.webp' }
      ],
      review: { tag: 'مرور فصل ۴', title: 'آزمون آکادمی فرزانگان', sub: 'تثبیت مقالات علمی، انرژی پاک و آداب معاشرت رسمی', isGrand: false }
    },
    {
      id: 5,
      title: 'ایستگاه پنجم: کاخ ققنوس زرین و تسلط جامع HSK 4',
      badge: 'درس ۱۳ تا ۱۵',
      bgImg: BASE + 'bg_hsk4_st5.jpg',
      bubbleSide: 'left',
      dragonQuote: { title: 'فتح قله افتخار سطح چهارم!', sub: 'فلسفه مثبت زندگی، هماهنگی نسلی و آمادگی کامل آزمون رسمی HSK 4 👑' },
      lessons: [
        { num: 13, idx: 12, numFa: 'درس سیزدهم', title: 'نگرش مثبت و امید به آینده', zh: '积极的人生态度', py: 'Jījí de rénshēng tàidù', mascot: BASE + 'mascot-cheer.webp' },
        { num: 14, idx: 13, numFa: 'درس چهاردهم', title: 'روابط نسلی و صمیمیت خانوادگی', zh: '家庭幸福与相互理解', py: 'Jiātíng xìngfú yǔ xiānghù lǐjiě', mascot: BASE + 'mascot-star.webp' },
        { num: 15, idx: 14, numFa: 'درس پانزدهم', title: 'جشن پیروزی و تسلط جامع HSK 4', zh: '预祝取得优异成绩', py: 'Yùzhù qǔdé yōuyì chéngjì', mascot: BASE + 'mascot-sleep.webp' }
      ],
      review: { tag: 'جشن فارغ‌التحصیلی HSK 4', title: 'کاخ ققنوس زرین و دریافت نشان استادی HSK 4', sub: 'سنجش ۱۲۰۰ کلمه کلیدی + گواهی پایان سطح ۴', isGrand: true }
    }
  ];

  var STATIONS_HSK5 = [
    {
      id: 1,
      title: 'ایستگاه اول: دروازه آسمانی جزایر حکمت و همدلی',
      badge: 'درس ۱ تا ۳',
      bgImg: BASE + 'bg_hsk5_st1.jpg',
      bubbleSide: 'right',
      dragonQuote: { title: 'به سطح پنجم HSK خوش آمدید!', sub: 'مهرورزی، آرامش روان و اعتماد متقابل در ژرفای زبان چینی 🌸' },
      lessons: [
        { num: 1, idx: 0, numFa: 'درس اول', title: 'مهرورزی، مراقبت و همدلی انسانی', zh: '关爱与同情心', py: 'Guān\'ài yǔ tóngqíngxīn', mascot: BASE + 'mascot-wave.webp' },
        { num: 2, idx: 1, numFa: 'درس دوم', title: 'آرامش روان و تاب‌آوری در برابر اضطراب', zh: '心理安慰与情绪管理', py: 'Xīnlǐ ānwèi yǔ qíngxù guǎnlǐ', mascot: BASE + 'mascot-run.webp' },
        { num: 3, idx: 2, numFa: 'درس سوم', title: 'امنیت، اعتماد و روابط متقابل اجتماعی', zh: '社会信任与人际和谐', py: 'Shèhuì xìnrèn yǔ rénjì héxié', mascot: BASE + 'mascot-idle.webp' }
      ],
      review: { tag: 'مرور فصل ۱', title: 'آزمون جزایر حکمت و همدلی', sub: 'سنجش ساختارهای 爱护، تسلی با 安慰 و اعتماد اجتماعی', isGrand: false }
    },
    {
      id: 2,
      title: 'ایستگاه دوم: دره مه‌آلود زمرد و طبیعت پویا',
      badge: 'درس ۴ تا ۶',
      bgImg: BASE + 'bg_hsk5_st2.jpg',
      bubbleSide: 'right',
      dragonQuote: { title: 'در آغوش شگفتی‌های طبیعت!', sub: 'مشاهده دقیق پدیده‌ها، توازن بوم‌شناختی و آینده اقلیم سیاره زمین 🌿' },
      lessons: [
        { num: 4, idx: 3, numFa: 'درس چهارم', title: 'مشاهده دقیق پدیده‌های طبیعی و شگفتی‌ها', zh: '大自然的奇妙现象', py: 'Dà zìrán de qímiào xiànxiàng', mascot: BASE + 'mascot-read.webp' },
        { num: 5, idx: 4, numFa: 'درس پنجم', title: 'حفاظت از گونه‌ها و زیست‌بوم پاک', zh: '生态平衡与环境保护', py: 'Shēngtài pínghéng yǔ huánjìng bǎohù', mascot: BASE + 'mascot-score.webp' },
        { num: 6, idx: 5, numFa: 'درس ششم', title: 'تغییرات اقلیمی و مسئولیت جهانی', zh: '气候变化与人类未来', py: 'Qìhòu biànhuà yǔ rénlèi wèilái', mascot: BASE + 'mascot-cheer.webp' }
      ],
      review: { tag: 'مرور فصل ۲', title: 'آزمون طبیعت پویا و اقلیم', sub: 'تثبیت واژگان تخصصی بوم‌شناسی، اقلیم و حفاظت محیط زیست', isGrand: false }
    },
    {
      id: 3,
      title: 'ایستگاه سوم: پاگودای زرین افرا و کارآفرینی',
      badge: 'درس ۷ تا ۹',
      bgImg: BASE + 'bg_hsk5_st3.jpg',
      bubbleSide: 'right',
      dragonQuote: { title: 'پیشگامان علم، تجارت و کارآفرینی!', sub: 'فناوری‌های نوین، انگیزش تیمی و مذاکرات قراردادهای بین‌المللی 💼' },
      lessons: [
        { num: 7, idx: 6, numFa: 'درس هفتم', title: 'نوآوری فناورانه و نبوغ کارآفرینی', zh: '科技创新与创业精神', py: 'Kējì chuàngxīn yǔ chuàngyè jīngshén', mascot: BASE + 'mascot-book.webp' },
        { num: 8, idx: 7, numFa: 'درس هشتم', title: 'مدیریت منابع انسانی و انگیزش سازمانی', zh: '企业管理与团队激励', py: 'Qǐyè guǎnlǐ yǔ tuánduì jīlì', mascot: BASE + 'mascot-point.webp' },
        { num: 9, idx: 8, numFa: 'درس نهم', title: 'مذاکرات تجاری، قراردادها و اخلاق کاری', zh: '商务谈判与职业道德', py: 'Shāngwù tánpàn yǔ zhíyè dàodé', mascot: BASE + 'mascot-star.webp' }
      ],
      review: { tag: 'مرور فصل ۳', title: 'آزمون پاگودای زرین تجارت', sub: 'سنجش اصطلاحات قراردادها، رهبری استراتژیک و حقوق تجارت', isGrand: false }
    },
    {
      id: 4,
      title: 'ایستگاه چهارم: معبد کوهستانی ادب و اندیشه‌ورزی',
      badge: 'درس ۱۰ تا ۱۲',
      bgImg: BASE + 'bg_hsk5_st4.jpg',
      bubbleSide: 'left',
      dragonQuote: { title: 'در محضر ادب، فرهنگ و میانه‌روی!', sub: 'داستان‌های حکمت‌آموز، هنر اصیل خوشنویسی و فلسفه اعتدال 📜' },
      lessons: [
        { num: 10, idx: 9, numFa: 'درس دهم', title: 'میراث ادبی، استعاره‌ها و داستان‌های پندآموز', zh: '文学遗产与智慧寓言', py: 'Wénxué yíchǎn yǔ zhìhuì yùyán', mascot: BASE + 'mascot-search.webp' },
        { num: 11, idx: 10, numFa: 'درس یازدهم', title: 'سنت‌های فرهنگی، هنر خوشنویسی و نقاشی', zh: '传统文化与艺术修养', py: 'Chuántǒng wénhuà yǔ yìshù xiūyǎng', mascot: BASE + 'mascot-peek.webp' },
        { num: 12, idx: 11, numFa: 'درس دوازدهم', title: 'فلسفه زندگی، میانه‌روی و قناعت', zh: '人生哲学与中庸之道', py: 'Rénshēng zhéxué yǔ zhōngyōng zhī dào', mascot: BASE + 'mascot-read.webp' }
      ],
      review: { tag: 'مرور فصل ۴', title: 'آزمون معبد کوهستانی ادب', sub: 'تثبیت ضرب‌المثل‌های کهن، بلاغت ادبی و اصول زیباشناسی', isGrand: false }
    },
    {
      id: 5,
      title: 'ایستگاه پنجم: ارگ شکوهمند ستارگان و استادی HSK 5',
      badge: 'درس ۱۳ تا ۱۵',
      bgImg: BASE + 'bg_hsk5_st5.jpg',
      bubbleSide: 'left',
      dragonQuote: { title: 'تاج افتخار سطح پنجم زبان چینی!', sub: 'تصمیم‌گیری‌های عقلانی، خودشکوفایی و تسلط کامل بر ۲۵۰۰ واژه HSK 5 👑' },
      lessons: [
        { num: 13, idx: 12, numFa: 'درس سیزدهم', title: 'تصمیم‌گیری هوشمندانه در دوراهی‌های زندگی', zh: '重大抉择与理性思维', py: 'Zhòngdà juézé yǔ lǐxìng sīwéi', mascot: BASE + 'mascot-cheer.webp' },
        { num: 14, idx: 13, numFa: 'درس چهاردهم', title: 'خودشکوفایی و تحقق بخشیدن به رویاها', zh: '自我实现与追求卓越', py: 'Zìwǒ shíxiàn yǔ zhuīqiú zhuóyuè', mascot: BASE + 'mascot-star.webp' },
        { num: 15, idx: 14, numFa: 'درس پانزدهم', title: 'آمادگی نهایی و فتح قله استادی HSK 5', zh: '迈向高级汉语新境界', py: 'Màixiàng gāojí hànyǔ xīn jìngjiè', mascot: BASE + 'mascot-sleep.webp' }
      ],
      review: { tag: 'جشن فارغ‌التحصیلی HSK 5', title: 'ارگ شکوهمند ستارگان و دریافت نشان استادی HSK 5', sub: 'سنجش ۲۵۰۰ کلمه کلیدی + گواهی پایان سطح ۵ فوق‌پیشرفته', isGrand: true }
    }
  ];

  function getCurrentCourse() {
    return 'hsk1';
  }

  function getStations() {
    var c = getCurrentCourse();
    if (c === 'hsk5') return STATIONS_HSK5;
    if (c === 'hsk4') return STATIONS_HSK4;
    if (c === 'hsk3') return STATIONS_HSK3;
    if (c === 'hsk2') return STATIONS_HSK2;
    return [];
  }
  // ════════════════════════════════════════════════════════════
  // ۱. رندر نقشه هوم (Home Roadmap HTML)
  // بدون هیچ‌گونه onclick درون‌خطی برای سازگاری کامل با CSP
  // ════════════════════════════════════════════════════════════
  function isSuspendedAccount() {
    try {
      if (window.Sync && Sync.state && Sync.state.suspended) return true;
      if (localStorage.getItem('chinifa_suspended') === '1') return true;
      var au = localStorage.getItem('chinifa_auth_user');
      if (au) {
        var u = JSON.parse(au);
        if (u && u.status === 'suspended') return true;
      }
    } catch(e) {}
    return false;
  }

  function isUserSignedIn() {
    if (isSuspendedAccount()) return false;
    try {
      if (window.Pay && typeof window.Pay.isSignedIn === 'function') return window.Pay.isSignedIn();
      if (window.Sync && Sync.state && Sync.state.signedIn) return true;
      if (window.Store && Store.state && Store.state.signedIn) return true;
      if (localStorage.getItem('chinifa.token') || localStorage.getItem('chinifa_auth_token')) return true;
    } catch(e) {}
    return false;
  }

  function isProUser() {
    if (isSuspendedAccount()) return false;
    try {
      if (window.Billing && typeof window.Billing.isPro === 'function') return window.Billing.isPro();
      if (!isUserSignedIn()) return false;
      if (window.Sync && Sync.state && Sync.state.signedIn && Sync.state.status === 'in') {
        if (Sync.state.isPro || Sync.state.pro) return true;
        if (window.Store && Store.state && (Store.state.isPro || (Store.state.pro && Store.state.pro.active))) return true;
        return false;
      }
      if (localStorage.getItem('chinifa_pro') === 'true') return true;
      var authUser = localStorage.getItem('chinifa_auth_user');
      if (authUser) {
        var u = JSON.parse(authUser);
        if (u && (u.isPro || u.pro)) return true;
      }
      if (window.Store && Store.state) {
        if (Store.state.isPro || (Store.state.pro && Store.state.pro.active)) return true;
        if (Store.state.user && (Store.state.user.isPro || Store.state.user.pro)) return true;
      }
    } catch(e) {}
    return false;
  }

  function getHomeStateSig() {
    var cp = (window.Store && Store.state && Store.state.courseProgress) ? JSON.stringify(Store.state.courseProgress) : '';
    var st = (window.Store && Store.state && Store.state.streak) || 0;
    var duoSig = '';
    try {
      for (var i = 0; i < localStorage.length; i++) {
        var k = localStorage.key(i);
        if (k && k.indexOf('chinifa_duo_done_') === 0) duoSig += k + ',';
      }
    } catch(_) {}
    return getCurrentCourse() + '|' + (isSuspendedAccount() ? 'S' : 'A') + '|' + (isUserSignedIn() ? '1' : '0') + '|' + (isProUser() ? '1' : '0') + '|' + st + '|' + cp + '|' + duoSig;
  }

  function isCourseLocked(courseId) {
    // ناوبری و جابجایی بین تمام دوره‌ها برای همه باز است
    return false;
  }

  // توابع اعتبارسنجی باز بودن و تکمیل دروس
  function isLessonUnlocked(lessonIdx) {
    if (isSuspendedAccount()) return false;
    var num = Number(lessonIdx);
    if (isNaN(num) || num <= 0) return true;
    return isLessonCompleted(num - 1);
  }

  function isLessonCompleted(lessonIdx) {
    var curCourse = getCurrentCourse();
    if (curCourse === 'hsk1' && (lessonIdx === 'lesson0' || lessonIdx === -1 || lessonIdx === '-1')) {
      try {
        if (localStorage.getItem('chinifa_lesson0_skipped') === 'true') return true;
        var prog0 = window.UnitSystem && UnitSystem.loadProgress('lesson0');
        if (prog0 && prog0.done) return true;
      } catch(e) {}
      return false;
    }
    var num = Number(lessonIdx);
    if (isNaN(num)) return false;
    try {
      if (window.UnitSystem && typeof UnitSystem.loadProgress === 'function') {
        var prog = UnitSystem.loadProgress(curCourse + ':' + num);
        if (prog && prog.done) return true;
      }
      if (window.Store && Store.state && Store.state.courseProgress) {
        var cp = Store.state.courseProgress[curCourse] || 0;
        if (cp > num) return true;
      }
    } catch(e) {}
    return false;
  }

  function renderHomeRoadmapHTML() {
    var h = '';
    h += '<div class="kan-home-roadmap" data-sig="' + getHomeStateSig().replace(/"/g, '&quot;') + '">';

    // نوار هدر بالای هوم
    var curStreak = (w.Store && w.Store.state && typeof w.Store.state.streak === 'number') ? w.Store.state.streak : 0;
    var curXp = (w.Store && w.Store.state && typeof w.Store.state.xp === 'number') ? w.Store.state.xp : 0;
    try {
      var duoXp = parseInt(localStorage.getItem('chinifa_duo_xp') || '0', 10) || 0;
      if (duoXp > curXp) curXp = duoXp;
    } catch(_) {}
    h += '  <div class="kan-home-top-bar">';
    h += '    <button class="kan-chip-btn kan-chip-streak" data-act="go" data-arg=\'{"s":"week"}\' type="button" aria-label="عملکرد ماهانه">';
    h += '      <img src="' + BASE + 'icon_flame_3d.webp" class="kan-chip-icon" alt="Streak" style="width:20px;height:20px;margin-left:4px;">';
    h += '      <span>زنجیره</span>';
    h += '      <span class="kan-streak-badge">' + (w.toFaDigits ? w.toFaDigits(curStreak) : curStreak) + '</span>';
    h += '    </button>';
    h += '    <button class="kan-chip-btn kan-chip-xp" data-act="go" data-arg=\'{"s":"week"}\' type="button" aria-label="امتیاز XP" style="margin:0 auto;">';
    h += '      <img src="' + BASE + 'me/coin.webp" class="kan-chip-icon" alt="XP" style="width:20px;height:20px;margin-left:4px;">';
    h += '      <span style="font-weight:800;">XP</span>';
    h += '      <span class="kan-xp-badge" dir="ltr">' + (w.toFaDigits ? w.toFaDigits(curXp) : curXp) + '</span>';
    h += '    </button>';
    var curCourse = getCurrentCourse();
    var courseLabel = curCourse === 'hsk5' ? 'HSK 5' : (curCourse === 'hsk4' ? 'HSK 4' : (curCourse === 'hsk3' ? 'HSK 3' : (curCourse === 'hsk2' ? 'HSK 2' : 'HSK 1')));
    h += '    <button class="kan-chip-btn kan-level-chip" data-act="openLevelPicker" type="button" aria-label="انتخاب سطح">';
    h += '      <span>' + courseLabel + '</span>';
    h += '    </button>';
    var isDarkTheme = document.documentElement.getAttribute('data-duo-theme') === '1';
    h += '    <button class="kan-chip-btn kan-theme-toggle-btn" data-act="toggleDuoTheme" type="button" aria-label="تغییر تم شب و روز" style="padding:0 10px;min-width:34px;justify-content:center;">' + (isDarkTheme ? '☀️' : '🌙') + '</button>';
    h += '  </div>';

    // بنر پروموشن اشتراک پرو در سطوح HSK 2 و 3 و 4 و 5 برای کاربران غیرپرو
    if ((curCourse === 'hsk2' || curCourse === 'hsk3' || curCourse === 'hsk4' || curCourse === 'hsk5') && !isProUser()) {
      var courseFaName = curCourse === 'hsk5' ? 'سطح ۵ (HSK 5)' : (curCourse === 'hsk4' ? 'سطح ۴ (HSK 4)' : (curCourse === 'hsk3' ? 'سطح ۳ (HSK 3)' : 'سطح ۲ (HSK 2)'));
      h += '  <div class="kan-pro-roadmap-banner" data-act="openProPaywall">';
      h += '    <div class="kan-pro-banner-content">';
      h += '      <span class="kan-pro-banner-crown">👑</span>';
      h += '      <div class="kan-pro-banner-text">';
      h += '        <div class="kan-pro-banner-title">درس‌های ' + courseFaName + ' ویژه PRO است</div>';
      h += '        <div class="kan-pro-banner-sub">برای باز شدن تمام درس‌های HSK 2 تا HSK 5 اشتراک ویژه تهیه کنید</div>';
      h += '      </div>';
      h += '    </div>';
      h += '    <button class="kan-pro-banner-action-btn" type="button">خرید در سایت</button>';
      h += '  </div>';
    }

    var DUO_OFFSET_PATTERN = ['off-c', 'off-r', 'off-c', 'off-l', 'off-c', 'off-r', 'off-c', 'off-l', 'off-c', 'off-c'];
    var DUO_CIRC = 2 * Math.PI * 37;
    var DUO_SVG = {
      vocab: '<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>',
      dialogue: '<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/></svg>',
      pronunciation: '<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>',
      grammar: '<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/><path d="M8 7h8"/><path d="M8 11h6"/></svg>',
      workbook: '<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/></svg>',
      check: '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>'
    };
    var DUO_STAR_SVG = '<svg class="star-ico" width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>';

    var DUO_TITLE_META = {
      1: { zh: '你好！', py: 'Nǐ hǎo!', fa: 'سلام' },
      2: { zh: '我叫李文', py: 'Wǒ jiào Lǐ Wén', fa: 'اسم من لی ون است' },
      3: { zh: '我是中国人', py: 'Wǒ shì Zhōngguó rén', fa: 'من چینی هستم' },
      4: { zh: '我有两个孩子', py: 'Wǒ yǒu liǎng gè háizi', fa: 'من دو فرزند دارم' },
      5: { zh: '今天我休息', py: 'Jīntiān wǒ xiūxi', fa: 'امروز استراحت می‌کنم (تعطیل هستم)' },
      6: { zh: '你的手机号是多少？', py: 'Nǐ de shǒujīhào shì duōshao?', fa: 'شماره موبایل تو چیست؟' },
      7: { zh: '我晚上六点半下班', py: 'Wǒ wǎnshang liù diǎn bàn xiàbān', fa: 'من ساعت شش و نیم شب کارم تمام می‌شود' },
      8: { zh: '我爸爸也在医院工作', py: 'Wǒ bàba yě zài yīyuàn gōngzuò', fa: 'پدر من هم در بیمارستان کار می‌کند' },
      9: { zh: '我明天上午在学校学习', py: 'Wǒ míngtiān shàngwǔ zài xuéxiào xuéxí', fa: 'من فردا صبح در مدرسه درس می‌خوانم' },
      10: { zh: '这儿的苹果真便宜！', py: 'Zhèr de píngguǒ zhēn piányi!', fa: 'سیب‌های اینجا واقعاً ارزان هستند!' },
      11: { zh: '我读大学呢', py: 'Wǒ dú dàxué ne', fa: 'من در دانشگاه درس می‌خوانم (دانشجو هستم)' }
    };

    function renderDuoLessonsHTML(lessonsList) {
      var out = '';
      if (w.CourseIntro && typeof w.CourseIntro.open === 'function') {
        out += '<div class="kan-duo-unit-wrap" style="padding-bottom:4px;">';
        out += '  <button type="button" class="kan-duo-intro-card" data-act="openCourseIntro">';
        out += '    <div class="kan-duo-intro-ico">📖</div>';
        out += '    <div class="kan-duo-intro-txt">';
        out += '      <div class="kan-duo-intro-title">معرفی کتاب و شخصیت‌ها <span dir="ltr" style="opacity:0.7;font-size:12px;">(课程介绍)</span></div>';
        out += '    </div>';
        out += '    <div class="kan-duo-intro-go" aria-hidden="true"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"/></svg></div>';
        out += '  </button>';
        out += '</div>';
      }
      var isPrevMode = w.location && w.location.search && w.location.search.indexOf('previewDuo=1') >= 0;
      var prevLessonCompleted = true;
      var foundCurrentDuoNode = false;
      var bannerColors = ['', 'is-blue', 'is-purple'];
      lessonsList.forEach(function(lessonData, lIdx) {
        var lNo = lessonData.lesson_no || (lIdx + 1);
        var bCls = bannerColors[lIdx % bannerColors.length];
        var nodes = Array.isArray(lessonData.nodes) ? lessonData.nodes : [];
        var lessonUnlocked = isPrevMode || lIdx === 0 || prevLessonCompleted;
        var prevNodeDone = true;
        var meta = DUO_TITLE_META[lNo] || {};
        var tZh = meta.zh || lessonData.title_zh || '';
        var tPy = meta.py || lessonData.title_pinyin || '';
        var tFa = meta.fa || lessonData.title_fa || '';

        out += '<div class="kan-duo-unit-wrap kan-duo-unit--p' + (((lNo - 1) % 8) + 1) + '" id="kan-duo-lesson-' + lNo + '">';
        out += '  <div class="sec-banner">';
        out += '    <div class="sec-banner-txt">';
        out += '      <div class="sec-banner-kicker">درس ' + lNo + ' · ' + (lessonData.level || 'HSK1') + '</div>';
        if (tZh) out += '      <div class="sec-banner-zh" dir="ltr">' + tZh + '</div>';
        if (tPy) out += '      <div class="sec-banner-py" dir="ltr">' + tPy + '</div>';
        out += '      <div class="sec-banner-title">' + tFa + '</div>';
        out += '    </div>';
        out += '    ' + DUO_SVG.vocab;
        out += '  </div>';

        nodes.forEach(function(node, idx) {
          var isDone = false;
          try { isDone = localStorage.getItem('chinifa_duo_done_L' + lNo + '_N' + idx) === '1'; } catch (_) {}
          var nodeUnlocked = isPrevMode || (lessonUnlocked && (idx === 0 || prevNodeDone));
          var isCurrentNode = false;
          if (nodeUnlocked && !isDone && !foundCurrentDuoNode) {
            isCurrentNode = true;
            foundCurrentDuoNode = true;
          }
          prevNodeDone = isDone;
          var totalR = 1;
          if (node.type === 'vocab') {
            var wLen = (node.words || []).length;
            var exLen = (node.exercises || []).length;
            totalR = (wLen > 1 ? 2 : 1) + (wLen >= 2 ? 1 : 0) + (exLen ? 1 : 0);
          } else if (node.type === 'dialogue') {
            var dExLen = (node.exercises || []).length;
            var lLen = (node.lines || []).length;
            totalR = 1 + (dExLen ? 1 : 0) + (lLen >= 2 ? 1 : 0);
          } else if (node.type === 'pronunciation') {
            var pExLen = (node.exercises || []).length;
            var pExmLen = (node.examples || []).length;
            totalR = 1 + (pExLen || pExmLen ? 1 : 0);
          } else {
            totalR = (node.exercises || []).length >= 4 ? 2 : 1;
          }
          var savedR = 0;
          try { savedR = parseInt(localStorage.getItem('chinifa_duo_rounds_L' + lNo + '_N' + idx) || '0', 10) || 0; } catch (_) {}
          var doneR = isDone ? totalR : Math.min(totalR, savedR);
          var pct = Math.round((doneR / totalR) * 100);
          var offset = DUO_CIRC * (1 - pct / 100);
          var coreCls = node.is_special ? 'core-workbook' : ('core-' + (node.type || 'vocab'));
          var ico = node.is_special ? DUO_SVG.workbook : (DUO_SVG[node.type] || DUO_SVG.vocab);
          var offCls = DUO_OFFSET_PATTERN[idx % DUO_OFFSET_PATTERN.length];

          var starsHtml = '';
          for (var s = 0; s < totalR; s++) {
            starsHtml += DUO_STAR_SVG.replace('class="star-ico"', 'class="star-ico' + (s < doneR ? ' is-lit' : '') + '"');
          }

          var dragonSvg = (w.MascotArt && w.MascotArt.fly) ? w.MascotArt.fly : '';
          var lanternSvg = '<svg viewBox="0 0 64 80" width="56" height="70"><line x1="32" y1="2" x2="32" y2="14" stroke="#FFC800" stroke-width="2.5"/><rect x="23" y="13" width="18" height="5" rx="2" fill="#FFC800"/><ellipse cx="32" cy="39" rx="20" ry="22" fill="#EF4444"/><ellipse cx="32" cy="39" rx="12" ry="22" fill="#DC2626" opacity="0.6"/><line x1="32" y1="17" x2="32" y2="61" stroke="#FFC800" stroke-width="1.5" opacity="0.5"/><rect x="23" y="60" width="18" height="5" rx="2" fill="#FFC800"/><line x1="32" y1="65" x2="32" y2="77" stroke="#FFC800" stroke-width="2.5"/><circle cx="32" cy="39" r="5" fill="#FFC800" opacity="0.9"/></svg>';
          var mascotHtml = '';
          if (idx === 1 && dragonSvg) {
            mascotHtml = '<div class="path-side-art is-right path-dragon-float">' + dragonSvg + '</div>';
          } else if (idx === 3) {
            mascotHtml = '<div class="path-side-art is-left path-lantern-float">' + lanternSvg + '</div>';
          } else if (idx === 5) {
            mascotHtml = '<div class="path-side-art is-right path-crest-float"><div class="path-mascot-pill"><span class="path-mascot-glyph">汉</span><span class="path-mascot-sub">چینی‌فا</span></div></div>';
          } else if (idx === 7 && dragonSvg) {
            mascotHtml = '<div class="path-side-art is-left path-dragon-float is-flipped">' + dragonSvg + '</div>';
          }

          out += '<div class="node-row ' + offCls + (nodeUnlocked ? '' : ' is-locked') + (isCurrentNode ? ' is-current' : '') + '">';
          out +=    mascotHtml;
          out += '  <div class="node-inner">';
          out += '    <button class="node-btn' + (nodeUnlocked ? '' : ' is-locked') + (isCurrentNode ? ' is-current' : '') + '" type="button" data-duo-lesson="' + lNo + '" data-duo-node="' + idx + '"' + (nodeUnlocked ? '' : ' disabled aria-disabled="true"') + ' aria-label="' + (node.title_fa || '') + '">';
          out += '      <svg class="node-ring" viewBox="0 0 88 88">';
          out += '        <circle class="ring-bg" cx="44" cy="44" r="37"></circle>';
          out += '        <circle class="ring-fg" cx="44" cy="44" r="37" stroke-dasharray="' + DUO_CIRC.toFixed(2) + '" stroke-dashoffset="' + offset.toFixed(2) + '"></circle>';
          out += '      </svg>';
          out += '      <div class="node-core ' + coreCls + '">' + ico + '</div>';
          if (nodeUnlocked && doneR >= totalR) {
            out += '    <span class="node-done-dot">' + DUO_SVG.check + '</span>';
          }
          out += '    </button>';
          out += '    <div class="node-stars">' + starsHtml + '</div>';
          out += '    <div class="node-label">' + (node.title_fa || '') + '</div>';
          out += '  </div>';
          out += '</div>';
        });
        prevLessonCompleted = nodes.length > 0 && prevNodeDone;

        out += '</div>';
      });
      return out;
    }

    if (curCourse === 'hsk1') {
      var isPreviewDuo = w.location && w.location.search && w.location.search.indexOf('previewDuo=1') >= 0;
      h += '<div id="kan-duo-units-root">';
      if (isPreviewDuo) {
        h += '  <div style="padding:40px 20px;text-align:center;color:#94A3B8;font-weight:800;">در حال بارگذاری پیش‌نمایش درس...</div>';
        fetch('content/experimental/_preview_lesson.json?_t=' + Date.now())
          .then(function(r) { return r.json(); })
          .then(function(prevLesson) {
            var rootEl = document.getElementById('kan-duo-units-root');
            if (rootEl) {
              rootEl.innerHTML = renderDuoLessonsHTML([prevLesson]);
              scrollHomeToCurrent(document.getElementById('screen-host'), true);
            }
          });
      } else if (w.__DUO_LESSONS_CACHE && w.__DUO_LESSONS_CACHE.length) {
        h += renderDuoLessonsHTML(w.__DUO_LESSONS_CACHE);
      } else {
        h += '  <div style="padding:40px 20px;text-align:center;color:#94A3B8;font-weight:800;">در حال بارگذاری مسیر یادگیری...</div>';
        if (!w.__DUO_LESSONS_PROMISE) {
          w.__DUO_LESSONS_PROMISE = fetch('content/experimental/lessons_index.json')
            .then(function(r) { return r.json(); })
            .then(function(idx) {
              var files = (idx && idx.lessons ? idx.lessons : []).map(function(l) { return l.file; });
              return Promise.all(files.map(function(f) { return fetch(f).then(function(r) { return r.json(); }); }));
            })
            .then(function(allLessons) {
              w.__DUO_LESSONS_CACHE = allLessons;
              var rootEl = document.getElementById('kan-duo-units-root');
              if (rootEl) {
                rootEl.innerHTML = renderDuoLessonsHTML(allLessons);
                scrollHomeToCurrent(document.getElementById('screen-host'), true);
              }
              return allLessons;
            })
            .catch(function() { w.__DUO_LESSONS_PROMISE = null; });
        } else {
          w.__DUO_LESSONS_PROMISE.then(function(allLessons) {
            if (!allLessons) return;
            var rootEl = document.getElementById('kan-duo-units-root');
            if (rootEl) {
              rootEl.innerHTML = renderDuoLessonsHTML(allLessons);
              scrollHomeToCurrent(document.getElementById('screen-host'), true);
            }
          });
        }
      }
      h += '</div>';
      h += '</div>'; // end kan-home-roadmap
      return h;
    }

    // سایر سطوح (HSK 2 تا 5) — مسیر دایره‌ای بر اساس ایستگاه‌ها
    var duoOffsets = [0, 44, 0, -44];
    var foundCurrentNode = false;
    getStations().forEach(function(station) {
      h += '  <div class="station-section kan-duo-unit kan-duo-unit--st-' + station.id + '" id="kan-st-' + station.id + '">';

      // بنر بالای هر ایستگاه / واحد
      h += '    <div class="kan-duo-unit-banner">';
      h += '      <div class="kan-duo-unit-head">';
      h += '        <div class="kan-duo-unit-title">' + station.title + '</div>';
      h += '        <span class="kan-duo-unit-badge">' + station.badge + '</span>';
      h += '      </div>';
      if (station.dragonQuote && station.dragonQuote.title) {
        h += '      <div class="kan-duo-unit-sub">' + station.dragonQuote.title + '</div>';
      }
      h += '    </div>';

      // مسیر دایره‌ای مارپیچ درس‌ها
      h += '    <div class="kan-duo-path-flow">';
      station.lessons.forEach(function(lesson, idx) {
        var isUnlocked = isLessonUnlocked(lesson.idx);
        var isDone = isLessonCompleted(lesson.idx);
        var isCurrent = false;
        if (isUnlocked && !isDone && !foundCurrentNode) {
          isCurrent = true;
          foundCurrentNode = true;
        }
        var offsetX = duoOffsets[idx % duoOffsets.length];
        var stateCls = !isUnlocked ? 'is-locked' : (isDone ? 'is-done' : (isCurrent ? 'is-current' : 'is-unlocked'));
        var iconSvg = !isUnlocked
          ? '<svg viewBox="0 0 24 24"><path d="M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zm-6 9c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm3.1-9H8.9V6c0-1.71 1.39-3.1 3.1-3.1 1.71 0 3.1 1.39 3.1 3.1v2z"/></svg>'
          : isDone
            ? '<svg viewBox="0 0 24 24"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/></svg>'
            : '<svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>';

        h += '      <div class="kan-duo-node-wrap" style="--duo-x:' + offsetX + 'px">';
        h += '        <div class="kan-duo-node ' + stateCls + '" data-lesson-idx="' + lesson.idx + '" data-lesson-num="' + lesson.numFa + '" role="button" tabindex="0" aria-label="' + lesson.numFa + ': ' + lesson.title + '">';
        if (isCurrent) {
          h += '          <div class="kan-duo-start-pill">شروع</div>';
        }
        h += '          <div class="kan-duo-node-ring">';
        h += '            <div class="kan-duo-node-circle">' + iconSvg + '</div>';
        h += '          </div>';
        h += '          <div class="kan-duo-node-label">';
        h += '            <div class="kan-duo-node-title">' + lesson.numFa + ' · ' + lesson.title + '</div>';
        h += '            <div class="kan-duo-node-zh">' + lesson.zh + ' · ' + lesson.py + '</div>';
        h += '          </div>';
        h += '        </div>';
        h += '      </div>';
      });

      // گره طلایی آزمون / مرور پایان ایستگاه روی همان مسیر دایره‌ای
      var rev = station.review;
      var lastLessonIdx = station.lessons[station.lessons.length - 1].idx;
      var trophyOffset = duoOffsets[station.lessons.length % duoOffsets.length];
      h += '      <div class="kan-duo-node-wrap" style="--duo-x:' + trophyOffset + 'px">';
      h += '        <div class="kan-duo-milestone" data-lesson-idx="' + lastLessonIdx + '" role="button" tabindex="0" aria-label="' + rev.title + '">';
      h += '          <div class="kan-duo-milestone-circle">';
      h += '            <svg viewBox="0 0 24 24"><path d="M19 5h-2V3H7v2H5c-1.1 0-2 .9-2 2v1c0 2.55 1.92 4.63 4.39 4.94.63 1.5 1.98 2.63 3.61 2.96V19H7v2h10v-2h-4v-3.1c1.63-.33 2.98-1.46 3.61-2.96C19.08 12.63 21 10.55 21 8V7c0-1.1-.9-2-2-2zM5 8V7h2v3.82C5.84 10.4 5 9.3 5 8zm14 0c0 1.3-.84 2.4-2 2.82V7h2v1z"/></svg>';
      h += '          </div>';
      h += '          <div class="kan-duo-node-label">';
      h += '            <div class="kan-duo-node-title is-gold">' + rev.title + '</div>';
      h += '            <div class="kan-duo-node-zh">' + rev.tag + '</div>';
      h += '          </div>';
      h += '        </div>';
      h += '      </div>';

      h += '    </div>'; // end kan-duo-path-flow
      h += '  </div>'; // end station-section
    });

    h += '</div>'; // end kan-home-roadmap
    return h;
  }

  function getHomeHTML() {
    return '<div class="scr scr-home scr--tabs hm hm--jr" style="padding:0; margin:0; width:100%; height:100%; overflow-y:auto; overflow-x:hidden;">' + renderHomeRoadmapHTML() + '</div>';
  }

  // ════════════════════════════════════════════════════════════
  // ۲. رندر نوار ناوبری پایین مینیمال با آیکون‌های وکتور تمیز و مدرن
  // ════════════════════════════════════════════════════════════
  var TABS_DATA = [
    { id: 'home', label: 'خانه', icon: 'tab-house', iconActive: 'tab-house' },
    { id: 'explore', label: 'کاوش', icon: 'tab-compass', iconActive: 'tab-compass-on' },
    { id: 'vocab', label: 'واژگان', icon: 'tab-book', iconActive: 'tab-book-on' },
    { id: 'library', label: 'کتابخانه', icon: 'library-big', iconActive: 'library-big' },
    { id: 'me', label: 'من', icon: 'tab-user', iconActive: 'tab-user-on' }
  ];

  function getTabIconHTML(iconName) {
    if (w.UI && typeof w.UI.icon === 'function') {
      return w.UI.icon(iconName, 21);
    }
    return '<span class="i" style="width:21px;height:21px;-webkit-mask-image:url(css/icons/' + iconName + '.svg);mask-image:url(css/icons/' + iconName + '.svg)"></span>';
  }

  function renderEnhancedTabbar(activeScreen) {
    var tabbar = document.getElementById('tabbar');
    if (!tabbar) return;
    tabbar.hidden = false;

    var cur = activeScreen || (w.App ? w.App.screen : 'home');

    // بهینه‌سازی عملکرد جهت جلوگیری از بازسازی مکرر DOM و رفع لگ تعویض تب‌ها
    var existingBtns = tabbar.querySelectorAll('.kan-tab-btn');
    if (existingBtns.length === TABS_DATA.length) {
      for (var bIdx = 0; bIdx < existingBtns.length; bIdx++) {
        var btn = existingBtns[bIdx];
        var isAct = (btn.getAttribute('data-tab') === cur);
        if (isAct) {
          btn.classList.add('active');
          btn.setAttribute('aria-current', 'page');
        } else {
          btn.classList.remove('active');
          btn.setAttribute('aria-current', 'false');
        }
      }
      return;
    }

    var html = '';
    TABS_DATA.forEach(function(tab) {
      var isActive = (tab.id === cur);
      var iconName = isActive ? tab.iconActive : tab.icon;
      html += '<button class="kan-tab-btn ' + (isActive ? 'active' : '') + '" data-tab="' + tab.id + '" data-act="go" data-arg=\'{"s":"' + tab.id + '"}\' type="button" aria-label="' + tab.label + '" aria-current="' + (isActive ? 'page' : 'false') + '">';
      html += '  <div class="kan-tab-icon-pill">';
      html += '    ' + getTabIconHTML(iconName);
      html += '  </div>';
      html += '  <span class="kan-tab-label">' + tab.label + '</span>';
      html += '</button>';
    });

    tabbar.innerHTML = html;
  }

  // تابع تغییر تب
  w.kanSelectTab = function(tabId) {
    if (w.App && w.App.screen === 'home' && tabId !== 'home') {
      saveHomeScrollTop();
    }
    if (w.App && typeof w.App.go === 'function') {
      w.App.go(tabId);
    } else if (w.App && typeof w.App.act === 'function') {
      w.App.act('go', {s: tabId});
    }
    renderEnhancedTabbar(tabId);
  };

  // تابع باز کردن درس
  w.kanOpenLesson = function(idx, customKey) {
    if (isSuspendedAccount()) {
      if (w.UI && w.UI.toast) w.UI.toast('حساب کاربری شما توسط مدیر مسدود شده است.');
      if (w.App && typeof w.App.go === 'function') w.App.go('auth', { replace: true });
      return;
    }
    var curCourse = getCurrentCourse();
    if (!isLessonUnlocked(idx)) {
      if (!isUserSignedIn()) {
        w.kanOpenLoginPrompt();
        return;
      }
      w.kanOpenProPaywall(curCourse, Number(idx) || 0);
      return;
    }
    if (curCourse === 'hsk1' && (idx === 'lesson0' || customKey === 'lesson0' || idx === -1 || idx === '-1')) {
      if (w.UnitSystem && typeof w.UnitSystem.openUnit === 'function') {
        w.UnitSystem.openUnit('hsk1', 0, 'lesson0');
        return;
      }
      if (w.App && typeof w.App.go === 'function') {
        w.App.go('pyIntro');
        return;
      }
    }
    var numIdx = Number(idx);
    if (isNaN(numIdx)) numIdx = 0;

    if (curCourse === 'hsk1' && numIdx === 0 && customKey !== 'lesson0') {
      w.location.href = 'lesson.html?lesson=1&direct=1&node=0';
      return;
    }

    if (w.UnitSystem && typeof w.UnitSystem.openUnit === 'function') {
      w.UnitSystem.openUnit(curCourse, numIdx, customKey);
      return;
    }
    if (w.App && typeof w.App.go === 'function') {
      w.App.go('unit');
    }
  };

  // پنجره دعوت به ورود برای کاربران مهمان (زمانی که هنوز لاگین نکرده‌اند)
  w.kanOpenLoginPrompt = function(lessonTitle) {
    if (isSuspendedAccount()) {
      if (w.UI && w.UI.toast) w.UI.toast('حساب کاربری شما توسط مدیر مسدود شده است.');
      if (w.App && typeof w.App.go === 'function') {
        w.App.v = w.App.v || {};
        w.App.v.authError = 'حساب کاربری شما توسط مدیر مسدود شده است.';
        w.App.go('auth', { replace: true });
      }
      return;
    }
    var existing = document.getElementById('kanLoginModal');
    if (existing) existing.remove();
    var existingPro = document.getElementById('kanProModal');
    if (existingPro) existingPro.remove();

    var titleHint = lessonTitle ? ('«' + lessonTitle + '»') : 'درس‌های بعدی';
    var modal = document.createElement('div');
    modal.id = 'kanLoginModal';
    modal.className = 'kan-pro-modal-overlay';
    modal.innerHTML =
      '<div class="kan-pro-sheet">' +
        '<button class="kan-pro-sheet-close" type="button" aria-label="بستن">✕</button>' +
        '<div class="kan-pro-crown-header">' +
          '<div class="kan-pro-crown-icon-big">🔐</div>' +
          '<h2 class="kan-pro-title">برای ادامه وارد حساب شوید</h2>' +
          '<p class="kan-pro-sub">برای باز کردن ' + titleHint + ' لطفاً وارد حساب کاربری خود شوید یا ثبت‌نام کنید.</p>' +
        '</div>' +
        '<div style="background:#ECFDF5;border:1.5px solid #A7F3D0;border-radius:18px;padding:15px 17px;margin-bottom:18px;text-align:right;">' +
          '<div style="font-size:13.5px;font-weight:900;color:#065F46;margin-bottom:6px;display:flex;align-items:center;gap:8px;">' +
            '<span>🎁</span>' +
            '<span>با ورود به حساب کاربری چه چیزی باز می‌شود؟</span>' +
          '</div>' +
          '<div style="font-size:12.5px;color:#047857;line-height:1.8;">' +
            '• تمام ۱۵ درس دوره <b>HSK 1</b> به صورت کامل و رایگان برایتان باز می‌شود.<br>' +
            '• پیشرفت، زنجیره مطالعه و واژه‌هایتان در حساب شما ذخیره می‌شود.' +
          '</div>' +
        '</div>' +
        '<button class="kan-pro-cta-btn" id="kanBtnGoLoginNow" type="button" style="background:linear-gradient(135deg, #059669 0%, #10B981 100%);display:flex;align-items:center;justify-content:center;gap:8px;box-shadow:0 10px 24px rgba(5,150,105,0.35);">' +
          '<span>👤</span>' +
          '<span>ورود به حساب کاربری / ثبت‌نام</span>' +
        '</button>' +
        '<button id="kanBtnCloseLoginPrompt" type="button" style="width:100%;height:42px;background:transparent;color:#64748B;border:none;font-size:13px;font-weight:800;cursor:pointer;margin-top:8px;font-family:inherit;">' +
          'بازگشت به درس اول' +
        '</button>' +
      '</div>';

    document.body.appendChild(modal);

    function closeLoginModal() {
      document.removeEventListener('keydown', onLoginEsc);
      if (modal && modal.parentNode) modal.remove();
    }
    function onLoginEsc(ev) {
      if (ev.key === 'Escape') closeLoginModal();
    }
    document.addEventListener('keydown', onLoginEsc);

    modal.addEventListener('click', function(e) {
      if (e.target === modal || e.target.closest('.kan-pro-sheet-close') || e.target.closest('#kanBtnCloseLoginPrompt')) {
        closeLoginModal();
        return;
      }
      if (e.target.closest('#kanBtnGoLoginNow')) {
        closeLoginModal();
        if (w.App && typeof w.App.go === 'function') {
          w.App.v = w.App.v || {};
          w.App.v.authMode = 'in';
          w.App.v.authError = '';
          w.App.go('auth');
        }
      }
    });
  };

  // ════════════════════════════════════════════════════════════
  // ۳. لیسنر رویدادهای کلیک گلوبال (Capture Phase)
  // تضمین عملکرد ۱۰۰٪ تمام دکمه‌ها بدون تداخل و بدون نیاز به inline onclick
  // ════════════════════════════════════════════════════════════
  
  // باز کردن مودال مدرن انتخاب سطح (HSK 1 / HSK 2)
  // هدایت به وب‌سایت جهت خرید و پرداخت اشتراک ویژه (مطابق قوانین پرداخت وب‌سایت)
  w.kanGoToPaymentGateway = function(planId, targetLevel) {
    var existingModal = document.getElementById('kanProModal');
    if (existingModal) existingModal.remove();

    var websiteUrl = (typeof location !== 'undefined' && /^https?:/i.test(location.protocol) && location.hostname && location.hostname !== 'localhost' && location.hostname !== '127.0.0.1')
      ? (location.origin + "/#pricing")
      : "https://www.chinifarsi.ir/#pricing";
    try {
      if (window.Capacitor && window.Capacitor.isNativePlatform && window.Capacitor.isNativePlatform()) {
        window.open(websiteUrl, "_system");
      } else {
        window.open(websiteUrl, "_blank");
      }
    } catch(e) {
      location.href = websiteUrl;
    }
  };

  // باز کردن پنجره اختصاصی و شکیل راهنمای خرید اشتراک chinifa PRO در وب‌سایت chinifarsi
  w.kanOpenProPaywall = function(targetLevel, targetLessonIdx) {
    var existing = document.getElementById('kanProModal');
    if (existing) existing.remove();

    var targetName = targetLevel === 'hsk5' ? 'سطح ۵ (HSK 5)' : (targetLevel === 'hsk4' ? 'سطح ۴ (HSK 4)' : (targetLevel === 'hsk3' ? 'سطح ۳ (HSK 3)' : (targetLevel === 'hsk2' ? 'سطح ۲ (HSK 2)' : 'سطوح پیشرفته')));

    var modal = document.createElement('div');
    modal.id = 'kanProModal';
    modal.className = 'kan-pro-modal-overlay';
    modal.innerHTML = 
      '<div class="kan-pro-sheet">' +
        '<button class="kan-pro-sheet-close" type="button" aria-label="بستن">✕</button>' +
        '<div class="kan-pro-crown-header">' +
          '<div class="kan-pro-crown-icon-big">👑</div>' +
          '<h2 class="kan-pro-title">اشتراک ویژه chinifa PRO</h2>' +
          '<p class="kan-pro-sub">تمامی درس‌های ' + targetName + ' ویژه اشتراک <b>PRO</b> است! برای باز شدن کامل دوره‌های HSK 2 تا HSK 5، لطفاً اشتراک را از وب‌سایت chinifarsi تهیه کنید.</p>' +
        '</div>' +

        '<div style="background:#F0FDF4;border:1.5px solid #BBF7D0;border-radius:18px;padding:16px 18px;margin-bottom:16px;text-align:right;">' +
          '<div style="font-size:14px;font-weight:900;color:#166534;margin-bottom:8px;display:flex;align-items:center;gap:8px;">' +
            '<span>🌐</span>' +
            '<span>مراحل پرداخت و فعال‌سازی در وب‌سایت:</span>' +
          '</div>' +
          '<div style="font-size:12.5px;color:#15803D;line-height:1.8;">' +
            '۱. روی دکمه <b>«خرید اشتراک در وب‌سایت»</b> کلیک کنید.<br>' +
            '۲. در سایت وارد حساب خود شوید (یا با ایمیل لاگین کنید).<br>' +
            '۳. پلن دلخواه را انتخاب و پرداخت کنید.<br>' +
            '۴. با همان ایمیل در اپلیکیشن وارد شوید تا تمامی درس‌ها آنی باز شوند.' +
          '</div>' +
        '</div>' +

        '<div class="kan-pro-benefits">' +
          '<div class="kan-pro-benefit-row">' +
            '<span class="kan-pro-check-circle">✓</span>' +
            '<span>دسترسی به تمام ۶۰ درس HSK 2 تا HSK 5</span>' +
          '</div>' +
          '<div class="kan-pro-benefit-row">' +
            '<span class="kan-pro-check-circle">✓</span>' +
            '<span>بیش از ۲۸۰۰ واژه تخصصی با صوت و آزمون تعاملی</span>' +
          '</div>' +
          '<div class="kan-pro-benefit-row">' +
            '<span class="kan-pro-check-circle">✓</span>' +
            '<span>۳۲۰ نکته گرامری پیشرفته و پشتیبانی اختصاصی</span>' +
          '</div>' +
        '</div>' +

        '<button class="kan-pro-cta-btn" id="kanBtnGoWebsitePay" type="button" style="background:linear-gradient(135deg, #059669 0%, #10B981 100%);display:flex;align-items:center;justify-content:center;gap:8px;box-shadow:0 10px 24px rgba(5,150,105,0.35);">' +
          '<span>🌐</span>' +
          '<span>ورود به سایت و خرید اشتراک</span>' +
        '</button>' +

        '<button id="kanBtnAlreadyPaid" type="button" style="width:100%;height:46px;background:#F1F5F9;color:#0F172A;border:1.5px solid #CBD5E1;border-radius:14px;font-size:13px;font-weight:800;cursor:pointer;margin-top:10px;font-family:inherit;display:flex;align-items:center;justify-content:center;gap:6px;">' +
          '<span>👤</span>' +
          '<span>قبلاً در سایت خریده‌ام (ورود به حساب کاربری)</span>' +
        '</button>' +

        '<button id="kanBtnTryFreeLesson1" type="button" style="width:100%;height:40px;background:transparent;color:#059669;border:none;font-size:12.5px;font-weight:800;cursor:pointer;margin-top:6px;font-family:inherit;">' +
          '← بازگشت به دوره رایگان HSK 1' +
        '</button>' +
      '</div>';

    document.body.appendChild(modal);

    function closeProModal() {
      document.removeEventListener('keydown', onProEsc);
      if (modal && modal.parentNode) modal.remove();
    }
    function onProEsc(ev) {
      if (ev.key === 'Escape') closeProModal();
    }
    document.addEventListener('keydown', onProEsc);

    var closeBtnEl = modal.querySelector('.kan-pro-sheet-close');
    if (closeBtnEl) {
      closeBtnEl.addEventListener('click', function(ev) {
        ev.preventDefault();
        ev.stopPropagation();
        closeProModal();
      });
    }

    modal.addEventListener('click', function(e) {
      if (e.target === modal || e.target.closest('.kan-pro-sheet-close')) {
        closeProModal();
        return;
      }

      // کلیک روی ورود به سایت
      var goWebBtn = e.target.closest('#kanBtnGoWebsitePay');
      if (goWebBtn) {
        closeProModal();
        w.kanGoToPaymentGateway('annual', targetLevel);
        return;
      }

      // کلیک روی ورود به حساب
      var loginBtn = e.target.closest('#kanBtnAlreadyPaid');
      if (loginBtn) {
        closeProModal();
        if (w.App && typeof w.App.go === 'function') {
          w.App.go('auth');
        } else if (w.Sync && typeof w.Sync.openSignIn === 'function') {
          w.Sync.openSignIn();
        }
        return;
      }

      // کلیک روی بازگشت به HSK 1
      var freeBtn = e.target.closest('#kanBtnTryFreeLesson1');
      if (freeBtn) {
        closeProModal();
        if (typeof w.kanSelectCourseLevel === 'function') {
          w.kanSelectCourseLevel('hsk1');
        }
        return;
      }
    });
  };

  w.kanOpenLevelPicker = function() {
    var curCourse = getCurrentCourse();
    var isPro = isProUser();
    var existing = document.getElementById('kanLevelModal');
    if (existing) existing.remove();

    var modal = document.createElement('div');
    modal.id = 'kanLevelModal';
    modal.className = 'kan-level-modal-overlay';
    modal.innerHTML = 
      '<div class="kan-level-modal-sheet">' +
        '<div class="kan-level-modal-header">' +
          '<div class="kan-level-modal-title">انتخاب سطح آموزشی (دوره HSK)</div>' +
          '<button class="kan-level-modal-close" type="button" aria-label="بستن">✕</button>' +
        '</div>' +
        '<div class="kan-level-options">' +
          '<div class="kan-level-card ' + (curCourse === 'hsk1' ? 'is-active' : '') + '" data-level="hsk1">' +
            '<div class="kan-level-card-left">' +
              '<div class="kan-level-icon-badge kan-level-hsk1">HSK 1</div>' +
              '<div class="kan-level-card-info">' +
                '<div class="kan-level-card-name-row">' +
                  '<span class="kan-level-card-name">سطح ۱: مقدماتی (HSK 1)</span>' +
                  '<span class="kan-level-tag-free">رایگان</span>' +
                '</div>' +
                '<div class="kan-level-card-sub">۱۵ درس · ۱۵۰ واژه · الفبا و مکالمات پایه</div>' +
              '</div>' +
            '</div>' +
            (curCourse === 'hsk1' ? '<div class="kan-level-check-icon">✓</div>' : '<div class="kan-level-radio"></div>') +
          '</div>' +

          '<div class="kan-level-card is-locked" data-level="hsk2" style="opacity:0.65;cursor:not-allowed;">' +
            '<div class="kan-level-card-left">' +
              '<div class="kan-level-icon-badge kan-level-hsk2">HSK 2</div>' +
              '<div class="kan-level-card-info">' +
                '<div class="kan-level-card-name-row">' +
                  '<span class="kan-level-card-name">سطح ۲: متوسط مقدماتی (HSK 2)</span>' +
                  '<span class="kan-level-tag-free" style="background:#F1F5F9;color:#64748B;">🔒 به‌زودی</span>' +
                '</div>' +
                '<div class="kan-level-card-sub">۱۵ درس · ۳۰۰ واژه · سفر، کار، احساسات و گرامر</div>' +
              '</div>' +
            '</div>' +
            '<div class="kan-level-radio" style="opacity:0.4;">🔒</div>' +
          '</div>' +

          '<div class="kan-level-card is-locked" data-level="hsk3" style="opacity:0.65;cursor:not-allowed;">' +
            '<div class="kan-level-card-left">' +
              '<div class="kan-level-icon-badge kan-level-hsk3">HSK 3</div>' +
              '<div class="kan-level-card-info">' +
                '<div class="kan-level-card-name-row">' +
                  '<span class="kan-level-card-name">سطح ۳: متوسط (HSK 3)</span>' +
                  '<span class="kan-level-tag-free" style="background:#F1F5F9;color:#64748B;">🔒 به‌زودی</span>' +
                '</div>' +
                '<div class="kan-level-card-sub">۱۵ درس · ۶۰۰ واژه · متون، گرامرهای پیشرفته و مکالمه</div>' +
              '</div>' +
            '</div>' +
            '<div class="kan-level-radio" style="opacity:0.4;">🔒</div>' +
          '</div>' +

          '<div class="kan-level-card is-locked" data-level="hsk4" style="opacity:0.65;cursor:not-allowed;">' +
            '<div class="kan-level-card-left">' +
              '<div class="kan-level-icon-badge kan-level-hsk4">HSK 4</div>' +
              '<div class="kan-level-card-info">' +
                '<div class="kan-level-card-name-row">' +
                  '<span class="kan-level-card-name">سطح ۴: پیشرفته و کاری (HSK 4)</span>' +
                  '<span class="kan-level-tag-free" style="background:#F1F5F9;color:#64748B;">🔒 به‌زودی</span>' +
                '</div>' +
                '<div class="kan-level-card-sub">۱۵ درس · ۶۰۰ واژه · جامعه، فناوری، مدیریت و آزمون HSK 4</div>' +
              '</div>' +
            '</div>' +
            '<div class="kan-level-radio" style="opacity:0.4;">🔒</div>' +
          '</div>' +

          '<div class="kan-level-card is-locked" data-level="hsk5" style="opacity:0.65;cursor:not-allowed;">' +
            '<div class="kan-level-card-left">' +
              '<div class="kan-level-icon-badge kan-level-hsk5">HSK 5</div>' +
              '<div class="kan-level-card-info">' +
                '<div class="kan-level-card-name-row">' +
                  '<span class="kan-level-card-name">سطح ۵: فوق‌پیشرفته و تخصصی (HSK 5)</span>' +
                  '<span class="kan-level-tag-free" style="background:#F1F5F9;color:#64748B;">🔒 به‌زودی</span>' +
                '</div>' +
                '<div class="kan-level-card-sub">۱۵ درس · ۱۳۰۰ واژه · تحلیل ادبی، بوم‌شناسی، تجارت و تسلط جامع</div>' +
              '</div>' +
            '</div>' +
            '<div class="kan-level-radio" style="opacity:0.4;">🔒</div>' +
          '</div>' +
        '</div>' +
      '</div>';

    document.body.appendChild(modal);

    modal.addEventListener('click', function(e) {
      if (e.target === modal || e.target.closest('.kan-level-modal-close')) {
        modal.remove();
        return;
      }
      var card = e.target.closest('.kan-level-card');
      if (card) {
        var lvl = card.getAttribute('data-level');
        if (lvl) {
          modal.remove();
          w.kanSelectCourseLevel(lvl);
        }
      }
    });
  };

  function showPendingStreakCelebrate() {
    try {
      var days = localStorage.getItem('chinifa_streak_celebrate_pending');
      if (!days) return;
      localStorage.removeItem('chinifa_streak_celebrate_pending');
      var n = Math.max(1, parseInt(days, 10) || 1);
      if (document.getElementById('kanStreakCelebrateModal')) return;
      var modal = document.createElement('div');
      modal.id = 'kanStreakCelebrateModal';
      modal.className = 'kan-level-modal-backdrop';
      modal.style.cssText = 'position:fixed;inset:0;z-index:9999;background:rgba(15,23,42,0.65);display:flex;align-items:center;justify-content:center;padding:20px;';
      var nFa = w.toFaDigits ? w.toFaDigits(n) : String(n);
      modal.innerHTML =
        '<div class="kan-level-modal-card" style="background:#FFFFFF;border-radius:24px;padding:24px 20px;max-width:340px;width:100%;text-align:center;box-shadow:0 20px 50px rgba(0,0,0,0.22);direction:rtl;">' +
          '<img src="' + BASE + 'mascot/cheer.svg" alt="فیل چینی‌فا" style="width:116px;height:116px;object-fit:contain;margin:0 auto 10px;display:block;">' +
          '<div style="display:inline-flex;align-items:center;gap:6px;background:#FFF7ED;border:1.5px solid #FED7AA;color:#C2410C;font-weight:900;font-size:13px;padding:5px 14px;border-radius:999px;margin-bottom:10px;">🔥 زنجیرهٔ ' + nFa + ' روزه</div>' +
          '<h3 style="margin:0 0 8px;font-size:19px;font-weight:900;color:#0F172A;">آفرین! امروز هم درس خواندی 💪</h3>' +
          '<p style="margin:0 0 18px;font-size:13.5px;line-height:1.75;color:#475569;font-weight:600;">اولین مرحلهٔ امروزت با موفقیت ثبت شد. ادامه بده تا زنجیرهٔ یادگیری‌ات هر روز قوی‌تر بشه!</p>' +
          '<button type="button" id="kanStreakCelebrateOk" style="width:100%;padding:13px;border:0;border-radius:14px;background:#10B981;color:#FFFFFF;font-size:15px;font-weight:800;box-shadow:0 4px 0 #059669;cursor:pointer;">عالیه، ادامه می‌دم!</button>' +
        '</div>';
      document.body.appendChild(modal);
      var closeBtn = document.getElementById('kanStreakCelebrateOk');
      if (closeBtn) closeBtn.onclick = function() { modal.remove(); };
      modal.onclick = function(ev) { if (ev.target === modal) modal.remove(); };
    } catch (_) {}
  }

  var LAST_STUDY_KEY = 'chinifa_last_study_state';
  var HOME_SCROLL_PREFIX = 'chinifa_home_scroll_';

  function getLastStudyState() {
    try {
      var raw = localStorage.getItem(LAST_STUDY_KEY);
      var parsed = raw ? JSON.parse(raw) : null;
      return (parsed && typeof parsed === 'object') ? parsed : {};
    } catch (_) {
      return {};
    }
  }

  function saveLastStudyState(patch) {
    try {
      var prev = getLastStudyState();
      var next = Object.assign({}, prev, patch || {}, { updatedAt: Date.now() });
      localStorage.setItem(LAST_STUDY_KEY, JSON.stringify(next));
      return next;
    } catch (_) {
      return {};
    }
  }
  w.kanSaveLastStudyState = saveLastStudyState;
  w.kanGetLastStudyState = getLastStudyState;

  function getHomeScrollContainer(host) {
    var h = host || document.getElementById('screen-host');
    if (!h) return null;
    return h.querySelector('.scr.scr-home') || h.querySelector('.scr');
  }

  function saveHomeScrollTop(host) {
    try {
      if (w.App && w.App.screen !== 'home') return;
      var scr = getHomeScrollContainer(host);
      if (!scr || scr.scrollHeight <= scr.clientHeight + 4) return;
      var top = Math.max(0, Math.round(scr.scrollTop || 0));
      var curCourse = getCurrentCourse();
      localStorage.setItem(HOME_SCROLL_PREFIX + curCourse, String(top));
      var cur = getLastStudyState();
      var patch = { course: curCourse, homeScrollTop: top };
      if (!cur.mode || cur.mode === 'home') patch.mode = 'home';
      saveLastStudyState(patch);
    } catch (_) {}
  }

  var _homeScrollTimer = null;
  function bindHomeScrollSave(host) {
    var scr = getHomeScrollContainer(host);
    if (!scr || scr.__kanScrollBound) return;
    scr.__kanScrollBound = true;
    scr.addEventListener('scroll', function() {
      if (_homeScrollTimer) clearTimeout(_homeScrollTimer);
      _homeScrollTimer = setTimeout(function() {
        saveHomeScrollTop(host);
      }, 80);
    }, { passive: true });
  }

  if (!w.__kanHomeLifecycleBound) {
    w.__kanHomeLifecycleBound = true;
    var flushStudyState = function() {
      if (w.App && w.App.screen === 'home') {
        saveHomeScrollTop();
      }
    };
    document.addEventListener('visibilitychange', function() {
      if (document.visibilityState === 'hidden') flushStudyState();
    });
    w.addEventListener('pagehide', flushStudyState);
    w.addEventListener('beforeunload', flushStudyState);
  }

  function centerElementInScroll(scr, el) {
    if (!scr || !el) return false;
    var scrRect = scr.getBoundingClientRect();
    var elRect = el.getBoundingClientRect();
    if (!scrRect.height) return false;
    var targetTop = scr.scrollTop + (elRect.top - scrRect.top) - (scrRect.height / 2) + (elRect.height / 2);
    scr.scrollTop = Math.max(0, Math.round(targetTop));
    return true;
  }

  function scrollHomeToCurrent(host, forceRestore) {
    var h = host || document.getElementById('screen-host');
    if (!h) return;
    bindHomeScrollSave(h);
    var scr = getHomeScrollContainer(h);
    if (!scr) return;
    if (!forceRestore && scr.__kanRestoredOnce) {
      showPendingStreakCelebrate();
      return;
    }

    var attemptRestore = function(attempt) {
      var s = getHomeScrollContainer(h);
      if (!s) return;
      bindHomeScrollSave(h);
      if (s.scrollHeight <= s.clientHeight + 4) {
        if (attempt < 8) {
          setTimeout(function() { attemptRestore(attempt + 1); }, 60);
        }
        return;
      }

      var curCourse = getCurrentCourse();
      var st = getLastStudyState();
      var savedCourseTop = null;
      try {
        var rawTop = localStorage.getItem(HOME_SCROLL_PREFIX + curCourse);
        if (rawTop !== null && rawTop !== '') {
          var parsedTop = parseInt(rawTop, 10);
          if (!isNaN(parsedTop) && parsedTop >= 0) savedCourseTop = parsedTop;
        }
      } catch (_) {}
      if (savedCourseTop === null && st && st.course === curCourse && typeof st.homeScrollTop === 'number' && st.homeScrollTop >= 0) {
        savedCourseTop = st.homeScrollTop;
      }

      var restored = false;
      if (savedCourseTop !== null && savedCourseTop > 0 && savedCourseTop < s.scrollHeight) {
        s.scrollTop = savedCourseTop;
        restored = true;
      } else if (st && st.course === curCourse && st.lesson != null) {
        var nodeSel = (st.node != null)
          ? '[data-duo-lesson="' + st.lesson + '"][data-duo-node="' + st.node + '"]'
          : null;
        var targetEl = (nodeSel && s.querySelector(nodeSel))
          || s.querySelector('#kan-duo-lesson-' + st.lesson)
          || s.querySelector('[data-lesson-idx="' + Math.max(0, Number(st.lesson) - 1) + '"]');
        if (targetEl) {
          restored = centerElementInScroll(s, targetEl);
        }
      }

      if (!restored) {
        var cur = s.querySelector('.node-btn.is-current') || s.querySelector('.kan-duo-node.is-current') || s.querySelector('.is-current');
        if (cur) {
          centerElementInScroll(s, cur);
        }
      }
      s.__kanRestoredOnce = true;
      showPendingStreakCelebrate();
    };

    requestAnimationFrame(function() {
      attemptRestore(0);
    });
  }

  w.renderEnhancedHome = function() {
    if (w.App && w.App.screen !== 'home') {
      if (typeof w.App.rerender === 'function') {
        try { w.App.rerender(); } catch(e) {}
      }
      return;
    }
    var host = document.getElementById('screen-host');
    if (host) {
      host.innerHTML = getHomeHTML();
      host.setAttribute('data-screen', 'home');
      scrollHomeToCurrent(host);
    }
    var tabbar = document.getElementById('tabbar');
    if (tabbar && !tabbar.hidden) {
      renderEnhancedTabbar('home');
    }
  };

  w.kanSelectCourseLevel = function(level) {
    var modal = document.getElementById('kanLevelModal');
    if (modal) modal.remove();
    if (level && level !== 'hsk1') {
      if (w.UI && w.UI.toast) w.UI.toast('سطح‌های HSK 2 تا HSK 5 فعلاً قفل هستند و به‌زودی اضافه می‌شوند');
      return;
    }
    level = 'hsk1';
    var lvlLabel = 'HSK 1';
    try {
      localStorage.setItem('chinifa_current_course', level);
      if (w.Store && w.Store.set) {
        w.Store.set({ currentCourse: level, level: lvlLabel });
      }
    } catch(e) {}

    if (w.UnitSystem && w.UnitSystem.runner) {
      w.UnitSystem.runner.unitKey = level + ':0';
    }

    w.renderEnhancedHome();
    if (w.UI && w.UI.toast) {
      w.UI.toast('دوره آموزشی به ' + lvlLabel + ' تغییر یافت.');
    }
  };

  function handleGlobalTap(e) {
    // ۱. بررسی کلیک روی تب‌های بار پایین
    var tabBtn = e.target.closest('.kan-tab-btn');
    if (tabBtn) {
      var tabId = tabBtn.getAttribute('data-tab');
      if (tabId) {
        e.preventDefault();
        e.stopPropagation();
        w.kanSelectTab(tabId);
        return;
      }
    }

    // ۱.۵ بررسی کلیک روی گره‌های مسیر دایره‌ای (درس ۱ تا ۳)
    var duoNodeEl = e.target.closest('[data-duo-lesson][data-duo-node]');
    if (duoNodeEl) {
      e.preventDefault();
      e.stopPropagation();
      if (duoNodeEl.classList.contains('is-locked') || duoNodeEl.disabled || duoNodeEl.getAttribute('aria-disabled') === 'true') {
        return;
      }
      var dLesson = duoNodeEl.getAttribute('data-duo-lesson');
      var dNode = duoNodeEl.getAttribute('data-duo-node');
      saveHomeScrollTop();
      saveLastStudyState({
        mode: 'lesson',
        course: getCurrentCourse(),
        lesson: Number(dLesson) || 1,
        node: Number(dNode) || 0,
        roundIdx: 0,
        stepIdx: 0
      });
      var isPrevMode = w.location && w.location.search && w.location.search.indexOf('previewDuo=1') >= 0;
      if (isPrevMode) {
        w.location.href = 'lesson.html?file=content/experimental/_preview_lesson.json&direct=1&prev=1&node=' + encodeURIComponent(dNode);
      } else if (String(dLesson) === '1' && String(dNode) === '0' && w.CourseIntro && typeof w.CourseIntro.isSeen === 'function' && !w.CourseIntro.isSeen()) {
        w.CourseIntro.open({ afterLesson: true });
      } else {
        w.location.href = 'lesson.html?lesson=' + encodeURIComponent(dLesson) + '&direct=1&node=' + encodeURIComponent(dNode);
      }
      return;
    }

    // ۲. بررسی کلیک روی کارت‌های درس، گره‌های دایره‌ای یا کادرهای آزمون مرور
    var lessonEl = e.target.closest('.lesson-card-item, .milestone-review-box, .kan-duo-node, .kan-duo-milestone');
    if (lessonEl) {
      var lessonIdx = lessonEl.getAttribute('data-lesson-idx');
      if (lessonIdx !== null && lessonIdx !== undefined) {
        e.preventDefault();
        e.stopPropagation();
        var numFa = lessonEl.getAttribute('data-lesson-num') || ('درس ' + (parseInt(lessonIdx, 10) + 1));
        if (lessonIdx === "lesson0") {
          saveHomeScrollTop();
          if (isLessonUnlocked("lesson0")) {
            w.kanOpenLesson("lesson0");
          } else if (!isUserSignedIn()) {
            w.kanOpenLoginPrompt(numFa);
          } else {
            w.kanOpenProPaywall(getCurrentCourse(), 0);
          }
        } else {
          var num = parseInt(lessonIdx, 10);
          saveHomeScrollTop();
          saveLastStudyState({ course: getCurrentCourse(), lesson: (isNaN(num) ? 1 : num + 1) });
          if (isLessonUnlocked(num)) {
            w.kanOpenLesson(num);
          } else if (!isUserSignedIn()) {
            w.kanOpenLoginPrompt(numFa);
          } else {
            w.kanOpenProPaywall(getCurrentCourse(), num);
          }
        }
        return;
      }
    }

    // ۴. بررسی کلیک روی چیپ Streak / عملکرد ماهانه
    var streakBtn = e.target.closest('.kan-chip-streak');
    if (streakBtn) {
      e.preventDefault();
      e.stopPropagation();
      if (w.App && typeof w.App.go === 'function') {
        w.App.go('week');
      }
      return;
    }

    // ۴.۵ دکمه بستن صفحه زنجیره و عملکرد ماهانه (✕)
    var wkBackBtn = e.target.closest('.wk-top__btn[data-act="back"]');
    if (wkBackBtn) {
      e.preventDefault();
      e.stopPropagation();
      if (w.App && typeof w.App.go === 'function') {
        w.App.go('home');
      }
      return;
    }

    // بررسی کلیک روی بنر ارتقا به پرو
    var proBanner = e.target.closest('.kan-pro-roadmap-banner, [data-act="openProPaywall"]');
    if (proBanner) {
      e.preventDefault();
      e.stopPropagation();
      w.kanOpenProPaywall(getCurrentCourse());
      return;
    }

    // ۵. بررسی کلیک روی چیپ Level / انتخاب سطح دوره
    var levelBtn = e.target.closest('.kan-level-chip');
    if (levelBtn) {
      e.preventDefault();
      e.stopPropagation();
      w.kanOpenLevelPicker();
      return;
    }

    // ۵.۵ تغییر تم روز / شب
    var themeToggleBtn = e.target.closest('[data-act="toggleDuoTheme"]');
    if (themeToggleBtn) {
      e.preventDefault();
      e.stopPropagation();
      var nextVal = document.documentElement.getAttribute('data-duo-theme') === '1' ? '0' : '1';
      document.documentElement.setAttribute('data-duo-theme', nextVal);
      try { localStorage.setItem('chinifa_duo_theme', nextVal); } catch (_) {}
      var metaTheme = document.querySelector('meta[name="theme-color"]');
      if (metaTheme) metaTheme.setAttribute('content', nextVal === '1' ? '#131F24' : '#0FA968');
      themeToggleBtn.textContent = nextVal === '1' ? '☀️' : '🌙';
      return;
    }

    // ۵.۶ باز کردن بخش معرفی کتاب و شخصیت‌ها
    var introBtn = e.target.closest('[data-act="openCourseIntro"]');
    if (introBtn) {
      e.preventDefault();
      e.stopPropagation();
      if (w.CourseIntro && typeof w.CourseIntro.open === 'function') {
        w.CourseIntro.open({ afterLesson: false });
      }
      return;
    }

    // ۵.۵ تغییر تم روشن/تیره (تستی و قابل بازگشت)
    var themeBtn = e.target.closest('[data-act="toggleDuoTheme"]');
    if (themeBtn) {
      e.preventDefault();
      e.stopPropagation();
      var nextVal = document.documentElement.getAttribute('data-duo-theme') === '1' ? '0' : '1';
      document.documentElement.setAttribute('data-duo-theme', nextVal);
      try { localStorage.setItem('chinifa_duo_theme', nextVal); } catch (_) {}
      var metaTheme = document.querySelector('meta[name="theme-color"]');
      if (metaTheme) metaTheme.setAttribute('content', nextVal === '1' ? '#131F24' : '#0FA968');
      themeBtn.textContent = nextVal === '1' ? '☀️ روشن' : '🌙 تیره';
      return;
    }

    // ۶. دکمه بازگشت شناور درون درس‌ها و زیردرس‌ها
    var backBtn = e.target.closest('.screen-back-btn');
    if (backBtn) {
      var act = backBtn.getAttribute('data-act');
      var argStr = backBtn.getAttribute('data-arg');
      e.preventDefault();
      e.stopPropagation();
      if (act === 'unitGoPath') {
        if (w.UnitActions && typeof w.UnitActions.unitGoPath === 'function') {
          w.UnitActions.unitGoPath();
          return;
        }
        if (w.UnitSystem && typeof w.UnitSystem.unitGoPath === 'function') {
          w.UnitSystem.unitGoPath();
          return;
        }
      }
      if (argStr) {
        try {
          var parsed = JSON.parse(argStr);
          if (parsed && parsed.s && w.App && typeof w.App.go === 'function') {
            w.App.go(parsed.s);
            return;
          }
        } catch (err) {}
      }
      if (w.App && typeof w.App.go === 'function') {
        w.App.go('home');
      }
      return;
    }

    // ۷. کلیک روی ۴ جزیره معلق درس (واژگان، گرامر، تلفظ، مکالمه)
    var podEl = e.target.closest('.subtask-interactive-pod');
    if (podEl) {
      var pAct = podEl.getAttribute('data-act');
      var pArgStr = podEl.getAttribute('data-arg');
      var pArg = {};
      if (pArgStr) try { pArg = JSON.parse(pArgStr); } catch(err) {}
      e.preventDefault();
      e.stopPropagation();
      if ((pAct === 'go' || (pArg && pArg.s)) && w.App && typeof w.App.go === 'function') {
        w.App.go((pArg && pArg.s) || (pAct === 'go' ? pArgStr : 'home'));
      } else if (pAct === 'unitSelectSection' && w.UnitSystem && typeof w.UnitSystem.unitSelectSection === 'function') {
        w.UnitSystem.unitSelectSection(pArg);
      } else if (pAct === 'unitLockedToast' && w.UI && typeof w.UI.toast === 'function') {
        w.UI.toast('بخش ' + (pArg.name || '') + ' قفل است. ابتدا بخش قبل را کامل کنید.');
      }
      return;
    }

    // ۸. کلیک روی کارت‌های مراحل تمرین زیردرس
    var stageCard = e.target.closest('.practice-stage-card');
    if (stageCard) {
      var sAct = stageCard.getAttribute('data-act');
      var sArgStr = stageCard.getAttribute('data-arg');
      var sArg = {};
      if (sArgStr) try { sArg = JSON.parse(sArgStr); } catch(err) {}
      e.preventDefault();
      e.stopPropagation();
      if ((sAct === 'unitStartExercise' || sAct === 'unitStartMiniPath') && w.UnitActions && typeof w.UnitActions.unitStartExercise === 'function') {
        w.UnitActions.unitStartExercise(sArg);
      } else if ((sAct === 'unitStartExercise' || sAct === 'unitStartMiniPath') && w.UnitSystem && typeof w.UnitSystem.unitStartMiniPath === 'function') {
        w.UnitSystem.unitStartMiniPath(sArg);
      } else if ((sAct === 'unitLockedToast' || sAct === 'unitLockedMiniToast') && w.UI && typeof w.UI.toast === 'function') {
        w.UI.toast('این مرحله قفل است. ابتدا مراحل قبل را به پایان برسانید.');
      }
      return;
    }
  }

  document.addEventListener('click', handleGlobalTap, true);

  // ════════════════════════════════════════════════════════════
  // ۴. اتصال مستقیم به سیستم SCREENS و موتور رندر chinifa
  // ════════════════════════════════════════════════════════════
  function setupScreensOverride() {
    if (!w.SCREENS) w.SCREENS = {};

    w.SCREENS.home = {
      render: function() {
        return getHomeHTML();
      },
      update: function(host) {
        if (w.App && w.App.screen !== 'home') {
          return false;
        }
        var rm = host && host.querySelector('.kan-home-roadmap');
        if (!rm) {
          return false;
        }
        if (rm.getAttribute('data-sig') !== getHomeStateSig()) {
          return false;
        }
        return true;
      },
      after: function(host) {
        // اطمینان از اسکرول و وضعیت تب‌بار
        saveLastStudyState({ mode: 'home', course: getCurrentCourse() });
        var tabbar = document.getElementById('tabbar');
        if (tabbar && !tabbar.hidden) {
          renderEnhancedTabbar('home');
        }
        scrollHomeToCurrent(host, true);
        try {
          var je = localStorage.getItem('chinifa_duo_just_earned');
          if (je) {
            localStorage.removeItem('chinifa_duo_just_earned');
            var info = JSON.parse(je);
            if (info && info.xp && Date.now() - (info.ts || 0) < 30000 && w.UI && w.UI.toast) {
              setTimeout(function() {
                w.UI.toast('آفرین! امروز تمرین کردی · +' + info.xp + ' XP' + (info.streak ? ' · زنجیره ' + info.streak + ' روز 🔥' : ''), { light: true });
              }, 250);
            }
          }
        } catch(_) {}
      }
    };
  }

  function applyEnhancements() {
    if (!w.App) return;
    try { if (w.Capacitor && w.Capacitor.Plugins && w.Capacitor.Plugins.SplashScreen) w.Capacitor.Plugins.SplashScreen.hide(); if (w.navigator && w.navigator.splashscreen) w.navigator.splashscreen.hide(); } catch(e){}

    setupScreensOverride();

    // ۱. بررسی صفحه خانه: اگر کاربر در خانه است و هنوز نقشه کامل نیست، تزریق فوری
    if (w.App.screen === 'home') {
      var host = document.getElementById('screen-host');
      if (host) {
        var roadmap = host.querySelector('.kan-home-roadmap');
        if (!roadmap) {
          host.innerHTML = getHomeHTML();
          scrollHomeToCurrent(host, true);
        } else {
          scrollHomeToCurrent(host, false);
        }
      }
    }

    // ۲. به‌روزرسانی نوار پایین ۶ گزینه‌ای سه‌بعدی
    var tabbar = document.getElementById('tabbar');
    if (tabbar && !tabbar.hidden) {
      renderEnhancedTabbar(w.App.screen);
    }
  }

  function hookLifecycle() {
    if (!w.App || (typeof w.App.rerender !== 'function' && typeof w.App.go !== 'function')) {
      return setTimeout(hookLifecycle, 50);
    }

    setupScreensOverride();

    // ۱. هوک App.go جهت ناوبری بدون خطا
    if (typeof w.App.go === 'function') {
      var origGo = w.App.go;
      w.App.go = function(screen, opts) {
        var ret = origGo.apply(this, arguments);
        if (w.App && w.App.screen === 'home') {
          applyEnhancements();
        }
        return ret;
      };
    }

    // ۲. هوک App.rerender اصلی اپلیکیشن
    if (typeof w.App.rerender === 'function') {
      var origRerender = w.App.rerender;
      w.App.rerender = function() {
        setupScreensOverride();
        var ret = origRerender.apply(this, arguments);
        if (w.App && w.App.screen === 'home') {
          applyEnhancements();
        }
        return ret;
      };
    }

    // ۳. هوک UI.tabbar
    if (w.UI && typeof w.UI.tabbar === 'function') {
      var origTabbar = w.UI.tabbar;
      w.UI.tabbar = function(screen) {
        var ret = origTabbar.apply(this, arguments);
        var tabbarEl = document.getElementById('tabbar');
        var mainTabs = ['home', 'explore', 'vocab', 'library', 'me'];
        var currentScreen = screen || (w.App ? w.App.screen : 'home');
        if (mainTabs.indexOf(currentScreen) >= 0 && tabbarEl) {
          tabbarEl.hidden = false;
          renderEnhancedTabbar(currentScreen);
        } else if (tabbarEl && !tabbarEl.hidden) {
          renderEnhancedTabbar(currentScreen);
        }
        return ret;
      };
    }

    // اجرای فوری
    applyEnhancements();
  }

  function initAppSplash() {
    if (typeof window.__dismissSplash === 'function') {
      requestAnimationFrame(function() {
        requestAnimationFrame(function() {
          window.__dismissSplash();
        });
      });
    }
  }

  // ثبت فوری override ها حتی قبل از DOMContentLoaded
  setupScreensOverride();
  initAppSplash();

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function() {
      initAppSplash();
      hookLifecycle();
    });
  } else {
    initAppSplash();
    hookLifecycle();
  }

}(window);
