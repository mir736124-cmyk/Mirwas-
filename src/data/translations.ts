import type { Language } from '../types';

export interface TranslationStrings {
  brandSub: string;
  tagline: string;
  nav: {
    home: string;
    about: string;
    courses: string;
    admission: string;
    onlineClass: string;
    fees: string;
    attendance: string;
    students: string;
    studentSearch: string;
    teachers: string;
    projects: string;
    certificates: string;
    gallery: string;
    timetable: string;
    results: string;
    library: string;
    events: string;
    news: string;
    aiAssistant: string;
    adminLogin: string;
    adminDashboard: string;
    contact: string;
    notifications: string;
    settings: string;
    reports: string;
  };
  mobileNav: {
    home: string;
    courses: string;
    admission: string;
    onlineClass: string;
    contact: string;
  };
  hero: {
    badgeOpen: string;
    badgeBatch: string;
    welcomeGuest: string;
    welcomeAdmin: string;
    subtitle: string;
    onlineAdmission: string;
    joinOnlineClass: string;
    whatsappUs: string;
    whatsappGroup: string;
    uploadLogo: string;
    uploadCenterPhoto: string;
    upload3DPhoto: string;
    center3DTitle: string;
    qrTitle: string;
    qrSubtitle: string;
    getDirections: string;
  };
  stats: {
    totalStudents: string;
    teachers: string;
    courses: string;
    feesCollected: string;
    attendanceToday: string;
    performance: string;
  };
  sections: {
    ourCourses: string;
    quickActions: string;
    recentStudents: string;
    upcomingClasses: string;
    notifications: string;
    followUs: string;
    viewAll: string;
    askAiTitle: string;
    askAiSubtitle: string;
    searchPlaceholder: string;
    addStudent: string;
    uploadPhoto: string;
    download: string;
    print: string;
    save: string;
    cancel: string;
    delete: string;
    edit: string;
    submit: string;
    paid: string;
    unpaid: string;
    present: string;
    absent: string;
    leave: string;
    sendWhatsapp: string;
    facebookShare: string;
    whatsappShare: string;
    downloadSingleHtml: string;
    adminLogout: string;
    adminPanel: string;
  };
}

export const TRANSLATIONS: Record<Language, TranslationStrings> = {
  en: {
    brandSub: 'Pishin • Balochistan',
    tagline: 'Learn • Skill • Grow • Get Certified',
    nav: {
      home: 'Home',
      about: 'About',
      courses: 'Courses',
      admission: 'Online Admission',
      onlineClass: 'Online Class',
      fees: 'Fees',
      attendance: 'Attendance',
      students: 'Students',
      studentSearch: 'Student Search',
      teachers: 'Teachers',
      projects: 'Projects',
      certificates: 'Certificates',
      gallery: 'Gallery',
      timetable: 'Timetable',
      results: 'Exam & Results',
      library: 'Library',
      events: 'Events',
      news: 'News',
      aiAssistant: 'AI Assistant',
      adminLogin: 'Admin Login',
      adminDashboard: 'Admin Dashboard',
      contact: 'Contact',
      notifications: 'Notifications',
      settings: 'Settings',
      reports: 'Reports',
    },
    mobileNav: {
      home: 'Home',
      courses: 'Courses',
      admission: 'Admission',
      onlineClass: 'Online Class',
      contact: 'Contact',
    },
    hero: {
      badgeOpen: 'Admissions Open',
      badgeBatch: 'New Batch Starting',
      welcomeGuest: 'Build Your Future With Computer Skills',
      welcomeAdmin: 'Welcome Back, Admin!',
      subtitle: 'Islamic Educational School, Gharshanan Road, Pishin, Balochistan',
      onlineAdmission: 'Online Admission',
      joinOnlineClass: 'Join Online Class',
      whatsappUs: 'WhatsApp Us',
      whatsappGroup: 'WhatsApp Group',
      uploadLogo: 'Upload Logo',
      uploadCenterPhoto: 'Upload Center Photo',
      upload3DPhoto: 'Upload Photo',
      center3DTitle: '3D Center Photo',
      qrTitle: 'QR Code Location',
      qrSubtitle: 'Scan for Google Maps',
      getDirections: 'Get Directions',
    },
    stats: {
      totalStudents: 'Total Students',
      teachers: 'Teachers',
      courses: 'Courses',
      feesCollected: 'Fees Collected',
      attendanceToday: 'Attendance Today',
      performance: 'Performance',
    },
    sections: {
      ourCourses: 'Our Courses',
      quickActions: 'Quick Actions',
      recentStudents: 'Recent Students',
      upcomingClasses: 'Upcoming Classes',
      notifications: 'Notifications',
      followUs: 'Follow Us',
      viewAll: 'View All',
      askAiTitle: 'AI Assistant Chat',
      askAiSubtitle: 'Ask me anything!',
      searchPlaceholder: 'Search student, course, or page...',
      addStudent: 'Add Student',
      uploadPhoto: 'Upload Photo',
      download: 'Download',
      print: 'Print',
      save: 'Save',
      cancel: 'Cancel',
      delete: 'Delete',
      edit: 'Edit',
      submit: 'Submit',
      paid: 'Paid',
      unpaid: 'Unpaid',
      present: 'Present',
      absent: 'Absent',
      leave: 'Leave',
      sendWhatsapp: 'Send WhatsApp',
      facebookShare: 'Facebook Share',
      whatsappShare: 'WhatsApp Share',
      downloadSingleHtml: 'Download Single HTML File',
      adminLogout: 'Logout Admin',
      adminPanel: 'Admin Panel',
    },
  },
  ur: {
    brandSub: 'پشین • بلوچستان',
    tagline: 'سیکھیں • مہارت حاصل کریں • آگے بڑھیں • سرٹیفکیٹ پائیں',
    nav: {
      home: 'ہوم',
      about: 'تعارف',
      courses: 'کورسز',
      admission: 'آن لائن داخلہ',
      onlineClass: 'آن لائن کلاس',
      fees: 'فیس',
      attendance: 'حاضری',
      students: 'طلباء',
      studentSearch: 'طالب علم تلاش',
      teachers: 'اساتذہ',
      projects: 'پراجیکٹس',
      certificates: 'سرٹیفکیٹس',
      gallery: 'گیلری',
      timetable: 'ٹائم ٹیبل',
      results: 'امتحانات و نتائج',
      library: 'لائبریری',
      events: 'تقریبات',
      news: 'خبریں',
      aiAssistant: 'اے آئی اسسٹنٹ',
      adminLogin: 'ایڈمن لاگ ان',
      adminDashboard: 'ایڈمن ڈیش بورڈ',
      contact: 'رابطہ',
      notifications: 'اطلاعات',
      settings: 'سیٹنگز',
      reports: 'رپورٹس',
    },
    mobileNav: {
      home: 'ہوم',
      courses: 'کورسز',
      admission: 'داخلہ',
      onlineClass: 'آن لائن کلاس',
      contact: 'رابطہ',
    },
    hero: {
      badgeOpen: 'داخلے جاری ہیں',
      badgeBatch: 'نیا بیچ شروع ہو رہا ہے',
      welcomeGuest: 'کمپیوٹر اسکلز سے اپنا مستقبل روشن بنائیں',
      welcomeAdmin: 'خوش آمدید، ایڈمن!',
      subtitle: 'اسلامک ایجوکیشنل اسکول، غرشنن روڈ، پشین، بلوچستان',
      onlineAdmission: 'آن لائن داخلہ',
      joinOnlineClass: 'آن لائن کلاس جوائن کریں',
      whatsappUs: 'واٹس ایپ رابطہ',
      whatsappGroup: 'واٹس ایپ گروپ',
      uploadLogo: 'لوگو اپ لوڈ کریں',
      uploadCenterPhoto: 'سینٹر کی تصویر اپ لوڈ',
      upload3DPhoto: 'تصویر اپ لوڈ',
      center3DTitle: 'تھری ڈی سینٹر تصویر',
      qrTitle: 'کیو آر کوڈ لوکیشن',
      qrSubtitle: 'گوگل میپ کے لیے اسکین کریں',
      getDirections: 'راستہ دیکھیں',
    },
    stats: {
      totalStudents: 'کل طلباء',
      teachers: 'اساتذہ',
      courses: 'کورسز',
      feesCollected: 'وصول شدہ فیس',
      attendanceToday: 'آج کی حاضری',
      performance: 'کارکردگی',
    },
    sections: {
      ourCourses: 'ہمارے کورسز',
      quickActions: 'فوری اختیارات',
      recentStudents: 'حالیہ طلباء',
      upcomingClasses: 'آنے والی کلاسز',
      notifications: 'اطلاعات',
      followUs: 'ہمیں فالو کریں',
      viewAll: 'سب دیکھیں',
      askAiTitle: 'اے آئی اسسٹنٹ چیٹ',
      askAiSubtitle: 'کچھ بھی پوچھیں!',
      searchPlaceholder: 'طالب علم، کورس یا صفحہ تلاش کریں...',
      addStudent: 'طالب علم شامل کریں',
      uploadPhoto: 'تصویر اپ لوڈ کریں',
      download: 'ڈاؤن لوڈ',
      print: 'پرنٹ',
      save: 'محفوظ کریں',
      cancel: 'منسوخ',
      delete: 'حذف کریں',
      edit: 'ترمیم',
      submit: 'جمع کریں',
      paid: 'ادا شدہ',
      unpaid: 'باقی',
      present: 'حاضر',
      absent: 'غیر حاضر',
      leave: 'رخصت',
      sendWhatsapp: 'واٹس ایپ بھیجیں',
      facebookShare: 'فیس بک شیئر',
      whatsappShare: 'واٹس ایپ شیئر',
      downloadSingleHtml: 'سنگل HTML فائل ڈاؤن لوڈ کریں',
      adminLogout: 'ایڈمن لاگ آؤٹ',
      adminPanel: 'ایڈمن پینل',
    },
  },
  ps: {
    brandSub: 'پشین • بلوچستان',
    tagline: 'زده کړه • مهارت • پرمختګ • تصدیق لیک',
    nav: {
      home: 'کورپاڼه',
      about: 'زموږ په اړه',
      courses: 'کورسونه',
      admission: 'آنلاین داخله',
      onlineClass: 'آنلاین ټولګی',
      fees: 'فیسونه',
      attendance: 'حاضري',
      students: 'زده کوونکي',
      studentSearch: 'د زده کوونکي لټون',
      teachers: 'استادان',
      projects: 'پروژې',
      certificates: 'سرټیفیکیټونه',
      gallery: 'ګالري',
      timetable: 'مهال ویش',
      results: 'ازموینې او پایلې',
      library: 'کتابتون',
      events: 'پروګرامونه',
      news: 'خبرونه',
      aiAssistant: 'اے آی مرستیال',
      adminLogin: 'ایډمین ننوتل',
      adminDashboard: 'ایډمین ډشبورډ',
      contact: 'اړیکه',
      notifications: 'خبرتیاوې',
      settings: 'تنظیمات',
      reports: 'راپورونه',
    },
    mobileNav: {
      home: 'کور',
      courses: 'کورسونه',
      admission: 'داخله',
      onlineClass: 'آنلاین ټولګی',
      contact: 'اړیکه',
    },
    hero: {
      badgeOpen: 'داخلې خلاصې دي',
      badgeBatch: 'نوی بیچ پیل کیږي',
      welcomeGuest: 'د کمپیوټر مهارتونو سره خپل راتلونکی روښانه کړئ',
      welcomeAdmin: 'ښه راغلاست، ایډمین!',
      subtitle: 'اسلامک ایجوکیشنل سکول، غرشنن روډ، پشین، بلوچستان',
      onlineAdmission: 'آنلاین داخله',
      joinOnlineClass: 'آنلاین ټولګي ته ننوځئ',
      whatsappUs: 'واټساپ اړیکه',
      whatsappGroup: 'واټساپ ګروپ',
      uploadLogo: 'لوګو پورته کړئ',
      uploadCenterPhoto: 'د مرکز انځور پورته',
      upload3DPhoto: 'انځور پورته',
      center3DTitle: 'دری اړخیز مرکز انځور',
      qrTitle: 'کیو آر کوډ موقعیت',
      qrSubtitle: 'د ګوګل میپ لپاره سکین کړئ',
      getDirections: 'لاره وګورئ',
    },
    stats: {
      totalStudents: 'ټول زده کوونکي',
      teachers: 'استادان',
      courses: 'کورسونه',
      feesCollected: 'راټول شوی فیس',
      attendanceToday: 'نننۍ حاضري',
      performance: 'فعالیت',
    },
    sections: {
      ourCourses: 'زموږ کورسونه',
      quickActions: 'چټک کارونه',
      recentStudents: 'وروستي زده کوونکي',
      upcomingClasses: 'راتلونکي ټولګي',
      notifications: 'خبرتیاوې',
      followUs: 'موږ تعقیب کړئ',
      viewAll: 'ټول وګورئ',
      askAiTitle: 'اے آی مرستیال چټ',
      askAiSubtitle: 'هر څه وپوښتئ!',
      searchPlaceholder: 'زده کوونکی، کورس یا پاڼه ولټوئ...',
      addStudent: 'زده کوونکی اضافه کړئ',
      uploadPhoto: 'انځور پورته کړئ',
      download: 'ډاونلوډ',
      print: 'پرنټ',
      save: 'خوندي کول',
      cancel: 'لغوه',
      delete: 'ړنګول',
      edit: 'سمول',
      submit: 'سپارل',
      paid: 'ورکړل شوی',
      unpaid: 'پاتې',
      present: 'حاضر',
      absent: 'غیر حاضر',
      leave: 'رخصتي',
      sendWhatsapp: 'واټساپ واستوئ',
      facebookShare: 'فیس بوک شریکول',
      whatsappShare: 'واټساپ شریکول',
      downloadSingleHtml: 'سنگل HTML فایل ډاونلوډ',
      adminLogout: 'ایډمین وتل',
      adminPanel: 'ایډمین پینل',
    },
  },
};

export function isRtlLanguage(lang: Language): boolean {
  return lang === 'ur' || lang === 'ps';
}
