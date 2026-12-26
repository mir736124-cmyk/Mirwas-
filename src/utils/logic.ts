import type {
  AcademySettings,
  AttendanceRecord,
  FeePayment,
  Language,
  Student,
} from '../types';

export function normalizeWhatsappNumber(raw: string): string {
  const digits = raw.replace(/\D/g, '');
  if (!digits) return '923258215250';
  if (digits.startsWith('00')) return digits.slice(2);
  if (digits.startsWith('0') && digits.length === 11) return '92' + digits.slice(1);
  return digits;
}

export function buildWhatsappUrl(phone: string, message: string): string {
  const normalized = normalizeWhatsappNumber(phone);
  return `https://wa.me/${normalized}?text=${encodeURIComponent(message)}`;
}

export function buildMapsUrl(address: string): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;
}

export function buildAdmissionMessage(input: {
  centerName: string;
  studentName: string;
  fatherName: string;
  whatsapp: string;
  courseName: string;
  classTime: string;
}): string {
  return [
    `Assalamu Alaikum! New Online Admission Request for ${input.centerName}:`,
    `Student Name: ${input.studentName}`,
    `Father's Name: ${input.fatherName}`,
    `WhatsApp Number: ${input.whatsapp}`,
    `Selected Course: ${input.courseName}`,
    `Preferred Class Time: ${input.classTime}`,
    `Please confirm admission details. JazakAllah!`,
  ].join('\n');
}

export function buildAbsentMessage(studentName: string, academyWhatsapp = '923258215250'): string {
  return `Assalamu Alaikum, your son ${studentName} is absent today from Burhan Computer Academy, Pishin. Please contact: ${academyWhatsapp}`;
}

export function buildFeeReminderMessage(
  studentName: string,
  month: string,
  remainingAmount: number,
  academyWhatsapp = '923258215250',
): string {
  return `Assalamu Alaikum, gentle fee reminder from Burhan Computer Academy, Pishin. Monthly fee for ${studentName} (${month}) of Rs ${remainingAmount.toLocaleString()} is pending. Please submit at your earliest convenience. Contact: ${academyWhatsapp}`;
}

export function buildOnlineClassMessage(link: string, topic?: string): string {
  const base = `Online class is starting now at Burhan Computer Academy, join here: ${link}`;
  return topic ? `${base}\nTopic: ${topic}` : base;
}

export function buildProjectShareText(studentName: string, projectName: string, courseName: string, praise: string): string {
  return `Proud Student Spotlight at Burhan Computer Academy, Pishin!\nStudent: ${studentName}\nProject: ${projectName} (${courseName})\n\n${praise}`;
}

export function buildFacebookShareUrl(quote: string, url = 'https://burhancomputer.edu.pk'): string {
  return `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}&quote=${encodeURIComponent(quote)}`;
}

export function generateProjectPraise(studentName: string, projectName: string, courseName: string): string {
  const name = studentName.trim() || 'Our Student';
  const proj = projectName.trim() || 'this project';
  const course = courseName.trim() || 'Computer Science';
  const templates = [
    `Mashallah! ${name} has shown remarkable dedication and hard work in creating "${proj}" during the ${course} course. Keep pushing your limits and inspiring everyone at Burhan Computer Academy!`,
    `Brilliant effort by ${name}! "${proj}" reflects sharp focus, creativity, and practical mastery of ${course}. We are proud of your steady progress and bright future ahead!`,
    `Outstanding achievement, ${name}! Building "${proj}" proves that consistent practice and passion pay off. Congratulations from Burhan Computer Academy, Pishin!`,
  ];
  const hash = (name.length * 7 + proj.length * 13 + course.length * 3) % templates.length;
  return templates[hash];
}

export function calculateAttendanceSummary(records: AttendanceRecord[], date?: string): {
  present: number;
  absent: number;
  leave: number;
  total: number;
  percentage: number;
} {
  const filtered = date ? records.filter((r) => r.date === date) : records;
  const present = filtered.filter((r) => r.status === 'Present').length;
  const absent = filtered.filter((r) => r.status === 'Absent').length;
  const leave = filtered.filter((r) => r.status === 'Leave').length;
  const total = filtered.length;
  const percentage = total === 0 ? 0 : Math.round((present / total) * 100);
  return { present, absent, leave, total, percentage };
}

export function calculateFeeSummary(
  students: Student[],
  payments: FeePayment[],
): {
  totalExpected: number;
  totalCollected: number;
  totalRemaining: number;
  paidCount: number;
  unpaidCount: number;
} {
  const totalExpected = payments.reduce((sum, p) => sum + Math.max(0, p.amount), 0);
  const totalCollected = payments
    .filter((p) => p.status === 'Paid')
    .reduce((sum, p) => sum + Math.max(0, p.amount), 0);
  const totalRemaining = Math.max(0, totalExpected - totalCollected);
  const paidCount = payments.filter((p) => p.status === 'Paid').length;
  const unpaidCount = payments.filter((p) => p.status === 'Unpaid').length;
  // Ensure unused param lint cleanliness while supporting student-level future expansion
  void students;
  return { totalExpected, totalCollected, totalRemaining, paidCount, unpaidCount };
}

export function getStudentFeeBalance(student: Student, payments: FeePayment[]): {
  paid: number;
  unpaid: number;
  remainingCourseFee: number;
  latestStatus: 'Paid' | 'Unpaid';
} {
  const mine = payments.filter((p) => p.studentId === student.id);
  const paid = mine.filter((p) => p.status === 'Paid').reduce((s, p) => s + p.amount, 0);
  const unpaid = mine.filter((p) => p.status === 'Unpaid').reduce((s, p) => s + p.amount, 0);
  const remainingCourseFee = Math.max(0, student.totalFee - paid);
  const hasUnpaid = mine.some((p) => p.status === 'Unpaid');
  return {
    paid,
    unpaid,
    remainingCourseFee,
    latestStatus: hasUnpaid ? 'Unpaid' : 'Paid',
  };
}

export function searchStudents(students: Student[], query: string): Student[] {
  const q = query.trim().toLowerCase();
  if (!q) return students;
  return students.filter(
    (s) =>
      s.name.toLowerCase().includes(q) ||
      s.fatherName.toLowerCase().includes(q) ||
      s.rollNo.toLowerCase().includes(q) ||
      s.studentPhone.toLowerCase().includes(q) ||
      s.fatherWhatsapp.toLowerCase().includes(q) ||
      s.courseName.toLowerCase().includes(q),
  );
}

export function calculateGrade(obtained: number, total: number): { percentage: number; grade: string } {
  if (total <= 0) return { percentage: 0, grade: 'N/A' };
  const pct = Math.round((obtained / total) * 100);
  if (pct >= 90) return { percentage: pct, grade: 'A+' };
  if (pct >= 80) return { percentage: pct, grade: 'A' };
  if (pct >= 70) return { percentage: pct, grade: 'B' };
  if (pct >= 60) return { percentage: pct, grade: 'C' };
  if (pct >= 50) return { percentage: pct, grade: 'D' };
  return { percentage: pct, grade: 'F' };
}

export function generateAiAssistantReply(
  question: string,
  lang: Language,
  settings: AcademySettings,
  courseNames: string[],
): string {
  const q = question.toLowerCase();
  const has = (...terms: string[]) => terms.some((t) => q.includes(t));

  const isFee = has('fee', 'fees', 'price', 'cost', 'rs', 'tuition', 'فیس', 'قیمت', 'روپی');
  const isCourse = has('course', 'courses', 'dit', 'microsoft', 'graphic', 'web', 'coding', 'blockchain', 'video', 'app', 'marketing', 'business', 'کورس', 'سبق');
  const isAdmission = has('admission', 'apply', 'join', 'enroll', 'form', 'داخلہ', 'داخله', 'شامل');
  const isOnline = has('online', 'zoom', 'meet', 'class', 'live', 'آن لائن', 'آنلاین', 'ټولګی');
  const isLocation = has('address', 'location', 'where', 'map', 'qr', 'pishin', 'road', 'پتہ', 'پته', 'ادرس', 'ځای', 'لوکیشن', 'مقام');
  const isTime = has('time', 'timing', 'schedule', 'hours', 'open', 'timetable', 'وخت', 'وقت', 'ټایم', 'مهال');
  const isContact = has('whatsapp', 'phone', 'number', 'contact', 'call', 'رابطہ', 'اړیکه', 'نمبر', 'واټساپ', 'واٹس');
  const isCert = has('certificate', 'diploma', 'degree', 'سرٹیفکیٹ', 'سرټیفیکیټ', 'سند');

  if (lang === 'ur') {
    if (isFee) return `برہان کمپیوٹر اکیڈمی کی ماہانہ فیس 2,500 روپے سے 5,500 روپے تک ہے (کورس اور دورانیے کے مطابق)۔ Microsoft: 2,500، DIT: 3,000، Graphic Designing: 3,500، Web Development: 4,500 روپے ماہانہ۔ مزید معلومات: ${settings.whatsappNumber}`;
    if (isCourse) return `ہمارے مشہور 1 سالہ اور 2 سالہ کورسز: ${courseNames.join('، ')}۔ آپ کورسز سیکشن سے تفصیلات اور فیس دیکھ سکتے ہیں۔`;
    if (isAdmission) return `آن لائن داخلے کے لیے "آن لائن داخلہ" بٹن پر کلک کریں، فارم پُر کریں اور طالب علم کی تصویر اپ لوڈ کریں۔ سبمٹ کرنے پر آپ کا داخلہ محفوظ ہو جائے گا اور واٹس ایپ ${settings.whatsappNumber} پر خودکار پیغام کھل جائے گا۔`;
    if (isOnline) return `جی ہاں! آن لائن لائیو کلاسز ${settings.onlineClassPlatform} پر روزانہ ${settings.onlineClassTime} کو ہوتی ہیں۔ لنک: ${settings.onlineClassLink}`;
    if (isLocation) return `ہمارا پتہ: ${settings.address}۔ آپ ہوم پیج، رابطہ پیج یا داخلہ پیج پر QR کوڈ اسکین کر کے گوگل میپ لوکیشن کھول سکتے ہیں۔`;
    if (isTime) return `اکیڈمی پیر تا ہفتہ صبح 8:00 بجے سے شام 6:00 بجے تک کھلی رہتی ہے۔ آن لائن کلاس کا وقت: ${settings.onlineClassTime}`;
    if (isContact) return `واٹس ایپ اور کال نمبر: ${settings.whatsappNumber}۔ براہ راست لنک: https://wa.me/${normalizeWhatsappNumber(settings.whatsappNumber)}`;
    if (isCert) return `جی ہاں! کورس مکمل کرنے پر برہان کمپیوٹر اکیڈمی کی جانب سے تصدیق شدہ اور پرکشش سرٹیفکیٹ جاری کیا جاتا ہے جسے آپ پرنٹ یا ڈاؤن لوڈ کر سکتے ہیں۔`;
    return `السلام علیکم! میں برہان کمپیوٹر اکیڈمی پشین کا اے آئی اسسٹنٹ ہوں۔ آپ مجھ سے کورسز، فیس، آن لائن داخلہ، آن لائن کلاس، ٹائم ٹیبل، پتہ یا واٹس ایپ نمبر کے بارے میں پوچھ سکتے ہیں۔`;
  }

  if (lang === 'ps') {
    if (isFee) return `د برهان کمپیوټر اکاډمۍ میاشتنی فیس د کورس له مخې له 2,500 څخه تر 5,500 روپیو پورې دی. Microsoft: 2,500، DIT: 3,000، Graphic Designing: 3,500، Web Development: 4,500 روپۍ. نور معلومات: ${settings.whatsappNumber}`;
    if (isCourse) return `زموږ 1 کلن او 2 کلن کورسونه: ${courseNames.join('، ')}. ټول کورسونه عملي روزنه او سرټیفیکیټ لري.`;
    if (isAdmission) return `د آنلاین داخلې لپاره د "آنلاین داخله" تڼۍ کېکاږئ، فورمه ډکه کړئ او انځور پورته کړئ. ستاسو معلومات به په ایډمین ډشبورډ کې خوندي شي او واټساپ ${settings.whatsappNumber} ته به پیغام خلاص شي.`;
    if (isOnline) return `هو! آنلاین ټولګي په ${settings.onlineClassPlatform} کې هره ورځ ${settings.onlineClassTime} ترسره کیږي. لینک: ${settings.onlineClassLink}`;
    if (isLocation) return `زموږ ادرس: ${settings.address}. تاسو کولی شئ په کورپاڼه، اړیکه یا داخله پاڼه کې QR کوډ سکین کړئ او ګوګل میپ خلاص کړئ.`;
    if (isTime) return `اکاډمي له دوشنبې تر شنبې د سهار له 8:00 څخه تر ماښام 6:00 پورې خلاصه وي. آنلاین ټولګی: ${settings.onlineClassTime}`;
    if (isContact) return `زموږ واټساپ نمبر: ${settings.whatsappNumber}. اړیکه: https://wa.me/${normalizeWhatsappNumber(settings.whatsappNumber)}`;
    if (isCert) return `هو! د کورس له بشپړیدو وروسته تاسو ته د برهان کمپیوټر اکاډمۍ ښکلی او باوري سرټیفیکیټ درکول کیږي.`;
    return `السلام علیکم! زه د برهان کمپیوټر اکاډمۍ پشین اے آی مرستیال یم. تاسو د کورسونو، فیسونو، آنلاین داخلې، آنلاین ټولګي، وختونو، ادرس یا واټساپ نمبر په اړه پوښتنه کولی شئ.`;
  }

  // English default
  if (isFee) return `Monthly fees at ${settings.centerName} range from Rs 2,500 to Rs 5,500 depending on the course (e.g. Microsoft Rs 2,500, DIT Rs 3,000, Graphic Designing Rs 3,500, Web Dev Rs 4,500, App Dev Rs 5,000). Both 1-Year and 2-Year options are available.`;
  if (isCourse) return `We offer ${courseNames.length} career-focused programs with 1-Year & 2-Year tracks: ${courseNames.join(', ')}. Open the Courses page to view full details, fees, and durations.`;
  if (isAdmission) return `To apply, click "Online Admission", upload a student photo, enter your details, choose a course & class time, and submit. Your application is saved to the Admin Dashboard and prepares a WhatsApp message to ${settings.whatsappNumber}.`;
  if (isOnline) return `Live online classes run on ${settings.onlineClassPlatform} (${settings.onlineClassTime}). Click "Join Online Class" anytime to join directly: ${settings.onlineClassLink}`;
  if (isLocation) return `Visit us at: ${settings.address}. Scan the QR Code on the Home, Contact, or Admission page to open our exact Google Maps pin.`;
  if (isTime) return `Academy timings are Monday to Saturday, 08:00 AM to 06:00 PM across 5 daily batches. Online class timing: ${settings.onlineClassTime}.`;
  if (isContact) return `Call or WhatsApp us at ${settings.whatsappNumber} (https://wa.me/${normalizeWhatsappNumber(settings.whatsappNumber)}). You can also join our WhatsApp Group from the Home or Contact page.`;
  if (isCert) return `Yes! Students receive an official shiny Burhan Computer Academy certificate upon completion, which you can preview, print, or download in the Certificates section.`;
  return `Assalamu Alaikum! I am the ${settings.centerName} AI Assistant (no API key needed). Ask me about courses, fees, online admission, online classes, timings, address, location QR, certificates, or our WhatsApp number!`;
}
