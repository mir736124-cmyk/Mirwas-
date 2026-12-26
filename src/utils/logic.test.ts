import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildAbsentMessage,
  buildAdmissionMessage,
  buildFeeReminderMessage,
  buildOnlineClassMessage,
  buildWhatsappUrl,
  calculateAttendanceSummary,
  calculateFeeSummary,
  calculateGrade,
  generateAiAssistantReply,
  generateProjectPraise,
  normalizeWhatsappNumber,
  searchStudents,
} from './logic';
import { createSeedData } from '../data/seedData';

test('normalizeWhatsappNumber handles local 03xx and international formats', () => {
  assert.equal(normalizeWhatsappNumber('0325-8215250'), '923258215250');
  assert.equal(normalizeWhatsappNumber('+92 325 8215250'), '923258215250');
  assert.equal(normalizeWhatsappNumber('923258215250'), '923258215250');
});

test('buildAbsentMessage matches exact required template', () => {
  const msg = buildAbsentMessage('Ahmed Khan', '923258215250');
  assert.equal(
    msg,
    'Assalamu Alaikum, your son Ahmed Khan is absent today from Burhan Computer Academy, Pishin. Please contact: 923258215250',
  );
  const url = buildWhatsappUrl('0325-8215250', msg);
  assert.ok(url.startsWith('https://wa.me/923258215250?text='));
});

test('buildOnlineClassMessage includes required Burhan Computer Academy link text', () => {
  const msg = buildOnlineClassMessage('https://meet.google.com/abc');
  assert.equal(
    msg,
    'Online class is starting now at Burhan Computer Academy, join here: https://meet.google.com/abc',
  );
});

test('buildAdmissionMessage and buildFeeReminderMessage include core details', () => {
  const admission = buildAdmissionMessage({
    centerName: 'Burhan Computer Academy',
    studentName: 'Tariq Shah',
    fatherName: 'Mirza Khan',
    whatsapp: '0325-1112233',
    courseName: 'DIT',
    classTime: '02:00 PM - 04:00 PM',
  });
  assert.ok(admission.includes('Tariq Shah'));
  assert.ok(admission.includes('DIT'));

  const fee = buildFeeReminderMessage('Bilal Ahmed', 'March 2026', 4500);
  assert.ok(fee.includes('Bilal Ahmed'));
  assert.ok(fee.includes('4,500'));
});

test('calculateAttendanceSummary computes accurate percentages', () => {
  const summary = calculateAttendanceSummary([
    { id: '1', studentId: 's1', date: '2026-04-01', status: 'Present' },
    { id: '2', studentId: 's2', date: '2026-04-01', status: 'Present' },
    { id: '3', studentId: 's3', date: '2026-04-01', status: 'Absent' },
    { id: '4', studentId: 's4', date: '2026-04-01', status: 'Leave' },
  ]);
  assert.equal(summary.present, 2);
  assert.equal(summary.absent, 1);
  assert.equal(summary.leave, 1);
  assert.equal(summary.percentage, 50);
});

test('calculateFeeSummary totals paid and unpaid correctly', () => {
  const data = createSeedData();
  const summary = calculateFeeSummary(data.students, data.feePayments);
  assert.equal(summary.totalCollected + summary.totalRemaining, summary.totalExpected);
  assert.ok(summary.paidCount > 0);
  assert.ok(summary.unpaidCount > 0);
});

test('searchStudents finds by name, father name, roll no, and course', () => {
  const { students } = createSeedData();
  assert.equal(searchStudents(students, 'Bilal').length, 1);
  assert.equal(searchStudents(students, 'Noorullah').length, 1);
  assert.equal(searchStudents(students, 'BCA-2026-002').length, 1);
  assert.equal(searchStudents(students, 'Video Editing').length, 1);
  assert.equal(searchStudents(students, '').length, students.length);
});

test('calculateGrade assigns expected letter grades', () => {
  assert.equal(calculateGrade(95, 100).grade, 'A+');
  assert.equal(calculateGrade(82, 100).grade, 'A');
  assert.equal(calculateGrade(71, 100).grade, 'B');
  assert.equal(calculateGrade(40, 100).grade, 'F');
});

test('generateProjectPraise produces encouraging feedback mentioning student and project', () => {
  const text = generateProjectPraise('Ahmed', 'School Portal', 'Web Dev');
  assert.ok(text.includes('Ahmed'));
  assert.ok(text.includes('School Portal'));
});

test('generateAiAssistantReply supports English, Urdu, and Pashto keywords', () => {
  const seed = createSeedData();
  const names = seed.courses.map((c) => c.name);
  assert.ok(generateAiAssistantReply('What are your fees?', 'en', seed.settings, names).includes('Rs 2,500'));
  assert.ok(generateAiAssistantReply('فیس کتنی ہے؟', 'ur', seed.settings, names).includes('2,500'));
  assert.ok(generateAiAssistantReply('فیس څومره دی؟', 'ps', seed.settings, names).includes('2,500'));
  assert.ok(generateAiAssistantReply('where is your location?', 'en', seed.settings, names).includes('Gharshanan Road'));
});
