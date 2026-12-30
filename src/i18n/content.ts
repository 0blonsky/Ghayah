import {
  BreathingPatternId,
  HabitKey,
  HobbyKey,
  Language,
  MoodKey,
  PageId,
  PersonalityCode,
  RelaxSceneId,
  SportKey,
  TimerTechnique,
} from '../types';

export const RELAX_SCENES: Array<{ id: RelaxSceneId; src: string }> = [
  {
    id: 'relax-4',
    src: '/assets/aistudio/4_59803f93.jpg',
  },
  {
    id: 'relax-6',
    src: '/assets/aistudio/1_ffca10dd.jpg',
  },
  {
    id: 'relax-7',
    src: '/assets/aistudio/3_2a2ac565.jpg',
  },
  {
    id: 'relax-5',
    src: '/assets/aistudio/2_a6ac15dd.jpg',
  },
  {
    id: 'relax-1',
    src: '/assets/aistudio/WhatsApp_Image_2026-12-30_at_12.16.28_AM__2__2056d5bd.jpeg',
  },
  {
    id: 'relax-2',
    src: '/assets/aistudio/WhatsApp_Image_2026-12-30_at_12.16.28_AM__3__6a96e1b1.jpeg',
  },
  {
    id: 'relax-3',
    src: '/assets/aistudio/WhatsApp_Image_2026-12-30_at_12.16.28_AM__4__4b0f378d.jpeg',
  },
];

export const RELAX_IMAGES: Record<RelaxSceneId, string> = Object.fromEntries(
  RELAX_SCENES.map((item) => [item.id, item.src])
) as Record<RelaxSceneId, string>;

export const PERSONALITY_CHART_IMAGE = '/assets/aistudio/1_wHl1Gdam2m0CKR_kM5cE5g_8c2b73f5.png';
export const PERSONALITY_TEST_URL = 'https://www.16personalities.com/';

export const PERSONALITY_GROUPS: Array<{
  groupKey: 'analysts' | 'diplomats' | 'sentinels' | 'explorers';
  codes: PersonalityCode[];
}> = [
  { groupKey: 'analysts', codes: ['INTJ', 'INTP', 'ENTJ', 'ENTP'] },
  { groupKey: 'diplomats', codes: ['INFJ', 'INFP', 'ENFJ', 'ENFP'] },
  { groupKey: 'sentinels', codes: ['ISTJ', 'ISFJ', 'ESTJ', 'ESFJ'] },
  { groupKey: 'explorers', codes: ['ISTP', 'ISFP', 'ESTP', 'ESFP'] },
];

export const DEVELOPER_LINKS = {
  linkedIn: 'https://www.linkedin.com/in/omar-ahmed-861724338/',
  github: 'https://github.com/0blonsky',
};

export const FEATURE_PAGES: Array<Exclude<PageId, 'home' | 'about' | 'features'>> = [
  'quiz',
  'habits',
  'timer',
  'breathing',
  'relax',
  'journal',
  'notes',
  'sports',
  'educate',
  'tracking',
];

export const ALL_SPORT_KEYS: SportKey[] = [
  'walking',
  'running',
  'football',
  'gym',
  'swimming',
  'cycling',
  'stretching',
  'homeWorkout',
];

export const ALL_HOBBY_KEYS: HobbyKey[] = [
  'reading',
  'drawing',
  'journaling',
  'music',
  'photography',
  'cooking',
  'crafts',
  'gamingBalance',
];

export interface EducateArticle {
  id: string;
  category: string;
  readTime: string;
  title: string;
  excerpt: string;
  paragraphs: string[];
  actionTip: string;
  sourceName?: string;
  sourceUrl?: string;
}

export interface QuizQuestionItem {
  id: string;
  question: string;
  hint: string;
}

export interface HabitItemCopy {
  key: HabitKey;
  title: string;
  description: string;
  quote?: string;
}

export interface ExternalResourceLink {
  id: string;
  source: string;
  title: string;
  description: string;
  url: string;
  topic: string;
}

export interface LocalizedContent {
  nav: {
    home: string;
    about: string;
    features: string;
    switchLang: string;
    menu: string;
    close: string;
    backToFeatures: string;
  };
  pageLabels: Record<PageId, string>;
  featureDescriptions: Record<Exclude<PageId, 'home' | 'about' | 'features'>, string>;
  badges: {
    brand: string;
    focusTime: string;
    breathing: string;
    relaxTime: string;
    educate: string;
    tracking: string;
    habits: string;
    journal: string;
    notes: string;
    sports: string;
    features: string;
  };
  floating: {
    stopAudio: string;
    audioPlaying: string;
    openTimer: string;
    closeTimer: string;
  };
  credits: {
    developedBy: string;
    developerName: string;
    linkedInLabel: string;
    githubLabel: string;
    projectNote: string;
  };
  home: {
    title: string;
    descriptionPrefix: string;
    descriptionBold: string;
    descriptionSuffix: string;
    primaryCta: string;
    secondaryCta: string;
    quote: string;
    quickHighlights: Array<{ title: string; subtitle: string; target: PageId }>;
  };
  about: {
    title: string;
    subtitle: string;
    teamPrefix: string;
    teamText: string;
    membersTitle: string;
    members: string[];
    developerCardTitle: string;
  };
  featuresHub: {
    title: string;
    subtitle: string;
    openTool: string;
    summaryTitle: string;
    sessionsLabel: string;
    minutesLabel: string;
    habitsTodayLabel: string;
    screenTodayLabel: string;
    sportLabel: string;
    journalLabel: string;
    articlesReadLabel: string;
    resetData: string;
    confirmReset: string;
    cancel: string;
    hoursUnit: string;
    minUnit: string;
    notLogged: string;
  };
  quiz: {
    titleLine1: string;
    titleLine2: string;
    subtitle: string;
    yes: string;
    sometimes: string;
    no: string;
    progressLabel: string;
    resetQuiz: string;
    questions: QuizQuestionItem[];
    personalitySectionTitle: string;
    personalityOptionalNote: string;
    personalityCtaText: string;
    personalityCtaLink: string;
    personalityClear: string;
    personalityGroups: Record<'analysts' | 'diplomats' | 'sentinels' | 'explorers', string>;
    personalityTips: Record<PersonalityCode, { label: string; tip: string }>;
    sportsTitle: string;
    sportsSubtitle: string;
    hobbiesTitle: string;
    hobbiesSubtitle: string;
    resultTitle: string;
    recommendedTitle: string;
    levels: {
      balanced: string;
      building: string;
      overloaded: string;
    };
  };
  sportsLabels: Record<SportKey, string>;
  hobbiesLabels: Record<HobbyKey, string>;
  habits: {
    title: string;
    subtitle: string;
    quote: string;
    doneLabel: string;
    undoLabel: string;
    streakLabel: string;
    daysUnit: string;
    completedToday: string;
    items: HabitItemCopy[];
    customTitle: string;
    customPlaceholder: string;
    addHabit: string;
    noCustom: string;
    moodTitle: string;
    moods: Record<MoodKey, string>;
    journalTitle: string;
    journalPlaceholder: string;
    journalSaved: string;
  };
  timer: {
    pomodoroTitle: string;
    remaining: string;
    elapsed: string;
    quote: string;
    techniques: Record<TimerTechnique, { name: string; detail: string }>;
    modes: {
      focus: string;
      'short-break': string;
      'long-break': string;
    };
    customMinutesLabel: string;
    minutesUnit: string;
    start: string;
    pause: string;
    resume: string;
    reset: string;
    completeNow: string;
    completedMessage: string;
    quickSoundLabel: string;
    rainShort: string;
    whiteNoiseShort: string;
    soundOff: string;
    tasksTitle: string;
    tasksPlaceholder: string;
    addTask: string;
    noTasks: string;
    clearDone: string;
    floatingHint: string;
  };
  breathing: {
    title: string;
    subtitle: string;
    quote: string;
    patterns: Record<BreathingPatternId, { name: string; detail: string }>;
    targetLabel: string;
    start: string;
    pause: string;
    reset: string;
    inhale: string;
    hold: string;
    exhale: string;
    ready: string;
    finished: string;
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
    presetsTitle: string;
    presets: {
      rainStudy: string;
      whiteNoise: string;
      forest: string;
      chopinEvening: string;
    };
    sleepTimerLabel: string;
    sleepOff: string;
    minSuffix: string;
    scenesAria: string;
    sceneAlts: Record<RelaxSceneId, string>;
  };
  journal: {
    title: string;
    subtitle: string;
    quote: string;
    newEntry: string;
    entryTitlePlaceholder: string;
    entryBodyPlaceholder: string;
    moodLabel: string;
    addPhotos: string;
    saveEntry: string;
    photoLimitNote: string;
    searchPlaceholder: string;
    emptyState: string;
    deleteEntry: string;
    photoError: string;
  };
  notes: {
    title: string;
    subtitle: string;
    newTitlePlaceholder: string;
    newBodyPlaceholder: string;
    addNote: string;
    searchPlaceholder: string;
    pinnedLabel: string;
    othersLabel: string;
    emptyState: string;
    pin: string;
    unpin: string;
    deleteNote: string;
  };
  sports: {
    title: string;
    subtitle: string;
    quote: string;
    logTitle: string;
    activityLabel: string;
    minutesLabel: string;
    notePlaceholder: string;
    saveSession: string;
    todayTotal: string;
    recentTitle: string;
    noSessions: string;
    hobbiesTitle: string;
    hobbiesSubtitle: string;
    doneHobby: string;
  };
  educate: {
    title: string;
    subtitle: string;
    quote: string;
    allCategories: string;
    bookmarkedFilter: string;
    markRead: string;
    markedRead: string;
    bookmark: string;
    bookmarked: string;
    tryToday: string;
    backToList: string;
    readOriginal: string;
    externalTitle: string;
    externalSubtitle: string;
    articles: EducateArticle[];
    externalResources: ExternalResourceLink[];
  };
  tracking: {
    titleLine1: string;
    titleLine2: string;
    options: string[];
    weeklyAvg: string;
    hoursUnit: string;
    minUnit: string;
    noData: string;
    goalLabel: string;
    withinGoal: string;
    overGoal: string;
    chartTitle: string;
    metricSocial: string;
    metricFocus: string;
    metricSport: string;
    summaryFocus: string;
    summaryBreath: string;
    summarySport: string;
    summaryHabits: string;
    summaryJournal: string;
    summaryMood: string;
  };
}

export const CONTENT: Record<Language, LocalizedContent> = {
  ar: {
    nav: {
      home: 'الرئيسية',
      about: 'أعرف عنا',
      features: 'المميزات',
      switchLang: 'EN',
      menu: 'القائمة',
      close: 'إغلاق',
      backToFeatures: 'العودة إلى المميزات',
    },
    pageLabels: {
      home: 'غاية',
      about: 'من نحن؟',
      features: 'كل المميزات',
      quiz: 'التقييم الشخصي',
      habits: 'العادات والمزاج',
      timer: 'مؤقت التركيز',
      breathing: 'تمارين التنفس',
      relax: 'وقت الاسترخاء',
      journal: 'المذكرة والصور',
      notes: 'الملاحظات السريعة',
      sports: 'الرياضة والهوايات',
      educate: 'ثقف نفسك',
      tracking: 'المتابعة الأسبوعية',
    },
    featureDescriptions: {
      quiz: '10 أسئلة شاملة + 16Personalities + الرياضة والهوايات لتوجيهك للأدوات الأنسب.',
      habits: '8 عادات يومية مع إمكانية إضافة عاداتك الخاصة والمزاج.',
      timer: 'بومودورو، العمل العميق 52/17، 90/20 ومؤقت مفتوح مع نافذة عائمة.',
      breathing: '3 تقنيات تنفس حقيقية للتهدئة والتركيز والنوم.',
      relax: '7 مشاهد طبيعية مع مطر وضوضاء بيضاء وموسيقى شوبان.',
      journal: 'اكتب يومياتك وأضف صورا ومزاجا في مساحة هادئة خاصة بك.',
      notes: 'بطاقات ملاحظات مرتبة بألوان هادئة مع تثبيت وبحث.',
      sports: 'سجل نشاطك الرياضي ودقائق الحركة والهوايات اليومية.',
      educate: 'مقالات عملية وروابط حقيقية من مواقع عالمية موثوقة عن التركيز.',
      tracking: 'ملخص أسبوعي شامل للشاشة، التركيز، الرياضة، العادات والمزاج.',
    },
    badges: {
      brand: 'DOMINO EFFECT',
      focusTime: 'وقت التركيز',
      breathing: 'التنفس',
      relaxTime: 'وقت الاسترخاء',
      educate: 'ثقف نفسك',
      tracking: 'المتابعة',
      habits: 'العادات',
      journal: 'المذكرة',
      notes: 'الملاحظات',
      sports: 'الرياضة والهوايات',
      features: 'المميزات',
    },
    floating: {
      stopAudio: 'إيقاف الصوت',
      audioPlaying: 'الصوت يعمل',
      openTimer: 'فتح المؤقت',
      closeTimer: 'إغلاق المؤقت',
    },
    credits: {
      developedBy: 'تطوير الموقع',
      developerName: 'عمر أحمد (Omar Ahmed)',
      linkedInLabel: 'LinkedIn',
      githubLabel: 'GitHub',
      projectNote: 'مشروع غاية (Ghayah) من فريق Domino Effect',
    },
    home: {
      title: 'غاية',
      descriptionPrefix:
        'لكل شخص يعاني من تشتت الذهن وفقدان التركيز، أو يجد صعوبة في إنجاز مهامه اليومية بطريقة منظمة وفعّالة، ويشعر بالضغط والقلق بسبب تراكم الأفكار وعدم وضوح الطريق، فلا تقلق، أنت فقط تحتاج ',
      descriptionBold: 'غاية',
      descriptionSuffix: '.',
      primaryCta: 'استكشف المميزات',
      secondaryCta: 'ابدأ التقييم الشخصي',
      quote: '"الهدوء ليس غياب الضجيج، بل وضوح خطوتك التالية."',
      quickHighlights: [
        { title: 'مؤقت التركيز', subtitle: '4 أنظمة تركيز + نافذة عائمة', target: 'timer' },
        { title: 'المذكرة والصور', subtitle: 'يومياتك بصورها ومزاجها', target: 'journal' },
        { title: 'الرياضة والهوايات', subtitle: 'سجل نشاطك وطاقتك', target: 'sports' },
      ],
    },
    about: {
      title: 'من نحن؟',
      subtitle: 'DOMINO EFFECT',
      teamPrefix: 'Domino effect',
      teamText:
        ' هو فريق مكون من، عبدالله هشام، زينب محمد، داليا محمد، علي حسين، علي سيد، عمر أحمد فكروا في انشاء منظمة لتحسين آداء الطلاب و حتى البالغين.',
      membersTitle: 'أعضاء الفريق',
      members: ['عبدالله هشام', 'زينب محمد', 'داليا محمد', 'علي حسين', 'علي سيد', 'عمر أحمد'],
      developerCardTitle: 'المطور للموقع',
    },
    featuresHub: {
      title: 'اختر ما يناسب يومك الآن',
      subtitle: 'كل أداة في مكان واضح حتى تصل إليها بضغطة واحدة بدون تشتيت.',
      openTool: 'فتح',
      summaryTitle: 'ملخصك المحفوظ في المتصفح',
      sessionsLabel: 'جلسات التركيز',
      minutesLabel: 'دقائق التركيز',
      habitsTodayLabel: 'عادات اليوم',
      screenTodayLabel: 'الشاشة اليوم',
      sportLabel: 'دقائق الرياضة',
      journalLabel: 'تدوينات اليوميات',
      articlesReadLabel: 'مقالات مقروءة',
      resetData: 'مسح البيانات المحلية',
      confirmReset: 'تأكيد المسح',
      cancel: 'إلغاء',
      hoursUnit: 'ساعة',
      minUnit: 'د',
      notLogged: 'غير مسجل',
    },
    quiz: {
      titleLine1: 'دعنا نتعرف',
      titleLine2: 'عليك أكثر.',
      subtitle: 'أجب على 10 أسئلة وأضف اختياريا نمط شخصيتك ورياضتك وهواياتك لترشيحات مخصصة.',
      yes: 'نعم',
      sometimes: 'أحيانا',
      no: 'لا',
      progressLabel: 'تمت الإجابة على',
      resetQuiz: 'إعادة الاختبار',
      questions: [
        { id: 'focusControl', question: 'هل تسيطر على تركيزك في المهام الضرورية؟', hint: 'التركيز المستمر دون مقاطعة طويلة.' },
        { id: 'dailyTasks', question: 'هل غالبا ما تجد صعوبة في إنجاز مهامك اليومية؟', hint: 'تراكم المهام أو تأجيلها لآخر اليوم.' },
        { id: 'screenUrge', question: 'هل تفتح هاتفك تلقائيا في لحظات الهدوء أو المذاكرة؟', hint: 'التحقق من الإشعارات دون سبب واضح.' },
        { id: 'sleepQuality', question: 'هل تنام عدد ساعات مريحة وتستيقظ بنشاط؟', hint: 'جودة النوم تنعكس مباشرة على التركيز والمزاج.' },
        { id: 'studyStress', question: 'هل تشعر بضغط أو قلق متكرر بسبب الدراسة أو الوقت؟', hint: 'شعور بالثقل عند التفكير في المهام القادمة.' },
        { id: 'restBreaks', question: 'هل تأخذ استراحات قصيرة حقيقية بعيدا عن الشاشات؟', hint: 'مثل المشي القصير أو التنفس الهادئ.' },
        { id: 'energyLevels', question: 'هل تحافظ على نشاط بدني أو حركة منتظمة خلال الأسبوع؟', hint: 'حتى المشي أو التمدد اليومي يرفع الطاقة.' },
        { id: 'mentalClutter', question: 'هل تشعر أن أفكارك متزاحمة وتحتاج مكانا لتفريغها؟', hint: 'تدوين اليوميات والملاحظات يخفف الضغط الذهني.' },
        { id: 'planAhead', question: 'هل تخطط ليومك بخطوة أو مهمتين واضحتين في الصباح؟', hint: 'بداية منظمة تقلل التردد والتسويف.' },
        { id: 'learningCuriosity', question: 'هل تحب قراءة طرق عملية جديدة لتطوير تركيزك وعاداتك؟', hint: 'التعلم المستمر يبني ثباتا هادئا.' },
      ],
      personalitySectionTitle: 'نمط شخصيتك (16Personalities) - اختياري',
      personalityOptionalNote: 'اختر نمطك لنقترح عليك أسلوب التركيز والراحة الأنسب لشخصيتك.',
      personalityCtaText: 'لا تعرف نمط شخصيتك؟',
      personalityCtaLink: 'خذ اختبار 16Personalities المجاني',
      personalityClear: 'إلغاء الاختيار',
      personalityGroups: {
        analysts: 'المحللون',
        diplomats: 'الدبلوماسيون',
        sentinels: 'الحراس',
        explorers: 'المستكشفون',
      },
      personalityTips: {
        INTJ: { label: 'المهندس', tip: 'استخدم العمل العميق 52/17 مع قائمة مهام مركزة وملاحظات مرتبة.' },
        INTP: { label: 'المنطقي', tip: 'اكتب أفكارك في الملاحظات السريعة حتى لا تشتت جلسة تركيزك.' },
        ENTJ: { label: 'القائد', tip: 'جرب جلسة 90/20 ثم استراحة حركة قصيرة لتفريغ طاقتك.' },
        ENTP: { label: 'المحاور', tip: 'قسّم مهامك لمحطات قصيرة وبدل بين التركيز وتفريغ الأفكار في المذكرة.' },
        INFJ: { label: 'المحامي', tip: 'المذكرة والصور وموسيقى الاسترخاء تساعدك على إعادة ترتيب مشاعرك.' },
        INFP: { label: 'الوسيط', tip: 'اجعل المذكرة الهادئة والرسومات اليومية متنفسا قبل المذاكرة.' },
        ENFJ: { label: 'البطل', tip: 'وازن بين اهتمامك بالآخرين واستراحة تنفس قصيرة لنفسك.' },
        ENFP: { label: 'المناضل', tip: 'استخدم المؤقت المفتوح والملاحظات السريعة لحفظ إبداعك دون تشتت.' },
        ISTJ: { label: 'اللوجستي', tip: 'العادات اليومية والمتابعة الأسبوعية تناسب حبك للوضوح والنظام.' },
        ISFJ: { label: 'المدافع', tip: 'ثبّت روتين نوم واسترخاء هادئ مع تتبع عاداتك اليومية.' },
        ESTJ: { label: 'التنفيذي', tip: 'حدد هدف شاشة واضح وتابع تقدمك الأسبوعي بالأرقام.' },
        ESFJ: { label: 'القنصل', tip: 'شارك إنجازاتك الصغيرة واكتب شيئا واحدا تشعر بالامتنان له يوميا.' },
        ISTP: { label: 'البارع', tip: 'النشاط البدني والمشي القصير بين الجلسات يشحنان تركيزك.' },
        ISFP: { label: 'المغامر', tip: 'أضف صورا للحظاتك الهادئة في المذكرة وخصص وقتا لهواياتك.' },
        ESTP: { label: 'رائد الأعمال', tip: 'استخدم سجل الرياضة والمؤقت القصير لتحويل نشاطك لإنجاز ملموس.' },
        ESFP: { label: 'المسلي', tip: 'ابدأ بهواية محببة أو حركة بسيطة ثم ادخل لجلسة تركيز واحدة.' },
      },
      sportsTitle: 'هل تمارس أي رياضة أو حركة؟ (اختياري)',
      sportsSubtitle: 'سنربط اختياراتك مباشرة بصفحة الرياضة والهوايات.',
      hobbiesTitle: 'ما الهوايات التي تحبها؟ (اختياري)',
      hobbiesSubtitle: 'أضف ما يعيد لك الهدوء والنشاط في يومك.',
      resultTitle: 'نتيجة تقييمك اليومي',
      recommendedTitle: 'أدوات مناسبة لك الآن',
      levels: {
        balanced: 'توازن رائع. استمر في هذه العادات الهادئة واستفد من أدوات التركيز للحفاظ على إيقاعك.',
        building: 'أنت في طريق جيد. خطوة يومية صغيرة في العادات والرياضة ستصنع فرقا كبيرا.',
        overloaded: 'يبدو أن ذهنك مضغوط اليوم. ابدأ بالتنفس الهادئ ثم فرغ أفكارك في المذكرة أو الملاحظات.',
      },
    },
    sportsLabels: {
      walking: 'المشي',
      running: 'الجري',
      football: 'كرة القدم',
      gym: 'الجيم',
      swimming: 'السباحة',
      cycling: 'الدراجة',
      stretching: 'التمدد',
      homeWorkout: 'تمارين منزلية',
    },
    hobbiesLabels: {
      reading: 'القراءة',
      drawing: 'الرسم',
      journaling: 'التدوين',
      music: 'الموسيقى',
      photography: 'التصوير',
      cooking: 'الطبخ',
      crafts: 'الأعمال اليدوية',
      gamingBalance: 'الألعاب باعتدال',
    },
    habits: {
      title: 'العادات اليومية والمزاج',
      subtitle: 'خطوات صغيرة متكررة تصنع أثرا كبيرا على راحتك وتركيزك.',
      quote: '"لا تستهِن بالعادة الصغيرة، فهي التي تشكل اتجاه يومك بهدوء."',
      doneLabel: 'تم الإنجاز',
      undoLabel: 'اضغط للتسجيل',
      streakLabel: 'سلسلة',
      daysUnit: 'يوم',
      completedToday: 'مكتمل اليوم',
      items: [
        {
          key: 'readBook',
          title: 'هل قرأت كتابا اليوم؟',
          description: 'ولو صفحتين بعيدا عن إشعارات الهاتف.',
          quote:
            '"قراءة الكتب تفتح العقول كما تفتح الشمس الزهور، تمنحك أعمارًا غير عمرك، وتجاربًا لم تعشها، وحكمةً أعمق من حدود زمانك ومكانك."',
        },
        {
          key: 'drewPicture',
          title: 'هل رسمت لوحة أو خططت اليوم؟',
          description: 'خمس دقائق من الرسم الحر لتفريغ الذهن.',
          quote:
            '"الرسم لغة صامتة تنطق بما تعجز الكلمات عن قوله، فهو يحرر الروح، ويصقل الخيال، ويمنح العقل سلامًا وإبداعًا لا ينضب."',
        },
        { key: 'drankWater', title: 'هل شربت كمية كافية من الماء؟', description: 'ترطيب الجسم يخفف الصداع ويزيد الانتباه.' },
        { key: 'walkedStretch', title: 'هل تحركت أو مشيت قليلا اليوم؟', description: 'عشر دقائق من الحركة أو التمدد تجدد طاقتك.' },
        { key: 'screenBreak', title: 'هل أخذت ساعة دون شاشات قبل النوم؟', description: 'يساعد ذهنك على الدخول في نوم أعمق وأهدأ.' },
        { key: 'gratitudeNote', title: 'هل كتبت شيئا واحدا تشعر بالامتنان له؟', description: 'يعيد توجيه انتباهك نحو الإيجابيات البسيطة.' },
        { key: 'sleepOnTime', title: 'هل التزمت بموعد نوم مناسب؟', description: 'النوم الثابت يثبت الذاكرة ويحسن المزاج.' },
        { key: 'tidyDesk', title: 'هل رتبت مكان مذاكرتك أو مكتبك؟', description: 'المكان المرتب يقلل التشتت البصري فورا.' },
      ],
      customTitle: 'عاداتك الخاصة',
      customPlaceholder: 'أضف عادة يومية تريد الالتزام بها...',
      addHabit: 'إضافة',
      noCustom: 'أضف عادة شخصية لتظهر مع عاداتك اليومية.',
      moodTitle: 'كيف تشعر اليوم؟',
      moods: {
        calm: 'هادئ',
        happy: 'سعيد',
        tired: 'متعب',
        stressed: 'مضغوط',
        anxious: 'قلق',
      },
      journalTitle: 'مذكرة اليوم السريعة',
      journalPlaceholder: 'اكتب فكرة واحدة أو مهمة أو شعور تريد تفريغه هنا...',
      journalSaved: 'تم الحفظ تلقائيا',
    },
    timer: {
      pomodoroTitle: 'POMODORO',
      remaining: 'الوقت المتبقي',
      elapsed: 'الوقت المنقضي',
      quote: '"قيمة كل امرئ ما يُحسن."',
      techniques: {
        pomodoro: { name: 'Pomodoro 25/5', detail: 'تركيز قصير متوازن مع استراحات متكررة.' },
        'deep-52': { name: 'Deep Work 52/17', detail: 'مناسب للمذاكرة العميقة أو كتابة المشاريع.' },
        'ultradian-90': { name: 'Ultradian 90/20', detail: 'دورة تركيز كاملة تناسب المهام الكبيرة.' },
        stopwatch: { name: 'مؤقت مفتوح', detail: 'ابدأ العمل وحساب الوقت تصاعديا دون قيود.' },
      },
      modes: {
        focus: 'تركيز',
        'short-break': 'استراحة قصيرة',
        'long-break': 'استراحة طويلة',
      },
      customMinutesLabel: 'مدة مخصصة',
      minutesUnit: 'دقيقة',
      start: 'ابدأ',
      pause: 'إيقاف مؤقت',
      resume: 'متابعة',
      reset: 'إعادة',
      completeNow: 'إنهاء الجلسة',
      completedMessage: 'أحسنت، اكتملت الجلسة وتم حفظها في سجل تقدمك.',
      quickSoundLabel: 'صوت خفيف أثناء التركيز',
      rainShort: 'مطر',
      whiteNoiseShort: 'ضوضاء بيضاء',
      soundOff: 'صامت',
      tasksTitle: 'مهام هذه الجلسة',
      tasksPlaceholder: 'أضف مهمة صغيرة للتركيز عليها...',
      addTask: 'إضافة',
      noTasks: 'لا توجد مهام بعد. أضف مهمة واحدة لتبدأ بوضوح.',
      clearDone: 'حذف المكتمل',
      floatingHint: 'عند انتقالك لأي صفحة أخرى سيظهر مؤقت عائم صغير يمكنك إغلاقه في أي وقت.',
    },
    breathing: {
      title: 'تمارين التنفس',
      subtitle: 'اختر الإيقاع الأنسب لحالتك واتبع حركة الدائرة الهادئة.',
      quote: '"تنفس ببطء، فالعقل الهادئ يرى الحلول التي يغفل عنها العجل."',
      patterns: {
        'calm-446': { name: 'تهدئة 4-4-6', detail: 'شهيق 4ث، حبس 4ث، زفير 6ث لتخفيف التوتر السريع.' },
        'box-4444': { name: 'المربع 4-4-4-4', detail: 'مثالي قبل الامتحانات أو عند تشتت الذهن.' },
        'sleep-478': { name: 'النوم 4-7-8', detail: 'زفير طويل يساعد جسمك على الاستعداد للنوم.' },
      },
      targetLabel: 'هدف الجلسة',
      start: 'ابدأ التمرين',
      pause: 'إيقاف',
      reset: 'إعادة',
      inhale: 'شهيق بهدوء',
      hold: 'احبس النفس',
      exhale: 'زفير بطيء',
      ready: 'اضغط للبدء',
      finished: 'أحسنت، أكملت هدف التنفس بنجاح.',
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
      presetsTitle: 'مزيج سريع',
      presets: {
        rainStudy: 'مطر للمذاكرة',
        whiteNoise: 'ضوضاء بيضاء صافية',
        forest: 'هدوء الغابة',
        chopinEvening: 'أمسية شوبان',
      },
      sleepTimerLabel: 'مؤقت إيقاف الصوت',
      sleepOff: 'بدون مؤقت',
      minSuffix: 'د',
      scenesAria: 'اختر خلفية الاسترخاء',
      sceneAlts: {
        'relax-1': 'منزل وسط السهول الخضراء',
        'relax-2': 'رسامة تحت مظلة في المرج',
        'relax-3': 'الاسترخاء بجانب بحيرة الغابة',
        'relax-4': 'ممر حجري نحو كوخ في الحديقة',
        'relax-5': 'شارع هادئ بالفوانيس ليلا',
        'relax-6': 'شرفة خشبية تطل على البحر والسحاب',
        'relax-7': 'مسار مشمس وسط أشجار الغابة',
      },
    },
    journal: {
      title: 'المذكرة والصور',
      subtitle: 'مساحة هادئة لتدوين يومياتك وإرفاق الصور التي تذكرك بلحظاتك الجميلة.',
      quote: '"الكتابة تحول الأفكار الثقيلة إلى سطور يمكن فهمها وترتيبها."',
      newEntry: 'تدوينة جديدة',
      entryTitlePlaceholder: 'عنوان قصير ليومك...',
      entryBodyPlaceholder: 'اكتب بحرية ما حدث اليوم أو ما تشعر به الآن...',
      moodLabel: 'مزاج التدوينة',
      addPhotos: 'إضافة صور',
      saveEntry: 'حفظ التدوينة',
      photoLimitNote: 'حتى 3 صور لكل تدوينة (تحفظ محليا داخل متصفحك).',
      searchPlaceholder: 'ابحث في تدويناتك...',
      emptyState: 'لا توجد تدوينات بعد. اكتب أول ذكرى أو لحظة هادئة وأضف صورة إن أحببت.',
      deleteEntry: 'حذف',
      photoError: 'تعذر قراءة الصورة. جرب صورة أصغر.',
    },
    notes: {
      title: 'الملاحظات السريعة',
      subtitle: 'فرّغ أفكارك والمهام الجانبية هنا حتى تبقى مركزا في عملك الأساسي.',
      newTitlePlaceholder: 'عنوان الملاحظة...',
      newBodyPlaceholder: 'اكتب ملاحظتك أو فكرتك السريعة...',
      addNote: 'حفظ الملاحظة',
      searchPlaceholder: 'ابحث في ملاحظاتك...',
      pinnedLabel: 'الملاحظات المثبتة',
      othersLabel: 'كل الملاحظات',
      emptyState: 'لا توجد ملاحظات بعد. أضف فكرة واحدة لتفريغ ذهنك.',
      pin: 'تثبيت',
      unpin: 'إلغاء التثبيت',
      deleteNote: 'حذف',
    },
    sports: {
      title: 'الرياضة والهوايات',
      subtitle: 'حافظ على نشاط جسمك وتوازنك النفسي عبر الحركة والهوايات التي تحبها.',
      quote: '"العقل الهادئ يحتاج جسدا يتحرك ولو لدقائق قليلة كل يوم."',
      logTitle: 'سجل نشاطك اليوم',
      activityLabel: 'نوع النشاط',
      minutesLabel: 'المدة بالدقائق',
      notePlaceholder: 'ملاحظة بسيطة (مثال: مشيت بعد المذاكرة)...',
      saveSession: 'حفظ النشاط',
      todayTotal: 'مجموع اليوم',
      recentTitle: 'أحدث الأنشطة المسجلة',
      noSessions: 'لم تسجل نشاطا بعد. ابدأ بـ 10 دقائق مشي أو تمدد.',
      hobbiesTitle: 'هواياتك المفضلة اليوم',
      hobbiesSubtitle: 'حدد الهوايات التي استمتعت بها لتعيد شحن طاقتك.',
      doneHobby: 'تم اليوم',
    },
    educate: {
      title: 'ثقف نفسك',
      subtitle: 'مقالات عملية وروابط حقيقية من مواقع عالمية موثوقة حول التركيز والعمل والإنتاجية.',
      quote: '"ساعة واحدة من التركيز الصادق أفضل من يوم كامل من التشتت."',
      allCategories: 'الكل',
      bookmarkedFilter: 'المحفوظة',
      markRead: 'تحديد كمقروء',
      markedRead: 'تمت القراءة',
      bookmark: 'حفظ',
      bookmarked: 'محفوظ',
      tryToday: 'جرب هذه الخطوة اليوم',
      backToList: 'كل المقالات',
      readOriginal: 'اقرأ المقال الأصلي',
      externalTitle: 'مقالات حقيقية من مواقع عالمية موثوقة',
      externalSubtitle: 'روابط مباشرة لمتابعة القراءة في Harvard Business Review و James Clear و APA و Sleep Foundation.',
      articles: [
        {
          id: 'tech-addiction',
          category: 'التوازن الرقمي',
          readTime: '3 دقائق',
          title: 'كيف نعرف أننا أصبحنا أسرى لإدمان التكنولوجيا؟',
          excerpt: 'عندما تتحول لحظات صمتنا إلى لهفة تلقائية لفتح الهاتف والشاشات.',
          paragraphs: [
            'ندرك أننا وقعنا في أسر إدمان التكنولوجيا عندما تتحول لحظات صمتنا إلى لهفة لفتح الهاتف، وعندما نصبح غير قادرين على الجلوس مع أنفسنا أو مع من نحب دون أن نمد أيدينا للشاشات. الإدمان يبدأ حين تُسرق أعيننا من العالم الحقيقي إلى عالم افتراضي لا ينتهي، وحين نستبدل المشاعر الحية بإشعارات باردة.',
            'العاقل هو من يُدير وقته مع التقنية كما يُدير كنزًا ثمينًا، يحدد له ساعات محددة، ويترك مساحة للروح لتتنفس بعيدًا عن ضجيج الأجهزة."',
          ],
          actionTip: 'ضع الهاتف في غرفة أخرى أثناء أول جلسة تركيز اليوم.',
        },
        {
          id: 'two-minute-rule',
          category: 'التغلب على التسويف',
          readTime: '3 دقائق',
          title: 'قاعدة الدقيقتين لكسر التسويف فورا',
          excerpt: 'ملخص عملي من دليل James Clear حول تصغير بداية أي مهمة صعبة.',
          paragraphs: [
            'الكثير من المهام نؤجلها لأننا نتخيلها ضخمة أو متعبة. قاعدة الدقيقتين تقترح أن تبدأ بأبسط نسخة ممكنة لا تتجاوز دقيقتين: بدلا من "مذاكرة الكتاب كله" اجعل البداية "افتح الكتاب واقرأ عنوان الدرس الأول".',
            'عندما تكسر حاجز البداية يقل توتر الدماغ ويصبح الاستمرار أسهل بكثير مما تتوقع.',
          ],
          actionTip: 'اختر مهمة تؤجلها الآن وابدأ منها بدقيقتين فقط.',
          sourceName: 'James Clear',
          sourceUrl: 'https://jamesclear.com/how-to-stop-procrastinating',
        },
        {
          id: 'hbr-procrastination',
          category: 'التركيز في العمل',
          readTime: '4 دقائق',
          title: 'لماذا التسويف مشكلة مشاعر وليس كسلا؟',
          excerpt: 'أفكار مستخلصة من Harvard Business Review حول التعامل مع مقاومة البدء.',
          paragraphs: [
            'توضح أبحاث ومقالات HBR أننا لا نؤجل العمل بسبب ضعف الإدارة فقط، بل لأننا نحاول الهروب من شعور القلق أو الملل أو الخوف من الفشل. عند تقسيم العمل لجلسات قصيرة واضحة ينخفض التوتر النفسي.',
            'جرّب قاعدة الوعي ثم التنفس ثم الاختيار كلما جاءتك رغبة في فتح الهاتف أثناء العمل.',
          ],
          actionTip: 'اقسم مهمتك الكبرى إلى 3 أجزاء صغيرة في قائمة مهام المؤقت.',
          sourceName: 'Harvard Business Review',
          sourceUrl: 'https://hbr.org/2022/05/how-to-stop-procrastinating',
        },
        {
          id: 'deep-focus-work',
          category: 'التركيز في العمل',
          readTime: '4 دقائق',
          title: 'كيف تبني بيئة تحمي تركيزك في العمل والدراسة؟',
          excerpt: 'إزالة المشتتات من محيطك أسهل وأكثر فعالية من الاعتماد على قوة الإرادة.',
          paragraphs: [
            'الاعتماد على قوة الإرادة طوال اليوم مرهق جدا. إغلاق الإشعارات، وإبعاد الهاتف عن النظر، واستخدام مؤقت عمل عميق مثل 52/17 يمنح عقلك هدوءا فوريا.',
            'خصص أوقاتا محددة للرد على الرسائل بدلا من فحصها كل عشر دقائق.',
          ],
          actionTip: 'جرب وضع Deep Work 52/17 في صفحة المؤقت مع صوت المطر.',
          sourceName: 'James Clear',
          sourceUrl: 'https://jamesclear.com/focus',
        },
        {
          id: 'sleep-and-media',
          category: 'النوم',
          readTime: '3 دقائق',
          title: 'كيف يؤثر الهاتف قبل النوم على ذاكرتك وتركيزك؟',
          excerpt: 'توصيات Sleep Foundation لحماية ساعتك البيولوجية وتثبيت ما تتعلمه.',
          paragraphs: [
            'الضوء الساطع والمحتوى السريع قبل النوم يبقي الدماغ في حالة يقظة ويعطل هرمون النوم الطبيعي. النوم العميق هو الوقت الذي يرتب فيه عقلك ما درسته خلال اليوم.',
            'إيقاف الشاشات قبل النوم بساعة مع إضاءة هادئة وضوضاء بيضاء يساعدك على نوم أسرع وأكثر عمقا.',
          ],
          actionTip: 'فعّل عادة ساعة دون شاشات قبل النوم في صفحة العادات اليومية.',
          sourceName: 'Sleep Foundation',
          sourceUrl: 'https://www.sleepfoundation.org/how-sleep-works/sleep-and-social-media',
        },
        {
          id: 'digital-distraction-apa',
          category: 'الصحة النفسية',
          readTime: '4 دقائق',
          title: 'أثر المقاطعات الرقمية على التعلم والتوتر',
          excerpt: 'خلاصة تقارير جمعية علم النفس الأمريكية (APA) حول تعدد المهام بالهاتف.',
          paragraphs: [
            'تشير تقارير APA إلى أن وجود الهاتف قريبا أثناء المذاكرة أو الجلسات الاجتماعية يشتت الذاكرة العاملة ويزيد التوتر الذهني حتى بدون فتحه.',
            'كل انتقال مفاجئ بين مهمة والهاتف يستهلك وقتا وطاقة ذهنية لاستعادة عمق التركيز السابق.',
          ],
          actionTip: 'سجل وقت شاشتك اليومي في صفحة المتابعة وضع لنفسك هدفا واقعيا.',
          sourceName: 'APA',
          sourceUrl: 'https://www.apa.org/monitor/2024/01/technology-distractions-learning',
        },
        {
          id: 'mindful-calm',
          category: 'الهدوء واليقظة',
          readTime: '3 دقائق',
          title: 'تهدئة العقل المزدحم قبل النوم عبر التنفس الواعي',
          excerpt: 'إرشادات Mindful.org لتحويل لحظات القلق الليلي إلى سكون تدريجي.',
          paragraphs: [
            'عندما تتراكم الأفكار في نهاية اليوم، يبدأ الجسم في التوتر دون أن نشعر. التركيز على الزفير الطويل وملاحظة حركة النفس يرسل إشارة مباشرة للجهاز العصبي بالاسترخاء.',
            'دقيقتان من التنفس الواعي 4-7-8 قبل النوم تصنعان فرقا واضحا في سرعة هدوئك.',
          ],
          actionTip: 'جرب تمرين التنفس للنوم 4-7-8 في صفحة التنفس الليلة.',
          sourceName: 'Mindful.org',
          sourceUrl: 'https://www.mindful.org/mindfulness-for-sleep/',
        },
      ],
      externalResources: [
        {
          id: 'ext-1',
          source: 'James Clear',
          topic: 'التركيز',
          title: 'Focus: The Ultimate Guide on How to Improve Focus',
          description: 'دليل شامل حول التركيز وتصميم بيئة خالية من المشتتات.',
          url: 'https://jamesclear.com/focus',
        },
        {
          id: 'ext-2',
          source: 'James Clear',
          topic: 'التسويف',
          title: 'How to Stop Procrastinating (2-Minute Rule)',
          description: 'كيفية كسر حاجز البدء في المهام الصعبة خلال دقيقتين فقط.',
          url: 'https://jamesclear.com/how-to-stop-procrastinating',
        },
        {
          id: 'ext-3',
          source: 'Harvard Business Review',
          topic: 'العمل والإنتاجية',
          title: 'How to Stop Procrastinating by Alice Boyes',
          description: 'تحليل عملي للجانب النفسي خلف التأجيل وطرق تجاوزه.',
          url: 'https://hbr.org/2022/05/how-to-stop-procrastinating',
        },
        {
          id: 'ext-4',
          source: 'Sleep Foundation',
          topic: 'النوم',
          title: 'How Does Social Media Affect Sleep?',
          description: 'شرح علمي لتأثير تصفح الهاتف ليلا على جودة النوم والذاكرة.',
          url: 'https://www.sleepfoundation.org/how-sleep-works/sleep-and-social-media',
        },
        {
          id: 'ext-5',
          source: 'APA',
          topic: 'الصحة النفسية',
          title: 'Fostering learning in a world of technological distractions',
          description: 'رؤية نفسية حول التعلم العميق ومواجهة التشتت الرقمي.',
          url: 'https://www.apa.org/monitor/2024/01/technology-distractions-learning',
        },
        {
          id: 'ext-6',
          source: 'Mindful.org',
          topic: 'الاسترخاء',
          title: 'Mindfulness for Sleep Guides',
          description: 'خطوات بسيطة لتهدئة القلق قبل النوم عبر التنفس الواعي.',
          url: 'https://www.mindful.org/mindfulness-for-sleep/',
        },
      ],
    },
    tracking: {
      titleLine1: 'كم من الوقت استغرقت على',
      titleLine2: 'مواقع التواصل الإجتماعي اليوم؟',
      options: ['لم استخدمها اليوم', 'ساعة واحدة', 'ساعتان', 'ثلاث ساعات', 'اربع ساعات', 'خمس ساعات'],
      weeklyAvg: 'المتوسط المسجل',
      hoursUnit: 'ساعة',
      minUnit: 'د',
      noData: 'لم تسجل بعد',
      goalLabel: 'هدفي اليومي',
      withinGoal: 'ممتاز، أنت ضمن هدفك اليومي.',
      overGoal: 'تجاوزت هدفك قليلا اليوم، يمكنك الموازنة غدا بهدوء.',
      chartTitle: 'ملخص آخر 7 أيام',
      metricSocial: 'ساعات الشاشة',
      metricFocus: 'دقائق التركيز',
      metricSport: 'دقائق الرياضة',
      summaryFocus: 'إجمالي التركيز',
      summaryBreath: 'دورات التنفس',
      summarySport: 'إجمالي الرياضة',
      summaryHabits: 'عادات مكتملة',
      summaryJournal: 'تدوينات المذكرة',
      summaryMood: 'المزاج الغالب',
    },
  },
  en: {
    nav: {
      home: 'Home',
      about: 'About',
      features: 'Features',
      switchLang: 'عربي',
      menu: 'Menu',
      close: 'Close',
      backToFeatures: 'Back to Features',
    },
    pageLabels: {
      home: 'Ghayah',
      about: 'Who are we?',
      features: 'All Features',
      quiz: 'Self-Check Quiz',
      habits: 'Habits & Mood',
      timer: 'Focus Timer',
      breathing: 'Breathing',
      relax: 'Relaxation',
      journal: 'Photo Journal',
      notes: 'Quick Notes',
      sports: 'Sports & Hobbies',
      educate: 'Educate Yourself',
      tracking: 'Weekly Tracking',
    },
    featureDescriptions: {
      quiz: '10 targeted questions, optional 16Personalities, sports & hobbies matching.',
      habits: '8 daily habits plus your own custom habits, mood, and streak.',
      timer: 'Pomodoro, Deep Work 52/17, Ultradian 90/20, and Stopwatch with floating widget.',
      breathing: '3 real breathing rhythms for calm, focus, and sleep.',
      relax: '7 scenic landscapes with rain, white noise, and Chopin piano.',
      journal: 'Write dated diary entries and attach photos in a calm private space.',
      notes: 'Color-tinted sticky notes with pin, search, and quick thought capture.',
      sports: 'Log movement sessions, active minutes, and favorite recharge hobbies.',
      educate: 'Curated focus guides plus real links to HBR, James Clear, APA & more.',
      tracking: 'Expanded weekly dashboard for screens, focus, sports, habits & mood.',
    },
    badges: {
      brand: 'DOMINO EFFECT',
      focusTime: 'Focus Time',
      breathing: 'Breathing',
      relaxTime: 'Relax Time',
      educate: 'Educate',
      tracking: 'Tracking',
      habits: 'Daily Habits',
      journal: 'Journal',
      notes: 'Notes',
      sports: 'Sports & Hobbies',
      features: 'Features',
    },
    floating: {
      stopAudio: 'Stop Audio',
      audioPlaying: 'Audio Playing',
      openTimer: 'Open Timer',
      closeTimer: 'Close Timer',
    },
    credits: {
      developedBy: 'Website developed by',
      developerName: 'Omar Ahmed',
      linkedInLabel: 'LinkedIn',
      githubLabel: 'GitHub',
      projectNote: 'Ghayah by Domino Effect',
    },
    home: {
      title: 'Ghayah',
      descriptionPrefix:
        'For anyone feeling distracted, struggling to keep focus, or finding daily tasks hard to organize calmly while thoughts pile up and the path feels unclear, do not worry. You only need ',
      descriptionBold: 'Ghayah',
      descriptionSuffix: '.',
      primaryCta: 'Explore Features',
      secondaryCta: 'Take Self-Check',
      quote: '"Calm is not the absence of noise. It is clarity about your next step."',
      quickHighlights: [
        { title: 'Focus Timer', subtitle: '4 focus modes + floating widget', target: 'timer' },
        { title: 'Photo Journal', subtitle: 'Diary entries with memories', target: 'journal' },
        { title: 'Sports & Hobbies', subtitle: 'Move and recharge daily', target: 'sports' },
      ],
    },
    about: {
      title: 'Who are we?',
      subtitle: 'DOMINO EFFECT',
      teamPrefix: 'Domino effect',
      teamText:
        ' is a team formed by Abdullah Hisham, Zainab Mohamed, Dalia Mohamed, Ali Hussein, Ali Sayed, and Omar Ahmed, dedicated to improving well-being and focus for students and adults alike.',
      membersTitle: 'Team Members',
      members: [
        'Abdullah Hisham',
        'Zainab Mohamed',
        'Dalia Mohamed',
        'Ali Hussein',
        'Ali Sayed',
        'Omar Ahmed',
      ],
      developerCardTitle: 'Website Developer',
    },
    featuresHub: {
      title: 'Choose what helps you right now',
      subtitle: 'Every tool sits in one calm place so you can jump straight where you need.',
      openTool: 'Open',
      summaryTitle: 'Saved in your browser',
      sessionsLabel: 'Focus Sessions',
      minutesLabel: 'Focus Minutes',
      habitsTodayLabel: 'Habits Today',
      screenTodayLabel: 'Screen Today',
      sportLabel: 'Sport Minutes',
      journalLabel: 'Diary Entries',
      articlesReadLabel: 'Articles Read',
      resetData: 'Clear local data',
      confirmReset: 'Confirm clear',
      cancel: 'Cancel',
      hoursUnit: 'hrs',
      minUnit: 'm',
      notLogged: 'Not logged',
    },
    quiz: {
      titleLine1: 'Let us get to',
      titleLine2: 'know you better.',
      subtitle: 'Answer 10 questions and optionally pick your personality type, sports, and hobbies for tailored tool picks.',
      yes: 'Yes',
      sometimes: 'Sometimes',
      no: 'No',
      progressLabel: 'Answered',
      resetQuiz: 'Reset check-in',
      questions: [
        { id: 'focusControl', question: 'Do you feel in control of your focus on essential tasks?', hint: 'Staying on one thing without long distractions.' },
        { id: 'dailyTasks', question: 'Do you often find it hard to finish your daily tasks?', hint: 'Piling tasks up or postponing them until late.' },
        { id: 'screenUrge', question: 'Do you check your phone automatically during quiet or study moments?', hint: 'Reaching for notifications without a clear reason.' },
        { id: 'sleepQuality', question: 'Do you sleep enough hours and wake up feeling rested?', hint: 'Sleep directly affects focus and emotional steadiness.' },
        { id: 'studyStress', question: 'Do you feel frequent stress or worry about studying or time?', hint: 'Feeling heavy when thinking about upcoming work.' },
        { id: 'restBreaks', question: 'Do you take real short breaks away from all screens?', hint: 'A short walk, stretching, or quiet breathing.' },
        { id: 'energyLevels', question: 'Do you include regular physical movement during your week?', hint: 'Even short walks or stretches restore energy.' },
        { id: 'mentalClutter', question: 'Do your thoughts feel crowded and in need of a place to land?', hint: 'Journaling and quick notes clear mental overload.' },
        { id: 'planAhead', question: 'Do you start the day with one or two clear priorities?', hint: 'A simple plan lowers hesitation and procrastination.' },
        { id: 'learningCuriosity', question: 'Do you enjoy reading practical ways to improve your focus?', hint: 'Small learning habits build steady progress.' },
      ],
      personalitySectionTitle: 'Your 16Personalities Type (Optional)',
      personalityOptionalNote: 'Pick your type to receive a focus and well-being tip tailored to how you think.',
      personalityCtaText: 'Do not know your type yet?',
      personalityCtaLink: 'Take the free test on 16Personalities',
      personalityClear: 'Clear selection',
      personalityGroups: {
        analysts: 'Analysts',
        diplomats: 'Diplomats',
        sentinels: 'Sentinels',
        explorers: 'Explorers',
      },
      personalityTips: {
        INTJ: { label: 'Architect', tip: 'Pair Deep Work 52/17 blocks with clean written plans and minimal interruptions.' },
        INTP: { label: 'Logician', tip: 'Use Quick Notes to park side ideas so your main focus session stays uninterrupted.' },
        ENTJ: { label: 'Commander', tip: 'Try Ultradian 90/20 blocks followed by brisk movement to recharge.' },
        ENTP: { label: 'Debater', tip: 'Work in shorter varied sprints and brainstorm freely inside Photo Journal.' },
        INFJ: { label: 'Advocate', tip: 'Quiet journaling and calm relaxation soundscapes help clear emotional noise.' },
        INFP: { label: 'Mediator', tip: 'Make Photo Journal and sketching daily spaces to reset before deep tasks.' },
        ENFJ: { label: 'Protagonist', tip: 'Balance helping others with scheduled breathing pauses just for you.' },
        ENFP: { label: 'Campaigner', tip: 'Use Stopwatch mode plus Quick Notes to capture creative momentum freely.' },
        ISTJ: { label: 'Logistician', tip: 'Daily Habits and Weekly Tracking match your steady love for clear systems.' },
        ISFJ: { label: 'Defender', tip: 'Anchor a calming sleep routine and log simple everyday habits.' },
        ESTJ: { label: 'Executive', tip: 'Set clear daily screen goals and review your weekly progress chart.' },
        ESFJ: { label: 'Consul', tip: 'Celebrate small daily wins and note one appreciation inside your habits.' },
        ISTP: { label: 'Virtuoso', tip: 'Hands-on breaks and short physical resets sharpen your attention fastest.' },
        ISFP: { label: 'Adventurer', tip: 'Save meaningful photos in your journal and protect time for creative hobbies.' },
        ESTP: { label: 'Entrepreneur', tip: 'Combine Sports & Movement logs with crisp timed sprints for fast momentum.' },
        ESFP: { label: 'Entertainer', tip: 'Warm up with a favorite hobby or movement, then dive into one focused block.' },
      },
      sportsTitle: 'Do you play any sports or movement? (Optional)',
      sportsSubtitle: 'We will guide you straight to our Sports & Hobbies tracker.',
      hobbiesTitle: 'Which hobbies help you recharge? (Optional)',
      hobbiesSubtitle: 'Pick what keeps your mood light and balanced.',
      resultTitle: 'Your well-being check-in',
      recommendedTitle: 'Suggested features for you',
      levels: {
        balanced: 'Steady balance. Keep these quiet habits going and use the timer modes to hold your rhythm.',
        building: 'You are on a strong track. One small step in habits, journaling, or movement adds up quickly.',
        overloaded: 'Things feel heavy today. Start with slow breathing, then clear thoughts inside Notes or Journal.',
      },
    },
    sportsLabels: {
      walking: 'Walking',
      running: 'Running',
      football: 'Football',
      gym: 'Gym',
      swimming: 'Swimming',
      cycling: 'Cycling',
      stretching: 'Stretching',
      homeWorkout: 'Home Workout',
    },
    hobbiesLabels: {
      reading: 'Reading',
      drawing: 'Drawing',
      journaling: 'Journaling',
      music: 'Music',
      photography: 'Photography',
      cooking: 'Cooking',
      crafts: 'Crafts',
      gamingBalance: 'Balanced Gaming',
    },
    habits: {
      title: 'Daily Habits & Mood',
      subtitle: 'Small repeated actions create calm momentum across your day.',
      quote: '"Do not underestimate a small daily habit. It quietly sets the direction of your week."',
      doneLabel: 'Done',
      undoLabel: 'Tap to log',
      streakLabel: 'Streak',
      daysUnit: 'days',
      completedToday: 'Completed today',
      items: [
        {
          key: 'readBook',
          title: 'Did you read a book today?',
          description: 'Even two quiet pages away from notifications.',
          quote:
            '"Reading books opens minds the way sunlight opens flowers, giving you lives beyond your years, experiences you never lived, and wisdom deeper than time and place."',
        },
        {
          key: 'drewPicture',
          title: 'Did you draw or sketch today?',
          description: 'Five minutes of simple sketching to clear your head.',
          quote:
            '"Drawing is a quiet language that speaks where words fall short. It frees the mind, shapes imagination, and brings steady calm and creativity."',
        },
        { key: 'drankWater', title: 'Did you drink enough water today?', description: 'Staying hydrated helps prevent headaches and fatigue.' },
        { key: 'walkedStretch', title: 'Did you take a short walk or stretch?', description: 'Ten minutes of movement resets your attention.' },
        { key: 'screenBreak', title: 'Screen-free hour before sleep?', description: 'Gives your brain a gentler transition into deep rest.' },
        { key: 'gratitudeNote', title: 'Did you note one thing you appreciate?', description: 'Steers attention back toward steady everyday positives.' },
        { key: 'sleepOnTime', title: 'Did you sleep on a steady schedule?', description: 'Consistent sleep locks in memory and steadies mood.' },
        { key: 'tidyDesk', title: 'Did you tidy your study desk?', description: 'A clear desk immediately lowers visual distraction.' },
      ],
      customTitle: 'Your Custom Habits',
      customPlaceholder: 'Add a personal habit you want to keep...',
      addHabit: 'Add',
      noCustom: 'Add your own habit to track alongside the built-in list.',
      moodTitle: 'How are you feeling today?',
      moods: {
        calm: 'Calm',
        happy: 'Happy',
        tired: 'Tired',
        stressed: 'Stressed',
        anxious: 'Anxious',
      },
      journalTitle: 'Quick Daily Note',
      journalPlaceholder: 'Write one thought, task, or reflection to clear your mind...',
      journalSaved: 'Saved automatically',
    },
    timer: {
      pomodoroTitle: 'POMODORO',
      remaining: 'Time Remaining',
      elapsed: 'Time Elapsed',
      quote: '"The worth of every person lies in what they do well."',
      techniques: {
        pomodoro: { name: 'Pomodoro 25/5', detail: 'Classic short focus blocks with steady rests.' },
        'deep-52': { name: 'Deep Work 52/17', detail: 'Ideal for deep study or demanding project work.' },
        'ultradian-90': { name: 'Ultradian 90/20', detail: 'Full energy wave cycle for heavy tasks.' },
        stopwatch: { name: 'Stopwatch Flow', detail: 'Count up freely when you want open-ended flow.' },
      },
      modes: {
        focus: 'Focus',
        'short-break': 'Short Break',
        'long-break': 'Long Break',
      },
      customMinutesLabel: 'Custom length',
      minutesUnit: 'min',
      start: 'Start',
      pause: 'Pause',
      resume: 'Resume',
      reset: 'Reset',
      completeNow: 'Finish & Save',
      completedMessage: 'Nice work. Your session has been saved to your progress.',
      quickSoundLabel: 'Light focus audio',
      rainShort: 'Rain',
      whiteNoiseShort: 'White noise',
      soundOff: 'Silent',
      tasksTitle: 'Tasks for this session',
      tasksPlaceholder: 'Add one small task to focus on...',
      addTask: 'Add',
      noTasks: 'No tasks yet. Add one small task to start clearly.',
      clearDone: 'Clear done',
      floatingHint: 'Switch to any page and a small floating timer will stay in the corner until you close it.',
    },
    breathing: {
      title: 'Breathing Exercises',
      subtitle: 'Pick the rhythm that fits how you feel right now and follow the calm ring.',
      quote: '"Slow your breath. A settled mind spots the path a rushed mind misses."',
      patterns: {
        'calm-446': { name: 'Calm 4-4-6', detail: 'Inhale 4s, hold 4s, exhale 6s to settle stress quickly.' },
        'box-4444': { name: 'Box 4-4-4-4', detail: 'Great before exams or when focus feels scattered.' },
        'sleep-478': { name: 'Sleep 4-7-8', detail: 'Long exhale designed to prepare your body for rest.' },
      },
      targetLabel: 'Session target',
      start: 'Start',
      pause: 'Pause',
      reset: 'Reset',
      inhale: 'Breathe in slowly',
      hold: 'Hold gently',
      exhale: 'Breathe out slowly',
      ready: 'Ready to begin',
      finished: 'Well done. You completed your breathing goal.',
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
      presetsTitle: 'Quick mixes',
      presets: {
        rainStudy: 'Study Rain',
        whiteNoise: 'Pure White Noise',
        forest: 'Forest Calm',
        chopinEvening: 'Chopin Evening',
      },
      sleepTimerLabel: 'Audio sleep timer',
      sleepOff: 'Off',
      minSuffix: 'm',
      scenesAria: 'Choose relaxation landscape',
      sceneAlts: {
        'relax-1': 'Cottage in wide green plains',
        'relax-2': 'Painter under umbrella on meadow hill',
        'relax-3': 'Resting beside a quiet forest lake',
        'relax-4': 'Stone garden path leading to a woodland cottage',
        'relax-5': 'Warm lantern street at night',
        'relax-6': 'Wooden balcony over turquoise ocean and clouds',
        'relax-7': 'Sunlit cedar forest trail',
      },
    },
    journal: {
      title: 'Photo Journal & Diary',
      subtitle: 'A quiet private space to write your days and keep photos of moments that matter.',
      quote: '"Writing turns tangled thoughts into lines you can actually understand."',
      newEntry: 'New Diary Entry',
      entryTitlePlaceholder: 'Give today a short title...',
      entryBodyPlaceholder: 'Write freely about your day, wins, or feelings...',
      moodLabel: 'Mood for this entry',
      addPhotos: 'Add Photos',
      saveEntry: 'Save Entry',
      photoLimitNote: 'Up to 3 photos per entry (stored locally in your browser).',
      searchPlaceholder: 'Search your diary...',
      emptyState: 'No entries yet. Write your first quiet memory and attach a photo if you like.',
      deleteEntry: 'Delete',
      photoError: 'Could not read that image. Please try a smaller file.',
    },
    notes: {
      title: 'Quick Notes',
      subtitle: 'Park distracting ideas and side tasks here so your focus stays clear.',
      newTitlePlaceholder: 'Note title...',
      newBodyPlaceholder: 'Jot down a thought, reminder, or idea...',
      addNote: 'Save Note',
      searchPlaceholder: 'Search notes...',
      pinnedLabel: 'Pinned',
      othersLabel: 'All Notes',
      emptyState: 'No notes yet. Drop one quick thought to clear your mind.',
      pin: 'Pin',
      unpin: 'Unpin',
      deleteNote: 'Delete',
    },
    sports: {
      title: 'Sports & Hobbies',
      subtitle: 'Recharge your energy through regular movement and the hobbies you enjoy.',
      quote: '"A calm mind runs best inside a body that moves every day."',
      logTitle: 'Log today activity',
      activityLabel: 'Activity',
      minutesLabel: 'Minutes',
      notePlaceholder: 'Short note (example: evening walk after studying)...',
      saveSession: 'Save Activity',
      todayTotal: 'Today total',
      recentTitle: 'Recent Activity',
      noSessions: 'No sessions logged yet. Start with 10 minutes of walking or stretching.',
      hobbiesTitle: 'Your Recharge Hobbies',
      hobbiesSubtitle: 'Check off the hobbies you enjoyed today.',
      doneHobby: 'Done today',
    },
    educate: {
      title: 'Educate Yourself',
      subtitle: 'Practical guides plus real articles from trusted websites on focus, work, and digital balance.',
      quote: '"One hour of honest focus beats a full day of scattered attention."',
      allCategories: 'All',
      bookmarkedFilter: 'Saved',
      markRead: 'Mark as read',
      markedRead: 'Read',
      bookmark: 'Save',
      bookmarked: 'Saved',
      tryToday: 'Try this today',
      backToList: 'All articles',
      readOriginal: 'Read original article',
      externalTitle: 'Real Online Articles from Trusted Sites',
      externalSubtitle: 'Direct links to Harvard Business Review, James Clear, APA, Sleep Foundation, and Mindful.org.',
      articles: [
        {
          id: 'tech-addiction',
          category: 'Digital Balance',
          readTime: '3 min',
          title: 'How do we know we are caught in tech addiction?',
          excerpt: 'When quiet moments turn into an automatic urge to unlock our phone.',
          paragraphs: [
            'We notice we are caught in technology habits when quiet moments turn into an urge to grab our phone, and when sitting alone or with loved ones feels uneasy without reaching for a screen. It starts when our attention drifts from the real world into endless feeds, trading warm feelings for cold notifications.',
            'A wise mind treats time with technology like a treasure: setting clear daily hours and leaving quiet space to breathe away from the noise of devices."',
          ],
          actionTip: 'Place your phone in another room for your first focus block today.',
        },
        {
          id: 'two-minute-rule',
          category: 'Procrastination',
          readTime: '3 min',
          title: 'The 2-Minute Rule for breaking procrastination',
          excerpt: 'Key takeaway from James Clear on shrinking any heavy starting line.',
          paragraphs: [
            'Big tasks feel intimidating when we picture finishing the entire thing at once. The 2-Minute Rule scales the start down until it takes almost no willpower: open the document and write one sentence.',
            'Once you cross the starting threshold, continuing takes far less energy than avoiding it did.',
          ],
          actionTip: 'Shrink one postponed task right now to a two minute starting step.',
          sourceName: 'James Clear',
          sourceUrl: 'https://jamesclear.com/how-to-stop-procrastinating',
        },
        {
          id: 'hbr-procrastination',
          category: 'Work Focus',
          readTime: '4 min',
          title: 'Why procrastination is an emotion problem, not laziness',
          excerpt: 'Research insights popularized by Harvard Business Review.',
          paragraphs: [
            'HBR highlights that avoiding work usually comes from trying to escape anxiety, boredom, or perfectionism. Working in short defined sprints lowers emotional resistance and makes starting easier.',
            'Whenever an urge to scroll interrupts you, pause to notice it, take one breath, and choose consciously.',
          ],
          actionTip: 'Break your biggest assignment into 3 small items inside the Timer task list.',
          sourceName: 'Harvard Business Review',
          sourceUrl: 'https://hbr.org/2022/05/how-to-stop-procrastinating',
        },
        {
          id: 'deep-focus-work',
          category: 'Work Focus',
          readTime: '4 min',
          title: 'Designing your workspace for effortless deep focus',
          excerpt: 'Shaping cues around you beats relying on willpower alone.',
          paragraphs: [
            'Silencing notifications, moving your phone out of sight, and using structured work sprints like 52/17 let your brain lock into one problem at a time without burning willpower.',
            'Batch messages at set check-in times instead of scanning alerts every ten minutes.',
          ],
          actionTip: 'Try Deep Work 52/17 inside Focus Timer paired with soft rain audio.',
          sourceName: 'James Clear',
          sourceUrl: 'https://jamesclear.com/focus',
        },
        {
          id: 'sleep-and-media',
          category: 'Sleep',
          readTime: '3 min',
          title: 'How nighttime phone scrolling hurts memory and focus',
          excerpt: 'Guidance from the Sleep Foundation on protecting deep rest.',
          paragraphs: [
            'Bright screens and rapid scrolling suppress melatonin and keep the brain wired late at night. Deep sleep is when your brain transfers everything you studied into lasting memory.',
            'Parking devices an hour before bed with dim lighting or gentle white noise helps you wind down faster.',
          ],
          actionTip: 'Check off the screen-free hour habit inside Daily Habits tonight.',
          sourceName: 'Sleep Foundation',
          sourceUrl: 'https://www.sleepfoundation.org/how-sleep-works/sleep-and-social-media',
        },
        {
          id: 'digital-distraction-apa',
          category: 'Well-Being',
          readTime: '4 min',
          title: 'How digital interruptions drain working memory',
          excerpt: 'Insights from the American Psychological Association (APA).',
          paragraphs: [
            'APA research shows that even keeping a phone face-up nearby fragments attention span and raises perceived stress levels during study or conversation.',
            'Every brief switch back and forth costs extra cognitive energy to rebuild deep concentration.',
          ],
          actionTip: 'Log your screen hours inside Weekly Tracking with a realistic daily goal.',
          sourceName: 'APA',
          sourceUrl: 'https://www.apa.org/monitor/2024/01/technology-distractions-learning',
        },
        {
          id: 'mindful-calm',
          category: 'Calm & Sleep',
          readTime: '3 min',
          title: 'Calming a racing mind before sleep with mindful breathing',
          excerpt: 'Practical advice from Mindful.org on slowing your nervous system.',
          paragraphs: [
            'At night, stacked worries tighten your shoulders and speed up your breathing. Lengthening your exhale signals safety to your body and softens racing thoughts.',
            'Just two slow minutes of 4-7-8 breathing can noticeably lower bedtime tension.',
          ],
          actionTip: 'Run the 4-7-8 Sleep pattern inside Breathing right before bed.',
          sourceName: 'Mindful.org',
          sourceUrl: 'https://www.mindful.org/mindfulness-for-sleep/',
        },
      ],
      externalResources: [
        {
          id: 'ext-1',
          source: 'James Clear',
          topic: 'Focus',
          title: 'Focus: The Ultimate Guide on How to Improve Focus',
          description: 'Actionable framework for protecting deep attention at work and study.',
          url: 'https://jamesclear.com/focus',
        },
        {
          id: 'ext-2',
          source: 'James Clear',
          topic: 'Procrastination',
          title: 'How to Stop Procrastinating (2-Minute Rule)',
          description: 'Scale any intimidating task down to a painless two minute start.',
          url: 'https://jamesclear.com/how-to-stop-procrastinating',
        },
        {
          id: 'ext-3',
          source: 'Harvard Business Review',
          topic: 'Work Focus',
          title: 'How to Stop Procrastinating by Alice Boyes',
          description: 'Practical research on managing the emotional friction behind avoidance.',
          url: 'https://hbr.org/2022/05/how-to-stop-procrastinating',
        },
        {
          id: 'ext-4',
          source: 'Sleep Foundation',
          topic: 'Sleep',
          title: 'How Does Social Media Affect Sleep?',
          description: 'Science behind blue light, notifications, and memory recovery.',
          url: 'https://www.sleepfoundation.org/how-sleep-works/sleep-and-social-media',
        },
        {
          id: 'ext-5',
          source: 'APA',
          topic: 'Well-Being',
          title: 'Fostering learning in a world of technological distractions',
          description: 'Psychological strategies for reducing digital multitasking stress.',
          url: 'https://www.apa.org/monitor/2024/01/technology-distractions-learning',
        },
        {
          id: 'ext-6',
          source: 'Mindful.org',
          topic: 'Calm',
          title: 'Mindfulness for Sleep Guides',
          description: 'Simple breathing and wind-down guides for calmer nights.',
          url: 'https://www.mindful.org/mindfulness-for-sleep/',
        },
      ],
    },
    tracking: {
      titleLine1: 'How much time did you spend',
      titleLine2: 'on social media today?',
      options: ['Did not use today', 'One hour', 'Two hours', 'Three hours', 'Four hours', 'Five hours'],
      weeklyAvg: 'Logged average',
      hoursUnit: 'hrs',
      minUnit: 'm',
      noData: 'Not logged yet',
      goalLabel: 'Daily goal',
      withinGoal: 'Nice work, you are within your daily goal.',
      overGoal: 'Slightly above your goal today. Reset calmly tomorrow.',
      chartTitle: 'Last 7 days',
      metricSocial: 'Screen hrs',
      metricFocus: 'Focus min',
      metricSport: 'Sport min',
      summaryFocus: 'Total Focus',
      summaryBreath: 'Breathing Cycles',
      summarySport: 'Sport Minutes',
      summaryHabits: 'Habits Done',
      summaryJournal: 'Diary Entries',
      summaryMood: 'Top Mood',
    },
  },
};
