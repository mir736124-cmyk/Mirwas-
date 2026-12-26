import React, { useState } from 'react';
import {
  Plus,
  Search,
  Trash2,
  MessageCircle,
  Upload,
  CheckCircle2,
  XCircle,
  Clock,
  Wallet,
  GraduationCap,
  Edit3,
} from 'lucide-react';
import type {
  AppData,
  AttendanceStatus,
  FeePayment,
  Student,
  Teacher,
} from '../types';
import { getCurrentMonthLabel, getTodayIso } from '../data/seedData';
import {
  buildAbsentMessage,
  buildFeeReminderMessage,
  buildWhatsappUrl,
  calculateAttendanceSummary,
  calculateFeeSummary,
  calculateGrade,
  getStudentFeeBalance,
  normalizeWhatsappNumber,
  searchStudents,
} from '../utils/logic';
import { readFileAsDataUrl } from '../utils/storage';
import { ImageWithFallback, Modal, SectionHeader } from './SharedUI';

const CLASS_TIMES = [
  '08:00 AM - 10:00 AM',
  '10:00 AM - 12:00 PM',
  '12:00 PM - 02:00 PM',
  '02:00 PM - 04:00 PM',
  '04:00 PM - 06:00 PM',
];

export function FeesView({
  data,
  onAddPayment,
  onTogglePaymentStatus,
  onDeletePayment,
  onNotify,
}: {
  data: AppData;
  onAddPayment: (p: FeePayment) => void;
  onTogglePaymentStatus: (id: string) => void;
  onDeletePayment: (id: string) => void;
  onNotify: (msg: string) => void;
}) {
  const [filter, setFilter] = useState<'All' | 'Paid' | 'Unpaid'>('All');
  const [modalOpen, setModalOpen] = useState(false);
  const [studentId, setStudentId] = useState(data.students[0]?.id || '');
  const [month, setMonth] = useState(getCurrentMonthLabel());
  const [amount, setAmount] = useState(3000);
  const [status, setStatus] = useState<'Paid' | 'Unpaid'>('Paid');

  const summary = calculateFeeSummary(data.students, data.feePayments);
  const rows = data.feePayments.filter((p) => filter === 'All' || p.status === filter);

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!studentId) return;
    onAddPayment({
      id: `f-${Date.now()}`,
      studentId,
      month,
      amount: Math.max(0, Number(amount)),
      date: status === 'Paid' ? getTodayIso() : '',
      status,
    });
    setModalOpen(false);
    onNotify('Fee record saved');
  };

  return (
    <div className="space-y-6">
      <SectionHeader
        title="Fees Management"
        subtitle="Track monthly payments, filter unpaid students, and send WhatsApp fee reminders to parents"
        action={
          <button
            type="button"
            onClick={() => setModalOpen(true)}
            className="inline-flex items-center gap-2 shiny-btn-green text-white font-bold rounded-xl px-4 py-2.5 text-sm cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            Record Fee
          </button>
        }
      />

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="glass-panel rounded-2xl p-5">
          <span className="text-xs text-slate-400">Total Expected Fees</span>
          <p className="text-2xl font-display font-extrabold text-white mt-1 tabular-nums">
            Rs {summary.totalExpected.toLocaleString()}
          </p>
        </div>
        <div className="rounded-2xl p-5 bg-emerald-950/60 border border-emerald-400/40">
          <span className="text-xs text-emerald-200">Paid / Collected ({summary.paidCount})</span>
          <p className="text-2xl font-display font-extrabold text-emerald-300 mt-1 tabular-nums">
            Rs {summary.totalCollected.toLocaleString()}
          </p>
        </div>
        <div className="rounded-2xl p-5 bg-rose-950/60 border border-rose-400/40">
          <span className="text-xs text-rose-200">Remaining / Unpaid ({summary.unpaidCount})</span>
          <p className="text-2xl font-display font-extrabold text-rose-300 mt-1 tabular-nums">
            Rs {summary.totalRemaining.toLocaleString()}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-2">
        {(['All', 'Paid', 'Unpaid'] as const).map((tab) => (
          <button
            key={tab}
            type="button"
            onClick={() => setFilter(tab)}
            className={`px-4 py-2 rounded-xl text-sm font-bold cursor-pointer transition-colors ${
              filter === tab
                ? tab === 'Paid'
                  ? 'bg-emerald-600 text-white'
                  : tab === 'Unpaid'
                    ? 'bg-rose-600 text-white'
                    : 'bg-indigo-600 text-white'
                : 'bg-slate-900/80 text-slate-300 border border-indigo-400/20'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="glass-panel rounded-2xl overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-xs text-slate-400 border-b border-indigo-400/20">
              <th className="p-3.5 text-start">Student</th>
              <th className="p-3.5 text-start">Month</th>
              <th className="p-3.5 text-start">Amount</th>
              <th className="p-3.5 text-start">Payment Date</th>
              <th className="p-3.5 text-start">Status</th>
              <th className="p-3.5 text-end">Actions</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((p) => {
              const st = data.students.find((s) => s.id === p.studentId);
              const reminderMsg = buildFeeReminderMessage(
                st?.name || 'Student',
                p.month,
                p.amount,
                data.settings.whatsappNumber,
              );
              const waUrl = buildWhatsappUrl(st?.fatherWhatsapp || data.settings.whatsappNumber, reminderMsg);
              return (
                <tr key={p.id} className="border-b border-indigo-400/10 last:border-0 hover:bg-white/5">
                  <td className="p-3.5 font-semibold text-white whitespace-nowrap">{st?.name || 'Unknown'}</td>
                  <td className="p-3.5 text-slate-300 whitespace-nowrap">{p.month}</td>
                  <td className="p-3.5 text-white font-semibold tabular-nums whitespace-nowrap">
                    Rs {p.amount.toLocaleString()}
                  </td>
                  <td className="p-3.5 text-slate-400 tabular-nums whitespace-nowrap">{p.date || '—'}</td>
                  <td className="p-3.5 whitespace-nowrap">
                    <button
                      type="button"
                      onClick={() => onTogglePaymentStatus(p.id)}
                      className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-bold cursor-pointer ${
                        p.status === 'Paid'
                          ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-400/40'
                          : 'bg-rose-500/20 text-rose-300 border border-rose-400/40'
                      }`}
                    >
                      {p.status === 'Paid' ? <CheckCircle2 className="w-3.5 h-3.5" /> : <XCircle className="w-3.5 h-3.5" />}
                      {p.status}
                    </button>
                  </td>
                  <td className="p-3.5">
                    <div className="flex items-center justify-end gap-2">
                      {p.status === 'Unpaid' && (
                        <a
                          href={waUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold shiny-btn-green text-white whitespace-nowrap"
                        >
                          <MessageCircle className="w-3.5 h-3.5" />
                          WhatsApp Reminder
                        </a>
                      )}
                      <button
                        type="button"
                        onClick={() => onDeletePayment(p.id)}
                        aria-label={`Delete fee for ${st?.name || 'student'}`}
                        className="w-8 h-8 rounded-lg bg-slate-800 hover:bg-rose-600 text-slate-200 flex items-center justify-center cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
            {rows.length === 0 && (
              <tr>
                <td colSpan={6} className="p-8 text-center text-slate-400">
                  No {filter.toLowerCase()} fee records found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <Modal open={modalOpen} title="Add Fee Payment Record" onClose={() => setModalOpen(false)}>
        <form onSubmit={handleCreate} className="space-y-3">
          <label className="block">
            <span className="text-xs font-semibold text-slate-300">Student</span>
            <select className="bca-input mt-1" value={studentId} onChange={(e) => setStudentId(e.target.value)} required>
              {data.students.map((s) => (
                <option key={s.id} value={s.id}>{s.name} ({s.rollNo})</option>
              ))}
            </select>
          </label>
          <div className="grid grid-cols-2 gap-3">
            <label className="block">
              <span className="text-xs font-semibold text-slate-300">Month</span>
              <input className="bca-input mt-1" value={month} onChange={(e) => setMonth(e.target.value)} required />
            </label>
            <label className="block">
              <span className="text-xs font-semibold text-slate-300">Amount (Rs)</span>
              <input type="number" className="bca-input mt-1" value={amount} onChange={(e) => setAmount(Number(e.target.value))} required />
            </label>
          </div>
          <label className="block">
            <span className="text-xs font-semibold text-slate-300">Status</span>
            <select className="bca-input mt-1" value={status} onChange={(e) => setStatus(e.target.value as 'Paid' | 'Unpaid')}>
              <option value="Paid">Paid</option>
              <option value="Unpaid">Unpaid</option>
            </select>
          </label>
          <div className="flex justify-end gap-2 pt-2">
            <button type="button" onClick={() => setModalOpen(false)} className="px-4 py-2 rounded-xl bg-slate-800 text-slate-200 cursor-pointer">
              Cancel
            </button>
            <button type="submit" className="inline-flex items-center gap-1.5 px-5 py-2 rounded-xl shiny-btn-green text-white font-bold cursor-pointer">
              <Wallet className="w-4 h-4" /> Save Fee
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}

export function AttendanceView({
  data,
  onSetAttendance,
}: {
  data: AppData;
  onSetAttendance: (studentId: string, date: string, status: AttendanceStatus) => void;
}) {
  const [date, setDate] = useState(getTodayIso());
  const summary = calculateAttendanceSummary(data.attendance, date);

  const getStatus = (studentId: string): AttendanceStatus | undefined =>
    data.attendance.find((a) => a.studentId === studentId && a.date === date)?.status;

  const absentStudents = data.students.filter((s) => getStatus(s.id) === 'Absent');

  return (
    <div className="space-y-6">
      <SectionHeader
        title="Daily Attendance"
        subtitle="Mark Present, Absent, or Leave — Absent students automatically get a WhatsApp parent alert"
        action={
          <label className="flex items-center gap-2 text-sm text-slate-300">
            <span>Date:</span>
            <input
              type="date"
              className="bca-input !w-auto !py-2"
              value={date}
              onChange={(e) => setDate(e.target.value)}
            />
          </label>
        }
      />

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="glass-panel rounded-2xl p-4">
          <span className="text-xs text-slate-400">Attendance Rate</span>
          <p className="text-3xl font-display font-extrabold text-cyan-300 tabular-nums">{summary.percentage}%</p>
        </div>
        <div className="glass-panel rounded-2xl p-4 border-emerald-400/35">
          <span className="text-xs text-emerald-200">Present</span>
          <p className="text-3xl font-display font-extrabold text-emerald-300 tabular-nums">{summary.present}</p>
        </div>
        <div className="glass-panel rounded-2xl p-4 border-rose-400/35">
          <span className="text-xs text-rose-200">Absent</span>
          <p className="text-3xl font-display font-extrabold text-rose-300 tabular-nums">{summary.absent}</p>
        </div>
        <div className="glass-panel rounded-2xl p-4 border-amber-400/35">
          <span className="text-xs text-amber-200">Leave</span>
          <p className="text-3xl font-display font-extrabold text-amber-300 tabular-nums">{summary.leave}</p>
        </div>
      </div>

      <div className="glass-panel rounded-2xl overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-xs text-slate-400 border-b border-indigo-400/20">
              <th className="p-3.5 text-start">Student</th>
              <th className="p-3.5 text-start">Father & WhatsApp</th>
              <th className="p-3.5 text-start">Course</th>
              <th className="p-3.5 text-start">Mark Status</th>
              <th className="p-3.5 text-end">WhatsApp Alert</th>
            </tr>
          </thead>
          <tbody>
            {data.students.map((s) => {
              const st = getStatus(s.id);
              const absentMsg = buildAbsentMessage(s.name, data.settings.whatsappNumber);
              const waUrl = buildWhatsappUrl(s.fatherWhatsapp, absentMsg);
              return (
                <tr key={s.id} className="border-b border-indigo-400/10 last:border-0 hover:bg-white/5">
                  <td className="p-3.5 font-semibold text-white whitespace-nowrap">
                    {s.name}
                    <div className="text-xs font-normal text-slate-400 font-mono">{s.rollNo}</div>
                  </td>
                  <td className="p-3.5 text-slate-300 whitespace-nowrap">
                    {s.fatherName}
                    <div className="text-xs text-cyan-300 tabular-nums">{s.fatherWhatsapp}</div>
                  </td>
                  <td className="p-3.5 text-slate-300 whitespace-nowrap">{s.courseName}</td>
                  <td className="p-3.5">
                    <div className="flex items-center gap-1.5">
                      {(['Present', 'Absent', 'Leave'] as AttendanceStatus[]).map((opt) => (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => onSetAttendance(s.id, date, opt)}
                          className={`px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer transition-colors ${
                            st === opt
                              ? opt === 'Present'
                                ? 'bg-emerald-600 text-white'
                                : opt === 'Absent'
                                  ? 'bg-rose-600 text-white'
                                  : 'bg-amber-500 text-slate-950'
                              : 'bg-slate-900 text-slate-300 border border-indigo-400/20 hover:bg-slate-800'
                          }`}
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                  </td>
                  <td className="p-3.5 text-end whitespace-nowrap">
                    {st === 'Absent' ? (
                      <a
                        href={waUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 shiny-btn-green text-white font-bold text-xs rounded-xl px-3.5 py-2"
                      >
                        <MessageCircle className="w-3.5 h-3.5" />
                        Send Absent Msg
                      </a>
                    ) : (
                      <span className="text-xs text-slate-500">—</span>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {absentStudents.length > 0 && (
        <div className="glass-panel-glow rounded-2xl p-5 space-y-3 border-rose-400/40">
          <h3 className="font-display font-bold text-rose-200 text-base">
            Prepared Absent WhatsApp Messages ({absentStudents.length})
          </h3>
          {absentStudents.map((s) => {
            const msg = buildAbsentMessage(s.name, data.settings.whatsappNumber);
            return (
              <div key={s.id} className="rounded-xl bg-slate-950/75 border border-rose-400/25 p-3.5 flex flex-wrap items-center justify-between gap-3">
                <div className="text-xs text-slate-200 max-w-2xl">
                  <strong className="text-white">{s.name}</strong> → Father ({s.fatherWhatsapp}): {msg}
                </div>
                <a
                  href={buildWhatsappUrl(s.fatherWhatsapp, msg)}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 shiny-btn-green text-white text-xs font-bold rounded-lg px-4 py-2"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  Send
                </a>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

export function StudentsView({
  data,
  onAddStudent,
  onUpdateStudent,
  onDeleteStudent,
  onNotify,
}: {
  data: AppData;
  onAddStudent: (s: Student) => void;
  onUpdateStudent: (s: Student) => void;
  onDeleteStudent: (id: string) => void;
  onNotify: (msg: string) => void;
}) {
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<Student | null>(null);
  const [query, setQuery] = useState('');
  const [form, setForm] = useState({
    name: '',
    fatherName: '',
    fatherWhatsapp: '',
    studentPhone: '',
    courseId: data.courses[0]?.id || '',
    classTime: CLASS_TIMES[0],
    admissionDate: getTodayIso(),
    photo: '',
  });

  const filtered = searchStudents(data.students, query);

  const openAdd = () => {
    setEditing(null);
    setForm({
      name: '',
      fatherName: '',
      fatherWhatsapp: '',
      studentPhone: '',
      courseId: data.courses[0]?.id || '',
      classTime: CLASS_TIMES[0],
      admissionDate: getTodayIso(),
      photo: '',
    });
    setModalOpen(true);
  };

  const openEdit = (s: Student) => {
    setEditing(s);
    setForm({
      name: s.name,
      fatherName: s.fatherName,
      fatherWhatsapp: s.fatherWhatsapp,
      studentPhone: s.studentPhone,
      courseId: s.courseId,
      classTime: s.classTime,
      admissionDate: s.admissionDate,
      photo: s.photo || '',
    });
    setModalOpen(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const course = data.courses.find((c) => c.id === form.courseId) || data.courses[0];
    if (editing) {
      onUpdateStudent({
        ...editing,
        ...form,
        fatherWhatsapp: normalizeWhatsappNumber(form.fatherWhatsapp),
        courseName: course.name,
      });
      onNotify(`Updated ${form.name}`);
    } else {
      onAddStudent({
        id: `s-${Date.now()}`,
        rollNo: `BCA-${new Date().getFullYear()}-${String(data.students.length + 1).padStart(3, '0')}`,
        name: form.name.trim(),
        fatherName: form.fatherName.trim(),
        fatherWhatsapp: normalizeWhatsappNumber(form.fatherWhatsapp),
        studentPhone: form.studentPhone.trim() || form.fatherWhatsapp.trim(),
        courseId: course.id,
        courseName: course.name,
        classTime: form.classTime,
        admissionDate: form.admissionDate,
        photo: form.photo,
        status: 'Active',
        totalFee: course.fee * (course.duration === '2-Year' ? 24 : 12),
      });
      onNotify(`Added student ${form.name}`);
    }
    setModalOpen(false);
  };

  return (
    <div className="space-y-6">
      <SectionHeader
        title="Students Directory"
        subtitle={`Managing ${data.students.length} enrolled students at ${data.settings.centerName}`}
        action={
          <>
            <input
              type="search"
              className="bca-input !w-60 !py-2"
              placeholder="Filter students..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            <button
              type="button"
              onClick={openAdd}
              className="inline-flex items-center gap-1.5 shiny-btn-orange text-white font-bold rounded-xl px-4 py-2 text-sm cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              Add Student
            </button>
          </>
        }
      />

      <div className="glass-panel rounded-2xl overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-xs text-slate-400 border-b border-indigo-400/20">
              <th className="p-3.5 text-start">Student</th>
              <th className="p-3.5 text-start">Father Name</th>
              <th className="p-3.5 text-start">WhatsApp</th>
              <th className="p-3.5 text-start">Course</th>
              <th className="p-3.5 text-start">Class Time</th>
              <th className="p-3.5 text-end">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((s) => (
              <tr key={s.id} className="border-b border-indigo-400/10 last:border-0 hover:bg-white/5">
                <td className="p-3.5 whitespace-nowrap">
                  <div className="flex items-center gap-3">
                    <ImageWithFallback
                      src={s.photo}
                      alt={s.name}
                      fallbackLabel={s.name}
                      className="w-10 h-10 rounded-full object-cover border border-cyan-400/40 shrink-0"
                    />
                    <div>
                      <p className="font-semibold text-white">{s.name}</p>
                      <p className="text-xs text-slate-400 font-mono">{s.rollNo}</p>
                    </div>
                  </div>
                </td>
                <td className="p-3.5 text-slate-300 whitespace-nowrap">{s.fatherName}</td>
                <td className="p-3.5 text-cyan-300 tabular-nums whitespace-nowrap">{s.fatherWhatsapp}</td>
                <td className="p-3.5 text-slate-200 whitespace-nowrap">{s.courseName}</td>
                <td className="p-3.5 text-slate-400 text-xs whitespace-nowrap tabular-nums">
                  <Clock className="w-3.5 h-3.5 inline me-1" />
                  {s.classTime}
                </td>
                <td className="p-3.5">
                  <div className="flex items-center justify-end gap-1.5">
                    <button
                      type="button"
                      onClick={() => openEdit(s)}
                      aria-label={`Edit ${s.name}`}
                      className="w-8 h-8 rounded-lg bg-slate-800 hover:bg-sky-600 text-white flex items-center justify-center cursor-pointer"
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onDeleteStudent(s.id)}
                      aria-label={`Delete ${s.name}`}
                      className="w-8 h-8 rounded-lg bg-slate-800 hover:bg-rose-600 text-white flex items-center justify-center cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Modal open={modalOpen} title={editing ? 'Edit Student' : 'Add New Student'} onClose={() => setModalOpen(false)}>
        <form onSubmit={handleSave} className="space-y-3">
          <div className="flex items-center gap-3">
            <ImageWithFallback
              src={form.photo}
              alt="Student"
              fallbackLabel={form.name || 'ST'}
              className="w-14 h-14 rounded-xl object-cover border border-cyan-400/50"
            />
            <label className="cursor-pointer inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-bold shiny-btn-cyan text-white">
              <Upload className="w-3.5 h-3.5" />
              Upload Photo
              <input
                type="file"
                accept="image/*"
                className="sr-only"
                onChange={async (e) => {
                  const f = e.target.files?.[0];
                  if (f) setForm({ ...form, photo: await readFileAsDataUrl(f, 500) });
                  e.target.value = '';
                }}
              />
            </label>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <label className="block">
              <span className="text-xs font-semibold text-slate-300">Student Name</span>
              <input className="bca-input mt-1" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
            </label>
            <label className="block">
              <span className="text-xs font-semibold text-slate-300">Father&apos;s Name</span>
              <input className="bca-input mt-1" required value={form.fatherName} onChange={(e) => setForm({ ...form, fatherName: e.target.value })} />
            </label>
            <label className="block">
              <span className="text-xs font-semibold text-slate-300">Father WhatsApp</span>
              <input className="bca-input mt-1" required value={form.fatherWhatsapp} onChange={(e) => setForm({ ...form, fatherWhatsapp: e.target.value })} />
            </label>
            <label className="block">
              <span className="text-xs font-semibold text-slate-300">Student Phone</span>
              <input className="bca-input mt-1" value={form.studentPhone} onChange={(e) => setForm({ ...form, studentPhone: e.target.value })} />
            </label>
            <label className="block">
              <span className="text-xs font-semibold text-slate-300">Course</span>
              <select className="bca-input mt-1" value={form.courseId} onChange={(e) => setForm({ ...form, courseId: e.target.value })}>
                {data.courses.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
              </select>
            </label>
            <label className="block">
              <span className="text-xs font-semibold text-slate-300">Class Time</span>
              <select className="bca-input mt-1" value={form.classTime} onChange={(e) => setForm({ ...form, classTime: e.target.value })}>
                {CLASS_TIMES.map((time) => <option key={time} value={time}>{time}</option>)}
              </select>
            </label>
            <label className="block sm:col-span-2">
              <span className="text-xs font-semibold text-slate-300">Admission Date</span>
              <input type="date" className="bca-input mt-1" value={form.admissionDate} onChange={(e) => setForm({ ...form, admissionDate: e.target.value })} />
            </label>
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <button type="button" onClick={() => setModalOpen(false)} className="px-4 py-2 rounded-xl bg-slate-800 text-slate-200 cursor-pointer">
              Cancel
            </button>
            <button type="submit" className="px-5 py-2 rounded-xl shiny-btn-orange text-white font-bold cursor-pointer">
              Save Student
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}

export function StudentSearchView({ data }: { data: AppData }) {
  const [query, setQuery] = useState('');
  const matches = searchStudents(data.students, query);

  return (
    <div className="space-y-6">
      <SectionHeader
        title="Student Search"
        subtitle="Search by student name, father's name, roll/phone number, or course to inspect full profile"
      />
      <div className="glass-panel-glow rounded-2xl p-4 flex items-center gap-3">
        <Search className="w-5 h-5 text-cyan-300 shrink-0" />
        <input
          type="search"
          className="bca-input !border-0 !bg-transparent !p-1 text-base"
          placeholder="Type name, father's name, BCA roll no, phone, or course..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {matches.map((s) => {
          const feeBal = getStudentFeeBalance(s, data.feePayments);
          const attRecs = data.attendance.filter((a) => a.studentId === s.id);
          const attSum = calculateAttendanceSummary(attRecs);
          const exam = data.results.filter((r) => r.studentId === s.id);
          return (
            <div key={s.id} className="glass-panel rounded-3xl p-5 space-y-4">
              <div className="flex items-center gap-4">
                <ImageWithFallback
                  src={s.photo}
                  alt={s.name}
                  fallbackLabel={s.name}
                  className="w-16 h-16 rounded-2xl object-cover border-2 border-cyan-400/50 shrink-0"
                />
                <div className="min-w-0">
                  <h3 className="font-display font-bold text-xl text-white truncate">{s.name}</h3>
                  <p className="text-sm text-slate-300 truncate">S/O {s.fatherName}</p>
                  <p className="text-xs text-cyan-300 font-mono">{s.rollNo} · {s.status}</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3 text-xs bg-slate-950/60 rounded-2xl p-3.5 border border-indigo-400/20">
                <div>
                  <span className="text-slate-400">Course</span>
                  <p className="text-white font-semibold mt-0.5">{s.courseName}</p>
                </div>
                <div>
                  <span className="text-slate-400">Class Time</span>
                  <p className="text-white font-semibold mt-0.5 tabular-nums">{s.classTime}</p>
                </div>
                <div>
                  <span className="text-slate-400">Father WhatsApp</span>
                  <p className="text-emerald-300 font-semibold mt-0.5 tabular-nums">{s.fatherWhatsapp}</p>
                </div>
                <div>
                  <span className="text-slate-400">Attendance</span>
                  <p className="text-cyan-300 font-semibold mt-0.5 tabular-nums">{attSum.percentage}% ({attSum.present}/{attSum.total})</p>
                </div>
                <div>
                  <span className="text-slate-400">Fees Paid / Pending</span>
                  <p className="text-white font-semibold mt-0.5 tabular-nums">
                    Rs {feeBal.paid.toLocaleString()} / <span className={feeBal.unpaid > 0 ? 'text-rose-300' : 'text-emerald-300'}>Rs {feeBal.unpaid.toLocaleString()}</span>
                  </p>
                </div>
                <div>
                  <span className="text-slate-400">Latest Exam</span>
                  <p className="text-amber-300 font-semibold mt-0.5 tabular-nums">
                    {exam[0] ? `${exam[0].obtainedMarks}/${exam[0].totalMarks} (${calculateGrade(exam[0].obtainedMarks, exam[0].totalMarks).grade})` : 'Not graded'}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
        {matches.length === 0 && (
          <div className="md:col-span-2 glass-panel rounded-2xl p-10 text-center text-slate-400">
            No students matched &ldquo;{query}&rdquo;.
          </div>
        )}
      </div>
    </div>
  );
}

export function TeachersView({
  data,
  isAdmin,
  onAddTeacher,
  onDeleteTeacher,
  onUpdateTeacherPhoto,
  onNotify,
}: {
  data: AppData;
  isAdmin: boolean;
  onAddTeacher: (t: Teacher) => void;
  onDeleteTeacher: (id: string) => void;
  onUpdateTeacherPhoto: (id: string, photo: string) => void;
  onNotify: (msg: string) => void;
}) {
  const [modalOpen, setModalOpen] = useState(false);
  const [name, setName] = useState('');
  const [subject, setSubject] = useState('');
  const [experience, setExperience] = useState('3 Years');
  const [photo, setPhoto] = useState('');

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    onAddTeacher({ id: `t-${Date.now()}`, name, subject, experience, photo });
    setModalOpen(false);
    setName('');
    setSubject('');
    setPhoto('');
    onNotify('Teacher added!');
  };

  return (
    <div className="space-y-6">
      <SectionHeader
        title="Our Teachers"
        subtitle="Dedicated faculty guiding students in coding, design, office, and digital business"
        action={
          <button
            type="button"
            onClick={() => setModalOpen(true)}
            className="inline-flex items-center gap-1.5 shiny-btn-purple text-white font-bold rounded-xl px-4 py-2 text-sm cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            Add Teacher
          </button>
        }
      />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {data.teachers.map((tr) => (
          <div key={tr.id} className="glass-panel-glow rounded-3xl p-5 flex flex-col items-center text-center">
            <ImageWithFallback
              src={tr.photo}
              alt={tr.name}
              fallbackLabel={tr.name.replace(/^Sir |^Miss /, '')}
              className="w-24 h-24 rounded-full object-cover border-2 border-purple-400/70 shadow-[0_0_24px_rgba(168,85,247,0.35)]"
            />
            <h3 className="font-display font-bold text-lg text-white mt-4">{tr.name}</h3>
            <p className="text-sm text-cyan-200 mt-1">{tr.subject}</p>
            <p className="text-xs text-amber-300 font-semibold mt-1 flex items-center gap-1">
              <GraduationCap className="w-3.5 h-3.5" /> {tr.experience} Experience
            </p>
            <div className="mt-4 flex items-center gap-2 w-full">
              <label className="flex-1 cursor-pointer inline-flex items-center justify-center gap-1.5 rounded-xl py-2 px-3 text-xs font-semibold bg-slate-800 hover:bg-indigo-700 text-white border border-indigo-400/30">
                <Upload className="w-3.5 h-3.5" />
                Photo
                <input
                  type="file"
                  accept="image/*"
                  className="sr-only"
                  onChange={async (e) => {
                    const f = e.target.files?.[0];
                    if (f) onUpdateTeacherPhoto(tr.id, await readFileAsDataUrl(f, 500));
                    e.target.value = '';
                  }}
                />
              </label>
              {isAdmin && (
                <button
                  type="button"
                  onClick={() => onDeleteTeacher(tr.id)}
                  aria-label={`Delete ${tr.name}`}
                  className="w-9 h-9 rounded-xl bg-slate-800 hover:bg-rose-600 text-white flex items-center justify-center cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      <Modal open={modalOpen} title="Add Teacher" onClose={() => setModalOpen(false)}>
        <form onSubmit={handleSave} className="space-y-3">
          <label className="block">
            <span className="text-xs font-semibold text-slate-300">Name</span>
            <input className="bca-input mt-1" required value={name} onChange={(e) => setName(e.target.value)} />
          </label>
          <label className="block">
            <span className="text-xs font-semibold text-slate-300">Subject</span>
            <input className="bca-input mt-1" required value={subject} onChange={(e) => setSubject(e.target.value)} />
          </label>
          <label className="block">
            <span className="text-xs font-semibold text-slate-300">Experience</span>
            <input className="bca-input mt-1" required value={experience} onChange={(e) => setExperience(e.target.value)} />
          </label>
          <label className="cursor-pointer inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-bold shiny-btn-cyan text-white">
            <Upload className="w-3.5 h-3.5" />
            Upload Photo
            <input
              type="file"
              accept="image/*"
              className="sr-only"
              onChange={async (e) => {
                const f = e.target.files?.[0];
                if (f) setPhoto(await readFileAsDataUrl(f, 500));
                e.target.value = '';
              }}
            />
          </label>
          <div className="flex justify-end gap-2 pt-2">
            <button type="button" onClick={() => setModalOpen(false)} className="px-4 py-2 rounded-xl bg-slate-800 text-slate-200 cursor-pointer">
              Cancel
            </button>
            <button type="submit" className="px-5 py-2 rounded-xl shiny-btn-purple text-white font-bold cursor-pointer">
              Save Teacher
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
