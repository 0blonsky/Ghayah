import { Language, SlideId } from '../types';

export const SLIDE_ORDER: SlideId[] = [
  'home',
  'about',
  'quiz',
  'reading',
  'drawing',
  'timer-setup',
  'pomodoro',
  'breathing',
  'relax-1',
  'relax-2',
  'relax-3',
  'educate',
  'tracking',
  'domibot',
  'contact',
];

export const RELAX_IMAGES: Record<'relax-1' | 'relax-2' | 'relax-3', string> = {
  'relax-1': '/assets/aistudio/WhatsApp_Image_2026-12-30_at_12.16.28_AM__2__2056d5bd.jpeg',
  'relax-2': '/assets/aistudio/WhatsApp_Image_2026-12-30_at_12.16.28_AM__3__6a96e1b1.jpeg',
  'relax-3': '/assets/aistudio/WhatsApp_Image_2026-12-30_at_12.16.28_AM__4__4b0f378d.jpeg',
};

export interface LocalizedContent {
  nav: {
    home: string;
    about: string;
    startNow: string;
    more: string;
    switchLang: string;
    progress: string;
    allPages: string;
    close: string;
  };
  slideLabels: Record<SlideId, string>;
  badges: {
    brand: string;
    focusTime: string;
    breathing: string;
    relaxTime: string;
    educate: string;
    tracking: string;
  };
  home: {
    title: string;
    descriptionPrefix: string;
    descriptionBold: string;
    descriptionSuffix: string;
    nextAria: string;
  };
  about: {
    title: string;
    subtitle: string;
    teamPrefix: string;
    teamText: string;
  };
  quiz: {
    titleLine1: string;
    titleLine2: string;
    q1: string;
    q2: string;
    yes: string;
    no: string;
    insights: {
      balanced: string;
      scattered: string;
      overwhelmed: string;
      steadyFocus: string;
    };
    promptHint: string;
  };
  reading: {
    question: string;
    yes: string;
    no: string;
    quote: string;
    savedYes: string;
    savedNo: string;
    streakLabel: string;
  };
  drawing: {
    question: string;
    yes: string;
    no: string;
    quote: string;
    savedYes: string;
    savedNo: string;
    streakLabel: string;
  };
  timerSetup: {
    title: string;
    start: string;
    quote: string;
    minutesUnit: string;
  };
  pomodoro: {
    title: string;
    remaining: string;
    quote: string;
    start: string;
    pause: string;
    resume: string;
    reset: string;
    completeNow: string;
    completedMessage: string;
    backToSetup: string;
  };
  breathing: {
    title: string;
    start: string;
    pause: string;
    reset: string;
    inhale: string;
    hold: string;
    exhale: string;
    ready: string;
    cyclesLabel: string;
  };
  relax: {
    soundControls: string;
    hideControls: string;
    rain: string;
    wind: string;
    stream: string;
    whiteNoise: string;
    music: string;
    chopinTitle: string;
    chopinComposer: string;
    muteAll: string;
    sceneNames: {
      'relax-1': string;
      'relax-2': string;
      'relax-3': string;
    };
  };
  educate: {
    titleLine1: string;
    titleLine2: string;
    p1: string;
    p2: string;
  };
  tracking: {
    titleLine1: string;
    titleLine2: string;
    options: string[];
    savedHint: string;
    weeklyAvg: string;
    hoursUnit: string;
    noData: string;
  };
  domibot: {
    titlePrefix: string;
    titleBrand: string;
    placeholder: string;
    quote: string;
    sendAria: string;
    thinking: string;
    offlineNote: string;
    geminiNote: string;
    clearChat: string;
    emptyPrompts: string[];
  };
  contact: {
    titleBold: string;
    titleLight: string;
    addressLabel: string;
    addressValue: string;
    phoneLabel: string;
    phoneValue: string;
    emailLabel: string;
    emailValue: string;
    copied: string;
    developerTitle: string;
    developerName: string;
    developerRole: string;
    linkedInLabel: string;
    githubLabel: string;
  };
  progress: {
    title: string;
    focusSessions: string;
    focusMinutes: string;
    readingStreak: string;
    drawingStreak: string;
    socialToday: string;
    breathingToday: string;
    daysUnit: string;
    resetData: string;
    confirmReset: string;
    cancel: string;
    emptyValue: string;
  };
}

export const CONTENT: Record<Language, LocalizedContent> = {
  ar: {
    nav: {
      home: 'الرئيسية',
      about: 'أعرف عنا',
      startNow: 'أبدأ الآن',
      more: 'أخرى',
      switchLang: 'EN',
      progress: 'ملخص تقدمي',
      allPages: 'كل الصفحات',
      close: 'إغلاق',
    },
    slideLabels: {
      home: 'غاية',
      about: 'من نحن؟',
      quiz: 'تعرف علينا',
      reading: 'عادة القراءة',
      drawing: 'عادة الرسم',
      'timer-setup': 'إعداد المؤقت',
      pomodoro: 'POMODORO',
      breathing: 'تمارين التنفس',
      'relax-1': 'استرخاء: السهول الخضراء',
      'relax-2': 'استرخاء: الرسامة والسحاب',
      'relax-3': 'استرخاء: ضفاف البحيرة',
      educate: 'ثقف نفسك',
      tracking: 'المتابعة اليومية',
      domibot: 'DOMIBOT',
      contact: 'تواصل معنا',
    },
    badges: {
      brand: 'DOMINO EFFECT',
      focusTime: 'وقت التركيز',
      breathing: 'التنفس',
      relaxTime: 'وقت الإسترخاء',
      educate: 'ثقف نفسك',
      tracking: 'المتابعة',
    },
    home: {
      title: 'غاية',
      descriptionPrefix:
        'لكل شخص يعاني من تشتت الذهن وفقدان التركيز، أو يجد صعوبة في إنجاز مهامه اليومية بطريقة منظمة وفعّالة، ويشعر بالضغط والقلق بسبب تراكم الأفكار وعدم وضوح الطريق، فلا تقلق، أنت فقط تحتاج ',
      descriptionBold: 'غاية',
      descriptionSuffix: '.',
      nextAria: 'الصفحة التالية',
    },
    about: {
      title: 'من نحن؟',
      subtitle: 'DOMINO EFFECT',
      teamPrefix: 'Domino effect',
      teamText:
        ' هو فريق مكون من، عبدالله هشام، زينب محمد، داليا محمد، علي حسين، علي سيد، عمر أحمد فكروا في انشاء منظمة لتحسين آداء الطلاب و حتى البالغين.',
    },
    quiz: {
      titleLine1: 'دعنا نتعرف',
      titleLine2: 'عليك أكثر.',
      q1: 'هل تسيطر على تركيزك في المهام الضرورية؟',
      q2: 'هل غالبا ما تجد صعوبة في أنجاز مهامك اليومية؟',
      yes: 'نعم',
      no: 'لا',
      insights: {
        balanced: 'ممتاز، تحافظ على توازن جيد. استخدم المؤقت وتمارين التنفس للاستمرار بهدوء.',
        scattered: 'قد يكون التشتت مؤقتا. جرب جلسة تركيز قصيرة لمدة 25 دقيقة ثم استرح قليلا.',
        overwhelmed: 'تشعر ببعض الضغط في مهامك اليومية. ابدأ بخطوة تنفس هادئة ثم قسّم مهامك.',
        steadyFocus: 'لديك تركيز جيد لكن المهام تبدو ثقيلة أحيانا. التنظيم البسيط يصنع فرقا كبيرا.',
      },
      promptHint: 'اختر نعم أو لا لكل سؤال لحفظ إجابتك اليومية.',
    },
    reading: {
      question: 'هل قرأت كتابا اليوم؟',
      yes: 'نعم',
      no: 'لا',
      quote:
        '"قراءة الكتب تفتح العقول كما تفتح الشمس الزهور، تمنحك أعمارًا غير عمرك، وتجاربًا لم تعشها، وحكمةً أعمق من حدود زمانك ومكانك."',
      savedYes: 'تم تسجيل قراءتك اليوم. أحسنت.',
      savedNo: 'لا بأس، صفحة واحدة قبل النوم تكفي للبداية.',
      streakLabel: 'سلسلة القراءة',
    },
    drawing: {
      question: 'هل رسمت لوحة اليوم؟',
      yes: 'نعم',
      no: 'لا',
      quote:
        '"الرسم لغة صامتة تنطق بما تعجز الكلمات عن قوله، فهو يحرر الروح، ويصقل الخيال، ويمنح العقل سلامًا وإبداعًا لا ينضب."',
      savedYes: 'تم تسجيل رسمك اليوم. استمر في الإبداع.',
      savedNo: 'يمكنك تجربة خطوط بسيطة لمدة خمس دقائق لتصفية ذهنك.',
      streakLabel: 'سلسلة الرسم',
    },
    timerSetup: {
      title: 'المؤقت',
      start: 'أبدأ',
      quote: '"قيمة كل امرئ ما يُحسن."',
      minutesUnit: 'دقيقة',
    },
    pomodoro: {
      title: 'POMODORO',
      remaining: 'الوقت المتبقي',
      quote: '"من اشتغل بما لا يعنيه فاته ما يعنيه."',
      start: 'ابدأ',
      pause: 'إيقاف مؤقت',
      resume: 'متابعة',
      reset: 'إعادة',
      completeNow: 'إنهاء الجلسة',
      completedMessage: 'أحسنت، اكتملت جلسة التركيز وتم حفظها.',
      backToSetup: 'تغيير الوقت',
    },
    breathing: {
      title: 'تمارين التنفس',
      start: 'ابدأ التمرين',
      pause: 'إيقاف',
      reset: 'إعادة',
      inhale: 'شهيق بهدوء',
      hold: 'احبس النفس',
      exhale: 'زفير بطيء',
      ready: 'اضغط للبدء',
      cyclesLabel: 'الدورات اليوم',
    },
    relax: {
      soundControls: 'الأصوات والموسيقى',
      hideControls: 'إخفاء الصوت',
      rain: 'مطر هادئ',
      wind: 'نسيم الغابة',
      stream: 'صوت الماء',
      whiteNoise: 'ضوضاء بيضاء',
      music: 'موسيقى هادئة',
      chopinTitle: 'Ballade no.1 in G minor',
      chopinComposer: 'Chopin',
      muteAll: 'كتم الكل',
      sceneNames: {
        'relax-1': 'السهول الخضراء',
        'relax-2': 'الرسامة والسحاب',
        'relax-3': 'ضفاف البحيرة',
      },
    },
    educate: {
      titleLine1: 'كيف نعرف أننا أصبحنا',
      titleLine2: 'أسرى لإدمان التكنولوجيا؟',
      p1: 'ندرك أننا وقعنا في أسر إدمان التكنولوجيا عندما تتحول لحظات صمتنا إلى لهفة لفتح الهاتف، وعندما نصبح غير قادرين على الجلوس مع أنفسنا أو مع من نحب دون أن نمد أيدينا للشاشات. الإدمان يبدأ حين تُسرق أعيننا من العالم الحقيقي إلى عالم افتراضي لا ينتهي، وحين نستبدل المشاعر الحية بإشعارات باردة.',
      p2: 'العاقل هو من يُدير وقته مع التقنية كما يُدير كنزًا ثمينًا، يحدد له ساعات محددة، ويترك مساحة للروح لتتنفس بعيدًا عن ضجيج الأجهزة."',
    },
    tracking: {
      titleLine1: 'كم من الوقت استغرقت على',
      titleLine2: 'مواقع التواصل الإجتماعي اليوم؟',
      options: [
        'لم استخدمها اليوم',
        'ساعة واحدة',
        'ساعتان',
        'ثلاث ساعات',
        'اربع ساعات',
        'خمس ساعات',
      ],
      savedHint: 'تم حفظ اختيارك اليوم في المتصفح.',
      weeklyAvg: 'المتوسط المسجل',
      hoursUnit: 'ساعة',
      noData: 'لم تسجل بعد',
    },
    domibot: {
      titlePrefix: 'تحدث مع',
      titleBrand: 'DOMIBOT',
      placeholder: 'هل تشعر بالقلق حول شيئ ما؟',
      quote: '"صديقك من صَدَقك لا من صَدَّقك."',
      sendAria: 'إرسال الرسالة',
      thinking: 'يفكر بهدوء...',
      offlineNote: 'رد تلقائي هادئ (وضع عدم الاتصال)',
      geminiNote: 'رد عبر Gemini AI',
      clearChat: 'محادثة جديدة',
      emptyPrompts: [
        'أشعر بضغط الدراسة اليوم',
        'أحتاج نصيحة للتركيز',
        'كيف أهدئ قلقي قبل النوم؟',
      ],
    },
    contact: {
      titleBold: 'تواصل',
      titleLight: 'معنا',
      addressLabel: 'العنوان',
      addressValue: '123 Anywhere St., Any City, ST 12345',
      phoneLabel: 'رقم الهاتف',
      phoneValue: '999 - 88 - 777 - 543',
      emailLabel: 'البريد الإلكتروني',
      emailValue: 'dominoeffect@gmail.com',
      copied: 'تم النسخ',
      developerTitle: 'تطوير الموقع بالكامل',
      developerName: 'عمر أحمد',
      developerRole: 'مطور ويب متكامل',
      linkedInLabel: 'LinkedIn',
      githubLabel: 'GitHub',
    },
    progress: {
      title: 'ملخص تقدمك المحفوظ',
      focusSessions: 'جلسات التركيز',
      focusMinutes: 'دقائق التركيز',
      readingStreak: 'أيام القراءة المتتالية',
      drawingStreak: 'أيام الرسم المتتالية',
      socialToday: 'التواصل الاجتماعي اليوم',
      breathingToday: 'دورات التنفس اليوم',
      daysUnit: 'يوم',
      resetData: 'مسح البيانات المحلية',
      confirmReset: 'تأكيد المسح',
      cancel: 'إلغاء',
      emptyValue: 'غير مسجل',
    },
  },
  en: {
    nav: {
      home: 'Home',
      about: 'About',
      startNow: 'Start Now',
      more: 'More',
      switchLang: 'عربي',
      progress: 'My Progress',
      allPages: 'All Pages',
      close: 'Close',
    },
    slideLabels: {
      home: 'Ghaia',
      about: 'Who are we?',
      quiz: 'Check-In Quiz',
      reading: 'Reading Habit',
      drawing: 'Drawing Habit',
      'timer-setup': 'Timer Setup',
      pomodoro: 'POMODORO',
      breathing: 'Breathing',
      'relax-1': 'Relax: Green Plains',
      'relax-2': 'Relax: Meadow Painter',
      'relax-3': 'Relax: Forest Lake',
      educate: 'Educate Yourself',
      tracking: 'Daily Tracking',
      domibot: 'DOMIBOT',
      contact: 'Contact Us',
    },
    badges: {
      brand: 'DOMINO EFFECT',
      focusTime: 'Focus Time',
      breathing: 'Breathing',
      relaxTime: 'Relax Time',
      educate: 'Educate',
      tracking: 'Tracking',
    },
    home: {
      title: 'Ghaia',
      descriptionPrefix:
        'For anyone feeling distracted, struggling to keep focus, or finding daily tasks hard to organize calmly while thoughts pile up and the path feels unclear, do not worry. You only need ',
      descriptionBold: 'Ghaia',
      descriptionSuffix: '.',
      nextAria: 'Next page',
    },
    about: {
      title: 'Who are we?',
      subtitle: 'DOMINO EFFECT',
      teamPrefix: 'Domino effect',
      teamText:
        ' is a team formed by Abdullah Hisham, Zainab Mohamed, Dalia Mohamed, Ali Hussein, Ali Sayed, and Omar Ahmed, dedicated to improving well-being and focus for students and adults alike.',
    },
    quiz: {
      titleLine1: 'Let us get to',
      titleLine2: 'know you better.',
      q1: 'Do you feel in control of your focus on essential tasks?',
      q2: 'Do you often find it hard to finish your daily tasks?',
      yes: 'Yes',
      no: 'No',
      insights: {
        balanced: 'You are keeping a calm balance. Use the timer and breathing breaks to keep it steady.',
        scattered: 'Distraction passes quickly. Try a gentle 25 minute focus block, then rest your eyes.',
        overwhelmed: 'Daily tasks feel heavy right now. Start with slow breathing, then break things into small steps.',
        steadyFocus: 'Your focus is strong, even on tough days. A light checklist can ease the load.',
      },
      promptHint: 'Select Yes or No for each question to save today.',
    },
    reading: {
      question: 'Did you read a book today?',
      yes: 'Yes',
      no: 'No',
      quote:
        '"Reading books opens minds the way sunlight opens flowers, giving you lives beyond your years, experiences you never lived, and wisdom deeper than time and place."',
      savedYes: 'Logged for today. Well done.',
      savedNo: 'That is okay. Even one quiet page tonight is a good start.',
      streakLabel: 'Reading streak',
    },
    drawing: {
      question: 'Did you draw today?',
      yes: 'Yes',
      no: 'No',
      quote:
        '"Drawing is a quiet language that speaks where words fall short. It frees the mind, shapes imagination, and brings steady calm and creativity."',
      savedYes: 'Logged for today. Keep creating.',
      savedNo: 'Try five minutes of simple sketching whenever you need a breather.',
      streakLabel: 'Drawing streak',
    },
    timerSetup: {
      title: 'Timer',
      start: 'Start',
      quote: '"The worth of every person lies in what they do well."',
      minutesUnit: 'min',
    },
    pomodoro: {
      title: 'POMODORO',
      remaining: 'Time Remaining',
      quote: '"He who occupies himself with what does not concern him misses what does."',
      start: 'Start',
      pause: 'Pause',
      resume: 'Resume',
      reset: 'Reset',
      completeNow: 'Finish',
      completedMessage: 'Nice work. Your focus session has been saved.',
      backToSetup: 'Change time',
    },
    breathing: {
      title: 'Breathing Exercises',
      start: 'Start',
      pause: 'Pause',
      reset: 'Reset',
      inhale: 'Breathe in slowly',
      hold: 'Hold gently',
      exhale: 'Breathe out slowly',
      ready: 'Ready to begin',
      cyclesLabel: 'Cycles today',
    },
    relax: {
      soundControls: 'Sounds & Music',
      hideControls: 'Hide Audio',
      rain: 'Soft Rain',
      wind: 'Forest Wind',
      stream: 'Gentle Water',
      whiteNoise: 'White Noise',
      music: 'Calm Music',
      chopinTitle: 'Ballade no.1 in G minor',
      chopinComposer: 'Chopin',
      muteAll: 'Mute all',
      sceneNames: {
        'relax-1': 'Green Plains',
        'relax-2': 'Meadow Painter',
        'relax-3': 'Forest Lake',
      },
    },
    educate: {
      titleLine1: 'How do we know we are',
      titleLine2: 'caught in tech addiction?',
      p1: 'We notice we are caught in technology habits when quiet moments turn into an urge to grab our phone, and when sitting alone or with loved ones feels uneasy without reaching for a screen. It starts when our attention drifts from the real world into endless feeds, trading warm feelings for cold notifications.',
      p2: 'A wise mind treats time with technology like a treasure: setting clear daily hours and leaving quiet space to breathe away from the noise of devices."',
    },
    tracking: {
      titleLine1: 'How much time did you spend',
      titleLine2: 'on social media today?',
      options: [
        'Did not use today',
        'One hour',
        'Two hours',
        'Three hours',
        'Four hours',
        'Five hours',
      ],
      savedHint: 'Saved in your browser for today.',
      weeklyAvg: 'Logged average',
      hoursUnit: 'hrs',
      noData: 'Not logged yet',
    },
    domibot: {
      titlePrefix: 'Talk to',
      titleBrand: 'DOMIBOT',
      placeholder: 'Feeling anxious about something?',
      quote: '"A true friend tells you the truth, not just what you want to hear."',
      sendAria: 'Send message',
      thinking: 'Thinking calmly...',
      offlineNote: 'Offline calm guide reply',
      geminiNote: 'Powered by Gemini AI',
      clearChat: 'New chat',
      emptyPrompts: [
        'I feel overwhelmed with studying',
        'Help me stay focused today',
        'How can I calm down before sleep?',
      ],
    },
    contact: {
      titleBold: 'Contact',
      titleLight: 'Us',
      addressLabel: 'Address',
      addressValue: '123 Anywhere St., Any City, ST 12345',
      phoneLabel: 'Phone',
      phoneValue: '999 - 88 - 777 - 543',
      emailLabel: 'Email',
      emailValue: 'dominoeffect@gmail.com',
      copied: 'Copied',
      developerTitle: 'Full Developer',
      developerName: 'Omar Ahmed',
      developerRole: 'Full-Stack Web Developer',
      linkedInLabel: 'LinkedIn',
      githubLabel: 'GitHub',
    },
    progress: {
      title: 'Your Saved Progress',
      focusSessions: 'Focus Sessions',
      focusMinutes: 'Focus Minutes',
      readingStreak: 'Reading Streak',
      drawingStreak: 'Drawing Streak',
      socialToday: 'Social Media Today',
      breathingToday: 'Breathing Cycles Today',
      daysUnit: 'days',
      resetData: 'Clear local data',
      confirmReset: 'Confirm clear',
      cancel: 'Cancel',
      emptyValue: 'Not logged',
    },
  },
};

export const DEVELOPER_LINKS = {
  linkedIn: 'https://www.linkedin.com/in/omar-ahmed-861724338/',
  github: 'https://github.com/0blonsky',
};
