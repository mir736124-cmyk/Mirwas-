import React, { useState } from 'react';
import {
  Users,
  GraduationCap,
  BookOpen,
  Wallet,
  PhoneCall,
  UserPlus,
  MessageCircle,
  Upload,
  CheckCircle2,
  CalendarDays,
  Clock,
  FileText,
  Award,
  Images,
  Printer,
  Download,
  Settings,
  Sparkles,
  Trash2,
  Plus,
  ExternalLink,
  Bell,
  Trophy,
  Newspaper,
  BookMarked,
  ShieldCheck,
  Edit3,
} from 'lucide-react';
import type { AppData, Course, Language, Student, ViewId } from '../types';
import type { TranslationStrings } from '../data/translations';
import { getTodayIso } from '../data/seedData';
import {
  buildAdmissionMessage,
  buildOnlineClassMessage,
  buildWhatsappUrl,
  calculateAttendanceSummary,
  calculateFeeSummary,
  normalizeWhatsappNumber,
} from '../utils/logic';
import { exportStudentsCsv, readFileAsDataUrl } from '../utils/storage';
import { downloadStandaloneHtmlFile } from '../utils/exportHtml';
import { CourseIcon, ImageWithFallback, Modal, SectionHeader, SocialIconsRow } from './SharedUI';
import { Tilt3DCard } from './Tilt3DCard';
import { QrCodeCard } from './QrCodeCard';
import { AttendanceDonutChart, PerformanceBarChart } from './Charts';

const CLASS_TIMES = [
  '08:00 AM - 10:00 AM',
  '10:00 AM - 12:00 PM',
  '12:00 PM - 02:00 PM',
  '02:00 PM - 04:00 PM',
  '04:00 PM - 06:00 PM',
];

export function HomeView({
  data,
  t,
  isAdmin,
  onNavigate,
  onUpdateSettingsImage,
  onNotify,
}: {
  data: AppData;
  t: TranslationStrings;
  isAdmin: boolean;
  onNavigate: (view: ViewId) => void;
  onUpdateSettingsImage: (field: 'logo' | 'heroImage' | 'centerPhoto' | 'center3DPhoto', file: File) => void;
  onNotify: (msg: string) => void;
}) {
  const today = getTodayIso();
  const att = calculateAttendanceSummary(data.attendance, today);
  const fees = calculateFeeSummary(data.students, data.feePayments);
  const waDirect = buildWhatsappUrl(
    data.settings.whatsappNumber,
    `Assalamu Alaikum! I want information about ${data.settings.centerName}, Pishin.`,
  );

  const quickActions: { label: string; view?: ViewId; action?: () => void; icon: React.ReactNode; color: string }[] = [
    { label: t.sections.addStudent, view: 'students', icon: <UserPlus className="w-4 h-4" />, color: 'text-sky-300' },
    { label: t.nav.fees, view: 'fees', icon: <Wallet className="w-4 h-4" />, color: 'text-emerald-300' },
    { label: t.nav.attendance, view: 'attendance', icon: <CheckCircle2 className="w-4 h-4" />, color: 'text-cyan-300' },
    { label: t.nav.timetable, view: 'timetable', icon: <CalendarDays className="w-4 h-4" />, color: 'text-purple-300' },
    { label: t.nav.results, view: 'results', icon: <Trophy className="w-4 h-4" />, color: 'text-amber-300' },
    { label: t.nav.certificates, view: 'certificates', icon: <Award className="w-4 h-4" />, color: 'text-pink-300' },
    { label: t.sections.uploadPhoto, view: 'gallery', icon: <Upload className="w-4 h-4" />, color: 'text-indigo-300' },
    { label: t.nav.reports, view: isAdmin ? 'adminDashboard' : 'adminLogin', icon: <FileText className="w-4 h-4" />, color: 'text-orange-300' },
    { label: t.sections.download, action: () => { exportStudentsCsv(data); onNotify('CSV downloaded'); }, icon: <Download className="w-4 h-4" />, color: 'text-teal-300' },
    { label: t.sections.print, action: () => window.print(), icon: <Printer className="w-4 h-4" />, color: 'text-slate-200' },
    { label: t.nav.settings, view: 'settings', icon: <Settings className="w-4 h-4" />, color: 'text-violet-300' },
    { label: t.nav.aiAssistant, view: 'aiAssistant', icon: <Sparkles className="w-4 h-4" />, color: 'text-yellow-300' },
  ];

  const bottomDock: { label: string; view: ViewId; icon: React.ReactNode; grad: string }[] = [
    { label: t.nav.certificates, view: 'certificates', icon: <Award className="w-6 h-6 text-white" />, grad: 'from-amber-400 to-orange-600' },
    { label: t.nav.gallery, view: 'gallery', icon: <Images className="w-6 h-6 text-white" />, grad: 'from-sky-400 to-blue-600' },
    { label: t.nav.library, view: 'library', icon: <BookMarked className="w-6 h-6 text-white" />, grad: 'from-emerald-400 to-teal-600' },
    { label: t.nav.events, view: 'events', icon: <CalendarDays className="w-6 h-6 text-white" />, grad: 'from-rose-400 to-pink-600' },
    { label: t.nav.news, view: 'news', icon: <Newspaper className="w-6 h-6 text-white" />, grad: 'from-indigo-400 to-purple-600' },
    { label: t.nav.results, view: 'results', icon: <Trophy className="w-6 h-6 text-white" />, grad: 'from-yellow-400 to-amber-600' },
    { label: t.sections.downloadSingleHtml, view: 'settings', icon: <Download className="w-6 h-6 text-white" />, grad: 'from-cyan-400 to-indigo-600' },
  ];

  return (
    <div className="space-y-6">
      {/* Main Hero + Right Utility Column matching reference image */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-stretch">
        <div className="xl:col-span-9 flex flex-col gap-5">
          {/* Welcome Neon Hero Banner */}
          <section className="relative overflow-hidden rounded-3xl border border-purple-400/40 bg-gradient-to-br from-indigo-700/80 via-purple-700/75 to-blue-800/80 p-5 sm:p-7 shadow-[0_18px_50px_rgba(79,70,229,0.35)]">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
              <div className="md:col-span-7 relative z-10">
                <h1 className="font-display font-extrabold text-2xl sm:text-4xl lg:text-[42px] text-white leading-[1.12] tracking-tight [text-wrap:balance]">
                  {isAdmin ? t.hero.welcomeAdmin : t.hero.welcomeGuest}
                </h1>
                <p className="text-sm sm:text-base text-indigo-100 mt-2 max-w-xl" dir="ltr">
                  {data.settings.centerName} · {data.settings.address}
                </p>

                <div className="mt-4 grid grid-cols-2 sm:flex sm:flex-wrap gap-2.5">
                  <button
                    type="button"
                    onClick={() => onNavigate('admission')}
                    className="inline-flex items-center justify-center gap-1.5 sm:gap-2 rounded-xl px-3.5 sm:px-5 py-2.5 sm:py-3 text-xs sm:text-base font-bold text-white shiny-btn-orange transition-transform active:scale-95 cursor-pointer"
                  >
                    <UserPlus className="w-4 h-4 sm:w-5 sm:h-5 shrink-0" />
                    <span className="truncate">{t.hero.onlineAdmission}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate('onlineClass')}
                    className="inline-flex items-center justify-center gap-1.5 sm:gap-2 rounded-xl px-3.5 sm:px-5 py-2.5 sm:py-3 text-xs sm:text-base font-bold text-white shiny-btn-cyan transition-transform active:scale-95 cursor-pointer"
                  >
                    <PhoneCall className="w-4 h-4 sm:w-5 sm:h-5 shrink-0" />
                    <span className="truncate">{t.hero.joinOnlineClass}</span>
                  </button>
                  <a
                    href={waDirect}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 sm:gap-2 rounded-xl px-3.5 sm:px-5 py-2.5 sm:py-3 text-xs sm:text-base font-bold text-white shiny-btn-green transition-transform active:scale-95"
                  >
                    <MessageCircle className="w-4 h-4 sm:w-5 sm:h-5 shrink-0" />
                    <span className="truncate">{t.hero.whatsappUs}</span>
                  </a>
                  <a
                    href={data.settings.whatsappGroupLink}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 sm:gap-2 rounded-xl px-3.5 sm:px-4 py-2.5 sm:py-3 text-xs sm:text-sm font-semibold text-white bg-white/15 hover:bg-white/25 border border-white/25 transition-colors"
                  >
                    <Users className="w-4 h-4 shrink-0" />
                    <span className="truncate">{t.hero.whatsappGroup}</span>
                  </a>
                </div>

                {/* Upload buttons matching hero requirement */}
                <div className="mt-4 flex flex-wrap items-center gap-2 text-xs">
                  <span className="text-amber-200 font-semibold">{t.hero.badgeOpen}</span>
                  <span className="text-indigo-200">·</span>
                  <span className="text-cyan-200 font-semibold">{t.hero.badgeBatch}</span>
                  <span className="text-indigo-200">·</span>
                  <label className="cursor-pointer inline-flex items-center gap-1 text-white/90 hover:text-amber-200 underline underline-offset-4">
                    <Upload className="w-3.5 h-3.5" />
                    <span>{t.hero.uploadLogo}</span>
                    <input
                      type="file"
                      accept="image/*"
                      className="sr-only"
                      onChange={(e) => {
                        const f = e.target.files?.[0];
                        if (f) onUpdateSettingsImage('logo', f);
                        e.target.value = '';
                      }}
                    />
                  </label>
                  <label className="cursor-pointer inline-flex items-center gap-1 text-white/90 hover:text-cyan-200 underline underline-offset-4">
                    <Upload className="w-3.5 h-3.5" />
                    <span>{t.hero.uploadCenterPhoto}</span>
                    <input
                      type="file"
                      accept="image/*"
                      className="sr-only"
                      onChange={(e) => {
                        const f = e.target.files?.[0];
                        if (f) onUpdateSettingsImage('centerPhoto', f);
                        e.target.value = '';
                      }}
                    />
                  </label>
                </div>
              </div>

              <div className="md:col-span-5">
                <div className="rounded-2xl overflow-hidden border border-cyan-300/40 shadow-[0_0_35px_rgba(34,211,238,0.28)] aspect-[16/10] bg-indigo-950">
                  <ImageWithFallback
                    src={data.settings.heroImage}
                    alt="Students learning computer skills at Burhan Computer Academy"
                    className="w-full h-full object-cover"
                    fallbackLabel="BCA"
                  />
                </div>
              </div>
            </div>
          </section>

          {/* 4 Colorful Neon KPI Cards matching reference image */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <button
              type="button"
              onClick={() => onNavigate('students')}
              className="text-start rounded-2xl p-4 sm:p-5 bg-gradient-to-br from-blue-600/85 to-indigo-700/85 border border-sky-300/40 shadow-[0_10px_28px_rgba(37,99,235,0.35)] hover:scale-[1.02] transition-transform cursor-pointer"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs sm:text-sm font-medium text-sky-100">{t.stats.totalStudents}</span>
                <Users className="w-5 h-5 text-sky-200" />
              </div>
              <p className="text-2xl sm:text-3xl font-display font-extrabold text-white mt-2 tabular-nums">
                {data.students.length}
              </p>
              <p className="text-xs text-emerald-200 mt-1">Active records</p>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('teachers')}
              className="text-start rounded-2xl p-4 sm:p-5 bg-gradient-to-br from-purple-600/85 to-fuchsia-700/85 border border-purple-300/40 shadow-[0_10px_28px_rgba(147,51,234,0.35)] hover:scale-[1.02] transition-transform cursor-pointer"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs sm:text-sm font-medium text-purple-100">{t.stats.teachers}</span>
                <GraduationCap className="w-5 h-5 text-purple-200" />
              </div>
              <p className="text-2xl sm:text-3xl font-display font-extrabold text-white mt-2 tabular-nums">
                {data.teachers.length}
              </p>
              <p className="text-xs text-purple-100 mt-1">Expert faculty</p>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('courses')}
              className="text-start rounded-2xl p-4 sm:p-5 bg-gradient-to-br from-pink-600/85 to-rose-600/85 border border-pink-300/40 shadow-[0_10px_28px_rgba(225,29,72,0.32)] hover:scale-[1.02] transition-transform cursor-pointer"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs sm:text-sm font-medium text-pink-100">{t.stats.courses}</span>
                <BookOpen className="w-5 h-5 text-pink-200" />
              </div>
              <p className="text-2xl sm:text-3xl font-display font-extrabold text-white mt-2 tabular-nums">
                {data.courses.length}
              </p>
              <p className="text-xs text-amber-100 mt-1" dir="ltr">1-Year &amp; 2-Year</p>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('fees')}
              className="text-start rounded-2xl p-4 sm:p-5 bg-gradient-to-br from-emerald-600/85 to-teal-700/85 border border-emerald-300/40 shadow-[0_10px_28px_rgba(16,185,129,0.32)] hover:scale-[1.02] transition-transform cursor-pointer"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs sm:text-sm font-medium text-emerald-100">{t.stats.feesCollected}</span>
                <Wallet className="w-5 h-5 text-emerald-200" />
              </div>
              <p className="text-2xl sm:text-3xl font-display font-extrabold text-white mt-2 tabular-nums" dir="ltr">
                Rs {fees.totalCollected.toLocaleString()}
              </p>
              <p className="text-xs text-emerald-100 mt-1 tabular-nums" dir="ltr">
                Pending: Rs {fees.totalRemaining.toLocaleString()}
              </p>
            </button>
          </div>

          {/* Our Courses Colorful Grid + Quick Actions */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            <div className="lg:col-span-7 glass-panel rounded-2xl p-5">
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-display font-bold text-lg text-white">{t.sections.ourCourses}</h2>
                <button
                  type="button"
                  onClick={() => onNavigate('courses')}
                  className="text-xs font-semibold text-cyan-300 hover:text-white cursor-pointer"
                >
                  {t.sections.viewAll} →
                </button>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {data.courses.slice(0, 9).map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => onNavigate('courses')}
                    className={`rounded-2xl p-3.5 text-center bg-gradient-to-br ${c.gradient} border border-white/25 shadow-lg hover:scale-[1.03] transition-transform flex flex-col items-center justify-center gap-2 min-h-[100px] cursor-pointer`}
                  >
                    <CourseIcon name={c.icon} className="w-7 h-7 text-white drop-shadow" />
                    <span className="text-xs sm:text-sm font-bold text-white leading-tight">{c.shortName}</span>
                    <span className="text-[11px] text-white/90 tabular-nums" dir="ltr">{c.duration} · Rs {c.fee}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 glass-panel rounded-2xl p-5">
              <h2 className="font-display font-bold text-lg text-white mb-4">{t.sections.quickActions}</h2>
              <div className="grid grid-cols-2 gap-2.5">
                {quickActions.map((qa) => (
                  <button
                    key={qa.label}
                    type="button"
                    onClick={() => (qa.action ? qa.action() : qa.view && onNavigate(qa.view))}
                    className="flex items-center gap-2 rounded-xl px-3 py-2.5 bg-slate-900/75 hover:bg-indigo-900/75 border border-indigo-400/20 text-xs sm:text-sm font-medium text-slate-100 transition-colors cursor-pointer text-start"
                  >
                    <span className={`${qa.color} shrink-0`}>{qa.icon}</span>
                    <span className="truncate">{qa.label}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Center Photo Showcase + Charts */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <AttendanceDonutChart
              title={t.stats.attendanceToday}
              present={att.present}
              absent={att.absent}
              leave={att.leave}
              percentage={att.percentage}
            />
            <PerformanceBarChart title={t.stats.performance} />
            <div className="glass-panel rounded-2xl p-4 flex flex-col justify-between gap-3">
              <div className="rounded-xl overflow-hidden aspect-[4/3] border border-purple-400/30 relative">
                <ImageWithFallback
                  src={data.settings.centerPhoto}
                  alt="Burhan Computer Academy Classroom"
                  className="w-full h-full object-cover"
                  fallbackLabel="LAB"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-3">
                  <p className="text-sm font-bold text-white font-display">Inside Our Computer Lab</p>
                  <p className="text-xs text-cyan-200">{data.settings.cityShort}</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('gallery')}
                className="w-full rounded-xl py-2.5 px-4 text-sm font-semibold text-white shiny-btn-purple cursor-pointer"
              >
                Explore Gallery
              </button>
            </div>
          </div>

          {/* Recent Students & Upcoming Classes */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            <div className="lg:col-span-7 glass-panel rounded-2xl p-5 overflow-x-auto">
              <div className="flex items-center justify-between mb-3">
                <h2 className="font-display font-bold text-lg text-white">{t.sections.recentStudents}</h2>
                <button
                  type="button"
                  onClick={() => onNavigate('students')}
                  className="text-xs font-semibold text-cyan-300 hover:text-white cursor-pointer"
                >
                  {t.sections.viewAll}
                </button>
              </div>
              <table className="w-full text-sm">
                <thead>
                  <tr className="text-xs text-slate-400 border-b border-indigo-400/20">
                    <th className="py-2 text-start font-medium">Student</th>
                    <th className="py-2 text-start font-medium">Course</th>
                    <th className="py-2 text-start font-medium">Time</th>
                    <th className="py-2 text-start font-medium">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {data.students.slice(0, 5).map((s) => (
                    <tr key={s.id} className="border-b border-indigo-400/10 last:border-0 hover:bg-white/5">
                      <td className="py-2.5 font-semibold text-white whitespace-nowrap">{s.name}</td>
                      <td className="py-2.5 text-slate-300 whitespace-nowrap">{s.courseName}</td>
                      <td className="py-2.5 text-slate-400 text-xs whitespace-nowrap tabular-nums">{s.classTime}</td>
                      <td className="py-2.5 text-emerald-300 text-xs font-semibold whitespace-nowrap">{s.status}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="lg:col-span-5 glass-panel rounded-2xl p-5">
              <div className="flex items-center justify-between mb-3">
                <h2 className="font-display font-bold text-lg text-white">{t.sections.upcomingClasses}</h2>
                <button
                  type="button"
                  onClick={() => onNavigate('timetable')}
                  className="text-xs font-semibold text-cyan-300 hover:text-white cursor-pointer"
                >
                  {t.nav.timetable}
                </button>
              </div>
              <div className="space-y-2.5">
                {data.timetable.slice(0, 4).map((slot, idx) => {
                  const grads = [
                    'from-blue-600/35 to-cyan-600/20 border-cyan-400/30',
                    'from-pink-600/35 to-purple-600/20 border-pink-400/30',
                    'from-indigo-600/35 to-violet-600/20 border-indigo-400/30',
                    'from-orange-600/35 to-amber-600/20 border-amber-400/30',
                  ];
                  return (
                    <div
                      key={slot.id}
                      className={`rounded-xl px-3.5 py-2.5 bg-gradient-to-r ${grads[idx % grads.length]} border flex items-center justify-between gap-2`}
                    >
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-white truncate">{slot.courseName}</p>
                        <p className="text-xs text-slate-300 truncate">{slot.teacherName} · {slot.room}</p>
                      </div>
                      <span className="text-xs font-mono text-cyan-200 whitespace-nowrap tabular-nums">{slot.time.split(' - ')[0]}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Right Side Column matching reference image: 3D Center Photo, QR Code Location, Notifications, Socials */}
        <aside className="xl:col-span-3 flex flex-col gap-5">
          <Tilt3DCard
            imageSrc={data.settings.center3DPhoto}
            title={t.hero.center3DTitle}
            uploadLabel={t.hero.upload3DPhoto}
            onUpload={(file) => onUpdateSettingsImage('center3DPhoto', file)}
          />

          <QrCodeCard
            address={data.settings.address}
            title={t.hero.qrTitle}
            subtitle={t.hero.qrSubtitle}
            directionsLabel={t.hero.getDirections}
            compact
          />

          <div className="glass-panel rounded-2xl p-4">
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-display font-bold text-white text-base flex items-center gap-2">
                <Bell className="w-4 h-4 text-amber-300" />
                <span>{t.sections.notifications}</span>
              </h3>
              <button
                type="button"
                onClick={() => onNavigate('notifications')}
                className="text-xs text-cyan-300 hover:text-white cursor-pointer"
              >
                {t.sections.viewAll}
              </button>
            </div>
            <div className="space-y-2.5">
              {data.notifications.slice(0, 4).map((n) => (
                <div key={n.id} className="pb-2.5 border-b border-indigo-400/15 last:border-0 last:pb-0">
                  <p className="text-xs font-medium text-slate-100 leading-snug" dir="ltr">{n.title}</p>
                  <p className="text-[11px] text-slate-400 mt-0.5" dir="ltr">{n.time}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="glass-panel-glow rounded-2xl p-4 flex flex-col items-center text-center gap-3">
            <h3 className="font-display font-bold text-white text-base">{t.sections.followUs}</h3>
            <SocialIconsRow socialLinks={data.settings.socialLinks} whatsappNumber={data.settings.whatsappNumber} />
            <a
              href={data.settings.whatsappGroupLink}
              target="_blank"
              rel="noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold text-white shiny-btn-green"
            >
              <MessageCircle className="w-4 h-4" />
              <span>{t.hero.whatsappGroup}</span>
            </a>
            <p className="text-[11px] text-slate-300 leading-snug">
              WhatsApp Group linked with {data.settings.whatsappNumber} — members can open the live portal directly.
            </p>
          </div>
        </aside>
      </div>

      {/* Glowing Shortcut Dock matching reference image bottom row */}
      <div className="glass-panel-glow rounded-2xl p-3 sm:p-4 overflow-x-auto">
        <div className="flex items-center justify-between gap-3 min-w-max">
          {bottomDock.map((item) => (
            <button
              key={item.label}
              type="button"
              onClick={() => (item.label === t.sections.downloadSingleHtml ? downloadStandaloneHtmlFile(data) : onNavigate(item.view))}
              className="flex flex-col items-center gap-1.5 px-3 py-2 rounded-xl hover:bg-white/10 transition-colors cursor-pointer min-w-[92px]"
            >
              <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${item.grad} flex items-center justify-center shadow-lg`}>
                {item.icon}
              </div>
              <span className="text-xs font-semibold text-slate-200 whitespace-nowrap">{item.label}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export function AboutView({ data, onNavigate }: { data: AppData; onNavigate: (v: ViewId) => void }) {
  return (
    <div className="space-y-6">
      <SectionHeader
        title={`About ${data.settings.centerName}`}
        subtitle={data.settings.tagline}
      />
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 glass-panel-glow rounded-3xl p-6 sm:p-8 space-y-4">
          <h3 className="font-display font-bold text-2xl text-white">Empowering Youth in Pishin, Balochistan</h3>
          <p className="text-slate-200 leading-relaxed">
            <strong>{data.settings.centerName}</strong> is a premier hands-on technology institute located at{' '}
            <strong>{data.settings.address}</strong>. Our mission is to equip students with practical digital skills
            across Microsoft Office, Graphic Designing, Web Development, DIT, App Development, Video Editing,
            Blockchain, Digital Marketing, and Digital Business.
          </p>
          <p className="text-slate-300 leading-relaxed">
            We offer both 1-Year and 2-Year diploma tracks, live online classes via Google Meet / Zoom / WhatsApp Call,
            parent attendance alerts, verified printable certificates, and multilingual support in Pashto, Urdu, and English.
          </p>
          <div className="pt-2 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => onNavigate('admission')}
              className="shiny-btn-orange text-white font-bold rounded-xl px-5 py-3 text-sm cursor-pointer"
            >
              Apply for Admission
            </button>
            <button
              type="button"
              onClick={() => onNavigate('courses')}
              className="shiny-btn-cyan text-white font-bold rounded-xl px-5 py-3 text-sm cursor-pointer"
            >
              Explore All Courses
            </button>
          </div>
        </div>
        <div className="lg:col-span-5">
          <Tilt3DCard
            imageSrc={data.settings.center3DPhoto}
            title="Burhan Computer Academy Campus"
            uploadLabel="Campus View"
          />
        </div>
      </div>
    </div>
  );
}

export function CoursesView({
  data,
  isAdmin,
  onAddCourse,
  onUpdateCourse,
  onDeleteCourse,
  onNavigate,
  onNotify,
}: {
  data: AppData;
  isAdmin: boolean;
  onAddCourse: (course: Course) => void;
  onUpdateCourse: (course: Course) => void;
  onDeleteCourse: (id: string) => void;
  onNavigate: (v: ViewId) => void;
  onNotify: (msg: string) => void;
}) {
  const [filterDuration, setFilterDuration] = useState<'All' | '1-Year' | '2-Year'>('All');
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<Course | null>(null);
  const [form, setForm] = useState<Omit<Course, 'id'>>({
    name: '',
    shortName: '',
    duration: '1-Year',
    fee: 3000,
    icon: 'Monitor',
    gradient: 'from-blue-500 via-indigo-500 to-purple-600',
    description: '',
    image: '',
  });

  const filtered = data.courses.filter((c) => filterDuration === 'All' || c.duration === filterDuration);

  const openAdd = () => {
    setEditing(null);
    setForm({
      name: '',
      shortName: '',
      duration: '1-Year',
      fee: 3000,
      icon: 'Monitor',
      gradient: 'from-blue-500 via-indigo-500 to-purple-600',
      description: '',
      image: '',
    });
    setModalOpen(true);
  };

  const openEdit = (c: Course) => {
    setEditing(c);
    setForm({
      name: c.name,
      shortName: c.shortName,
      duration: c.duration,
      fee: c.fee,
      icon: c.icon,
      gradient: c.gradient,
      description: c.description,
      image: c.image || '',
    });
    setModalOpen(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim()) return;
    if (editing) {
      onUpdateCourse({ ...form, id: editing.id });
      onNotify(`Updated ${form.name}`);
    } else {
      onAddCourse({ ...form, id: `c-${Date.now()}`, shortName: form.shortName || form.name.slice(0, 14) });
      onNotify(`Added ${form.name}`);
    }
    setModalOpen(false);
  };

  const handleQuickImage = async (course: Course, file: File) => {
    const url = await readFileAsDataUrl(file, 900);
    onUpdateCourse({ ...course, image: url });
    onNotify(`Updated photo for ${course.name}`);
  };

  return (
    <div className="space-y-6">
      <SectionHeader
        title="Our Courses"
        subtitle="1-Year and 2-Year professional computer programs with practical labs"
        action={
          <>
            <div className="flex items-center gap-1 p-1 rounded-xl bg-slate-900/90 border border-indigo-400/25">
              {(['All', '1-Year', '2-Year'] as const).map((d) => (
                <button
                  key={d}
                  type="button"
                  onClick={() => setFilterDuration(d)}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                    filterDuration === d
                      ? 'bg-gradient-to-r from-cyan-500 to-purple-600 text-white'
                      : 'text-slate-300 hover:text-white'
                  }`}
                >
                  {d}
                </button>
              ))}
            </div>
            {isAdmin && (
              <button
                type="button"
                onClick={openAdd}
                className="inline-flex items-center gap-1.5 shiny-btn-orange text-white font-bold rounded-xl px-4 py-2 text-sm cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                Add Course
              </button>
            )}
          </>
        }
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {filtered.map((c) => (
          <article key={c.id} className="glass-panel-glow rounded-3xl overflow-hidden flex flex-col">
            <div className={`relative h-44 bg-gradient-to-br ${c.gradient} flex items-center justify-center overflow-hidden`}>
              {c.image ? (
                <ImageWithFallback src={c.image} alt={c.name} className="w-full h-full object-cover" />
              ) : (
                <CourseIcon name={c.icon} className="w-16 h-16 text-white drop-shadow-[0_6px_18px_rgba(0,0,0,0.4)]" />
              )}
              <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#080d22]/90 to-transparent" />
              <span className="absolute bottom-3 left-4 text-xs font-bold text-amber-200">
                {c.duration} Track · Rs {c.fee.toLocaleString()}/month
              </span>
            </div>
            <div className="p-5 flex-1 flex flex-col">
              <h3 className="font-display font-bold text-xl text-white">{c.name}</h3>
              <p className="text-sm text-slate-300 mt-2 flex-1 leading-relaxed">{c.description}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => onNavigate('admission')}
                  className="flex-1 shiny-btn-orange text-white font-bold text-sm rounded-xl px-4 py-2.5 cursor-pointer"
                >
                  Apply Now
                </button>
                <label className="cursor-pointer inline-flex items-center gap-1.5 rounded-xl px-3 py-2.5 text-xs font-semibold bg-slate-800 hover:bg-indigo-700 text-cyan-200 border border-indigo-400/30">
                  <Upload className="w-3.5 h-3.5" />
                  Photo
                  <input
                    type="file"
                    accept="image/*"
                    className="sr-only"
                    onChange={(e) => {
                      const f = e.target.files?.[0];
                      if (f) void handleQuickImage(c, f);
                      e.target.value = '';
                    }}
                  />
                </label>
                {isAdmin && (
                  <>
                    <button
                      type="button"
                      onClick={() => openEdit(c)}
                      aria-label={`Edit ${c.name}`}
                      className="w-10 rounded-xl bg-slate-800 hover:bg-sky-600 text-white flex items-center justify-center cursor-pointer"
                    >
                      <Edit3 className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onDeleteCourse(c.id)}
                      aria-label={`Delete ${c.name}`}
                      className="w-10 rounded-xl bg-slate-800 hover:bg-rose-600 text-white flex items-center justify-center cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>

      <Modal open={modalOpen} title={editing ? 'Edit Course' : 'Add New Course'} onClose={() => setModalOpen(false)}>
        <form onSubmit={handleSave} className="space-y-3">
          <label className="block">
            <span className="text-xs font-semibold text-slate-300">Course Name</span>
            <input className="bca-input mt-1" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
          </label>
          <div className="grid grid-cols-2 gap-3">
            <label className="block">
              <span className="text-xs font-semibold text-slate-300">Short Name</span>
              <input className="bca-input mt-1" value={form.shortName} onChange={(e) => setForm({ ...form, shortName: e.target.value })} />
            </label>
            <label className="block">
              <span className="text-xs font-semibold text-slate-300">Duration</span>
              <select
                className="bca-input mt-1"
                value={form.duration}
                onChange={(e) => setForm({ ...form, duration: e.target.value as Course['duration'] })}
              >
                <option value="1-Year">1-Year</option>
                <option value="2-Year">2-Year</option>
              </select>
            </label>
          </div>
          <label className="block">
            <span className="text-xs font-semibold text-slate-300">Monthly Fee (Rs)</span>
            <input
              type="number"
              className="bca-input mt-1"
              required
              min={0}
              value={form.fee}
              onChange={(e) => setForm({ ...form, fee: Number(e.target.value) })}
            />
          </label>
          <label className="block">
            <span className="text-xs font-semibold text-slate-300">Description</span>
            <textarea className="bca-input mt-1 min-h-[80px]" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
          </label>
          <div className="flex justify-end gap-2 pt-2">
            <button type="button" onClick={() => setModalOpen(false)} className="px-4 py-2 rounded-xl bg-slate-800 text-slate-200 cursor-pointer">
              Cancel
            </button>
            <button type="submit" className="px-5 py-2 rounded-xl shiny-btn-orange text-white font-bold cursor-pointer">
              Save Course
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}

export function AdmissionView({
  data,
  t,
  onSubmitAdmission,
}: {
  data: AppData;
  t: TranslationStrings;
  onSubmitAdmission: (student: Student) => string;
}) {
  const [name, setName] = useState('');
  const [fatherName, setFatherName] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [courseId, setCourseId] = useState(data.courses[0]?.id || '');
  const [classTime, setClassTime] = useState(CLASS_TIMES[1]);
  const [photo, setPhoto] = useState('');
  const [error, setError] = useState('');
  const [submittedWaUrl, setSubmittedWaUrl] = useState('');

  const handlePhoto = async (file: File) => {
    const url = await readFileAsDataUrl(file, 600);
    setPhoto(url);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !fatherName.trim() || !whatsapp.trim()) {
      setError('Please enter student name, father name, and WhatsApp number.');
      return;
    }
    setError('');
    const course = data.courses.find((c) => c.id === courseId) || data.courses[0];
    const rollNo = `BCA-${new Date().getFullYear()}-${String(data.students.length + 1).padStart(3, '0')}`;
    const student: Student = {
      id: `s-${Date.now()}`,
      rollNo,
      name: name.trim(),
      fatherName: fatherName.trim(),
      fatherWhatsapp: normalizeWhatsappNumber(whatsapp),
      studentPhone: whatsapp.trim(),
      courseId: course.id,
      courseName: course.name,
      classTime,
      admissionDate: getTodayIso(),
      photo,
      status: 'New Admission',
      totalFee: course.fee * (course.duration === '2-Year' ? 24 : 12),
    };
    const msg = buildAdmissionMessage({
      centerName: data.settings.centerName,
      studentName: student.name,
      fatherName: student.fatherName,
      whatsapp: whatsapp.trim(),
      courseName: course.name,
      classTime,
    });
    const waUrl = buildWhatsappUrl(data.settings.whatsappNumber, msg);
    onSubmitAdmission(student);
    setSubmittedWaUrl(waUrl);
    setName('');
    setFatherName('');
    setWhatsapp('');
    setPhoto('');
  };

  return (
    <div className="space-y-6">
      <SectionHeader
        title={t.nav.admission}
        subtitle="Submit your admission form online — saved instantly to the Admin Dashboard and ready for WhatsApp"
      />
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <form onSubmit={handleSubmit} className="lg:col-span-8 glass-panel-glow rounded-3xl p-6 space-y-4">
          {error && (
            <div className="rounded-xl bg-rose-500/20 border border-rose-400/50 text-rose-200 px-4 py-3 text-sm font-medium">
              {error}
            </div>
          )}

          {submittedWaUrl && (
            <div className="rounded-2xl bg-emerald-500/20 border border-emerald-400/50 p-4 flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="font-bold text-emerald-200">Admission Saved to Admin Dashboard!</p>
                <p className="text-xs text-slate-200 mt-0.5">Tap below to send your complete admission message on WhatsApp to {data.settings.whatsappNumber}.</p>
              </div>
              <a
                href={submittedWaUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 shiny-btn-green text-white font-bold rounded-xl px-5 py-2.5 text-sm"
              >
                <MessageCircle className="w-4 h-4" />
                Open WhatsApp Message
              </a>
            </div>
          )}

          <div className="flex flex-wrap items-center gap-4 pb-2">
            <div className="w-20 h-20 rounded-2xl overflow-hidden border-2 border-cyan-400/50 bg-slate-900 flex items-center justify-center shrink-0">
              {photo ? (
                <img src={photo} alt="Student preview" className="w-full h-full object-cover" />
              ) : (
                <Users className="w-8 h-8 text-cyan-300" />
              )}
            </div>
            <div>
              <label className="cursor-pointer inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold shiny-btn-cyan text-white">
                <Upload className="w-4 h-4" />
                <span>Upload Student Photo</span>
                <input
                  type="file"
                  accept="image/*"
                  className="sr-only"
                  onChange={(e) => {
                    const f = e.target.files?.[0];
                    if (f) void handlePhoto(f);
                    e.target.value = '';
                  }}
                />
              </label>
              <p className="text-xs text-slate-400 mt-1">JPG or PNG passport-size photo</p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <label className="block">
              <span className="text-sm font-semibold text-slate-200">Student Full Name *</span>
              <input
                className="bca-input mt-1.5"
                placeholder="e.g. Tariq Shah"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </label>
            <label className="block">
              <span className="text-sm font-semibold text-slate-200">Father&apos;s Name *</span>
              <input
                className="bca-input mt-1.5"
                placeholder="e.g. Haji Mirza Khan"
                value={fatherName}
                onChange={(e) => setFatherName(e.target.value)}
                required
              />
            </label>
            <label className="block">
              <span className="text-sm font-semibold text-slate-200">WhatsApp Number *</span>
              <input
                className="bca-input mt-1.5 tabular-nums"
                placeholder="e.g. 0325-8215250"
                value={whatsapp}
                onChange={(e) => setWhatsapp(e.target.value)}
                required
              />
            </label>
            <label className="block">
              <span className="text-sm font-semibold text-slate-200">Select Course</span>
              <select className="bca-input mt-1.5" value={courseId} onChange={(e) => setCourseId(e.target.value)}>
                {data.courses.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name} ({c.duration} — Rs {c.fee}/mo)
                  </option>
                ))}
              </select>
            </label>
            <label className="block sm:col-span-2">
              <span className="text-sm font-semibold text-slate-200">Preferred Class Time</span>
              <select className="bca-input mt-1.5" value={classTime} onChange={(e) => setClassTime(e.target.value)}>
                {CLASS_TIMES.map((time) => (
                  <option key={time} value={time}>
                    {time}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <button
            type="submit"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 shiny-btn-orange text-white font-bold text-base rounded-2xl px-8 py-3.5 cursor-pointer"
          >
            <CheckCircle2 className="w-5 h-5" />
            <span>Submit Admission & Prepare WhatsApp</span>
          </button>
        </form>

        <div className="lg:col-span-4 space-y-5">
          <QrCodeCard
            address={data.settings.address}
            title={t.hero.qrTitle}
            subtitle={t.hero.qrSubtitle}
            directionsLabel={t.hero.getDirections}
          />
          <div className="glass-panel rounded-2xl p-5 text-sm text-slate-300 space-y-2">
            <h3 className="font-display font-bold text-white text-base">Direct Support</h3>
            <p>WhatsApp: <strong className="text-emerald-300 tabular-nums">{data.settings.whatsappNumber}</strong></p>
            <p>Campus: {data.settings.address}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export function OnlineClassView({
  data,
  isAdmin,
  lang,
  onSaveOnlineSettings,
  onNotify,
}: {
  data: AppData;
  isAdmin: boolean;
  lang: Language;
  onSaveOnlineSettings: (patch: {
    onlineClassLink: string;
    onlineClassTime: string;
    onlineClassPlatform: 'Google Meet' | 'Zoom' | 'WhatsApp Call';
    onlineClassTopic: string;
  }) => void;
  onNotify: (msg: string) => void;
}) {
  void lang;
  const [link, setLink] = useState(data.settings.onlineClassLink);
  const [time, setTime] = useState(data.settings.onlineClassTime);
  const [platform, setPlatform] = useState(data.settings.onlineClassPlatform);
  const [topic, setTopic] = useState(data.settings.onlineClassTopic);

  const notifyMessage = buildOnlineClassMessage(data.settings.onlineClassLink, data.settings.onlineClassTopic);
  const notifyWaUrl = buildWhatsappUrl(data.settings.whatsappNumber, notifyMessage);

  const save = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveOnlineSettings({
      onlineClassLink: link.trim() || data.settings.onlineClassLink,
      onlineClassTime: time.trim() || data.settings.onlineClassTime,
      onlineClassPlatform: platform,
      onlineClassTopic: topic.trim(),
    });
    onNotify('Online class settings updated!');
  };

  return (
    <div className="space-y-6">
      <SectionHeader
        title="Online Live Classes"
        subtitle="Join live sessions on Google Meet, Zoom, or WhatsApp Call and notify all students instantly"
      />
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 glass-panel-glow rounded-3xl p-6 sm:p-8 flex flex-col justify-between gap-6">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-cyan-300">{data.settings.onlineClassPlatform}</span>
            <h3 className="font-display font-extrabold text-3xl text-white mt-2">
              {data.settings.onlineClassTopic || 'Live Interactive Computer Class'}
            </h3>
            <p className="text-slate-300 mt-2 flex items-center gap-2">
              <Clock className="w-4 h-4 text-amber-300" />
              <span className="tabular-nums">{data.settings.onlineClassTime}</span>
            </p>
            <p className="text-xs text-sky-200 mt-3 break-all bg-slate-950/60 rounded-xl px-3.5 py-2.5 border border-cyan-400/25">
              {data.settings.onlineClassLink}
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <a
              href={data.settings.onlineClassLink}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 shiny-btn-cyan text-white font-bold text-base rounded-2xl px-6 py-3.5"
            >
              <PhoneCall className="w-5 h-5" />
              <span>Join Online Class Call</span>
              <ExternalLink className="w-4 h-4" />
            </a>
            <a
              href={notifyWaUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 shiny-btn-green text-white font-bold text-base rounded-2xl px-6 py-3.5"
            >
              <MessageCircle className="w-5 h-5" />
              <span>Notify Students on WhatsApp</span>
            </a>
          </div>

          <div className="rounded-2xl bg-slate-950/70 border border-indigo-400/25 p-4">
            <p className="text-xs font-semibold text-amber-200 mb-1">Prepared Broadcast Message:</p>
            <p className="text-sm text-slate-200 whitespace-pre-line">{notifyMessage}</p>
          </div>
        </div>

        <form onSubmit={save} className="lg:col-span-5 glass-panel rounded-3xl p-6 space-y-4">
          <div className="flex items-center gap-2 text-white font-display font-bold text-lg">
            <ShieldCheck className="w-5 h-5 text-purple-300" />
            <span>{isAdmin ? 'Admin Class Controls' : 'Class Link & Schedule'}</span>
          </div>
          <label className="block">
            <span className="text-xs font-semibold text-slate-300">Platform</span>
            <select
              className="bca-input mt-1"
              value={platform}
              onChange={(e) => setPlatform(e.target.value as 'Google Meet' | 'Zoom' | 'WhatsApp Call')}
            >
              <option value="Google Meet">Google Meet</option>
              <option value="Zoom">Zoom</option>
              <option value="WhatsApp Call">WhatsApp Call</option>
            </select>
          </label>
          <label className="block">
            <span className="text-xs font-semibold text-slate-300">Meeting / Call Link</span>
            <input className="bca-input mt-1" value={link} onChange={(e) => setLink(e.target.value)} required />
          </label>
          <label className="block">
            <span className="text-xs font-semibold text-slate-300">Class Timing</span>
            <input className="bca-input mt-1" value={time} onChange={(e) => setTime(e.target.value)} required />
          </label>
          <label className="block">
            <span className="text-xs font-semibold text-slate-300">Session Topic</span>
            <input className="bca-input mt-1" value={topic} onChange={(e) => setTopic(e.target.value)} />
          </label>
          <button type="submit" className="w-full shiny-btn-purple text-white font-bold rounded-xl py-3 text-sm cursor-pointer">
            Save Online Class Settings
          </button>
        </form>
      </div>
    </div>
  );
}
