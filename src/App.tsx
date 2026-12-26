import React, { useEffect, useState } from 'react';
import {
  Home,
  Info,
  BookOpen,
  UserPlus,
  PhoneCall,
  Wallet,
  CheckCircle2,
  Users,
  Search,
  GraduationCap,
  FolderGit2,
  Award,
  Images,
  CalendarDays,
  Trophy,
  BookMarked,
  Sparkles,
  Newspaper,
  Lock,
  ShieldCheck,
  Phone,
  Bell,
  Settings,
  Menu,
  X,
  MessageCircle,
  MapPin,
  Globe,
} from 'lucide-react';
import type {
  AdminUser,
  AppData,
  AttendanceStatus,
  Language,
  ViewId,
} from './types';
import { isRtlLanguage, TRANSLATIONS } from './data/translations';
import { loadAppData, readFileAsDataUrl, resetAppData, saveAppData } from './utils/storage';
import { buildWhatsappUrl } from './utils/logic';
import { ImageWithFallback, SectionHeader } from './components/SharedUI';
import { AiChatPanel, FloatingAiAssistant } from './components/AiAssistant';
import { CertificateView } from './components/CertificateView';
import {
  AboutView,
  AdmissionView,
  CoursesView,
  HomeView,
  OnlineClassView,
} from './components/ViewsA';
import {
  AttendanceView,
  FeesView,
  StudentSearchView,
  StudentsView,
  TeachersView,
} from './components/ViewsB';
import {
  AdminDashboardView,
  AdminLoginView,
  ContactView,
  EventsView,
  GalleryView,
  LibraryView,
  NewsView,
  NotificationsView,
  ProjectsView,
  ResultsView,
  SettingsView,
  TimetableView,
} from './components/ViewsC';

export default function App() {
  const [data, setData] = useState<AppData>(() => loadAppData());
  const [lang, setLang] = useState<Language>('en');
  const [activeView, setActiveView] = useState<ViewId>('home');
  const [adminUser, setAdminUser] = useState<AdminUser | null>(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [globalSearch, setGlobalSearch] = useState('');
  const [toast, setToast] = useState('');

  const t = TRANSLATIONS[lang];
  const isAdmin = Boolean(adminUser);
  const unreadCount = data.notifications.filter((n) => !n.read).length;

  useEffect(() => {
    saveAppData(data);
  }, [data]);

  useEffect(() => {
    document.documentElement.dir = isRtlLanguage(lang) ? 'rtl' : 'ltr';
    document.documentElement.lang = lang;
  }, [lang]);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast((prev) => (prev === msg ? '' : prev)), 3200);
  };

  const navigate = (view: ViewId) => {
    if (view === 'adminDashboard' && !adminUser) {
      setActiveView('adminLogin');
    } else {
      setActiveView(view);
    }
    setSidebarOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleUpdateSettingsImage = async (
    field: 'logo' | 'heroImage' | 'centerPhoto' | 'center3DPhoto',
    file: File,
  ) => {
    try {
      const url = await readFileAsDataUrl(file, 1100);
      setData((prev) => ({
        ...prev,
        settings: { ...prev.settings, [field]: url },
      }));
      showToast('Image updated and saved!');
    } catch {
      showToast('Could not read image file');
    }
  };

  const handleSetAttendance = (studentId: string, date: string, status: AttendanceStatus) => {
    setData((prev) => {
      const idx = prev.attendance.findIndex((a) => a.studentId === studentId && a.date === date);
      const next = [...prev.attendance];
      if (idx >= 0) {
        next[idx] = { ...next[idx], status };
      } else {
        next.push({ id: `a-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`, studentId, date, status });
      }
      const st = prev.students.find((s) => s.id === studentId);
      const notifications =
        status === 'Absent' && st
          ? [
              {
                id: `nt-${Date.now()}`,
                title: `${st.name} marked Absent (${date}) — WhatsApp alert ready`,
                time: 'Just now',
                type: 'attendance' as const,
                read: false,
              },
              ...prev.notifications,
            ]
          : prev.notifications;
      return { ...prev, attendance: next, notifications };
    });
    if (status === 'Absent') {
      showToast('Marked Absent — WhatsApp parent alert prepared!');
    }
  };

  const sidebarItems: { id: ViewId; label: string; icon: React.ReactNode; color: string; highlight?: boolean }[] = [
    { id: 'home', label: t.nav.home, icon: <Home className="w-4 h-4" />, color: 'text-sky-300' },
    { id: 'about', label: t.nav.about, icon: <Info className="w-4 h-4" />, color: 'text-indigo-300' },
    { id: 'courses', label: t.nav.courses, icon: <BookOpen className="w-4 h-4" />, color: 'text-pink-300' },
    { id: 'admission', label: t.nav.admission, icon: <UserPlus className="w-4 h-4" />, color: 'text-orange-300', highlight: true },
    { id: 'onlineClass', label: t.nav.onlineClass, icon: <PhoneCall className="w-4 h-4" />, color: 'text-cyan-300' },
    { id: 'fees', label: t.nav.fees, icon: <Wallet className="w-4 h-4" />, color: 'text-emerald-300' },
    { id: 'attendance', label: t.nav.attendance, icon: <CheckCircle2 className="w-4 h-4" />, color: 'text-teal-300' },
    { id: 'students', label: t.nav.students, icon: <Users className="w-4 h-4" />, color: 'text-blue-300' },
    { id: 'studentSearch', label: t.nav.studentSearch, icon: <Search className="w-4 h-4" />, color: 'text-sky-200' },
    { id: 'teachers', label: t.nav.teachers, icon: <GraduationCap className="w-4 h-4" />, color: 'text-purple-300' },
    { id: 'projects', label: t.nav.projects, icon: <FolderGit2 className="w-4 h-4" />, color: 'text-amber-300' },
    { id: 'certificates', label: t.nav.certificates, icon: <Award className="w-4 h-4" />, color: 'text-yellow-300' },
    { id: 'gallery', label: t.nav.gallery, icon: <Images className="w-4 h-4" />, color: 'text-rose-300' },
    { id: 'timetable', label: t.nav.timetable, icon: <CalendarDays className="w-4 h-4" />, color: 'text-violet-300' },
    { id: 'results', label: t.nav.results, icon: <Trophy className="w-4 h-4" />, color: 'text-amber-200' },
    { id: 'library', label: t.nav.library, icon: <BookMarked className="w-4 h-4" />, color: 'text-emerald-200' },
    { id: 'events', label: t.nav.events, icon: <CalendarDays className="w-4 h-4" />, color: 'text-pink-200' },
    { id: 'news', label: t.nav.news, icon: <Newspaper className="w-4 h-4" />, color: 'text-cyan-200' },
    { id: 'aiAssistant', label: t.nav.aiAssistant, icon: <Sparkles className="w-4 h-4" />, color: 'text-yellow-200' },
    {
      id: isAdmin ? 'adminDashboard' : 'adminLogin',
      label: isAdmin ? t.nav.adminDashboard : t.nav.adminLogin,
      icon: isAdmin ? <ShieldCheck className="w-4 h-4" /> : <Lock className="w-4 h-4" />,
      color: 'text-fuchsia-300',
    },
    { id: 'contact', label: t.nav.contact, icon: <Phone className="w-4 h-4" />, color: 'text-green-300' },
    { id: 'notifications', label: t.nav.notifications, icon: <Bell className="w-4 h-4" />, color: 'text-amber-300' },
    { id: 'settings', label: t.nav.settings, icon: <Settings className="w-4 h-4" />, color: 'text-slate-300' },
  ];

  const handleGlobalSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!globalSearch.trim()) return;
    navigate('studentSearch');
  };

  const renderMainContent = () => {
    switch (activeView) {
      case 'home':
        return (
          <HomeView
            data={data}
            t={t}
            isAdmin={isAdmin}
            onNavigate={navigate}
            onUpdateSettingsImage={(f, file) => void handleUpdateSettingsImage(f, file)}
            onNotify={showToast}
          />
        );
      case 'about':
        return <AboutView data={data} onNavigate={navigate} />;
      case 'courses':
        return (
          <CoursesView
            data={data}
            isAdmin={isAdmin}
            onAddCourse={(course) => setData((p) => ({ ...p, courses: [...p.courses, course] }))}
            onUpdateCourse={(course) =>
              setData((p) => ({ ...p, courses: p.courses.map((c) => (c.id === course.id ? course : c)) }))
            }
            onDeleteCourse={(id) => {
              setData((p) => ({ ...p, courses: p.courses.filter((c) => c.id !== id) }));
              showToast('Course removed');
            }}
            onNavigate={navigate}
            onNotify={showToast}
          />
        );
      case 'admission':
        return (
          <AdmissionView
            data={data}
            t={t}
            onSubmitAdmission={(student) => {
              setData((prev) => ({
                ...prev,
                students: [student, ...prev.students],
                notifications: [
                  {
                    id: `nt-${Date.now()}`,
                    title: `New online admission: ${student.name} (${student.courseName})`,
                    time: 'Just now',
                    type: 'admission',
                    read: false,
                  },
                  ...prev.notifications,
                ],
              }));
              showToast(`Admission saved for ${student.name}!`);
              return student.id;
            }}
          />
        );
      case 'onlineClass':
        return (
          <OnlineClassView
            data={data}
            isAdmin={isAdmin}
            lang={lang}
            onSaveOnlineSettings={(patch) =>
              setData((prev) => ({ ...prev, settings: { ...prev.settings, ...patch } }))
            }
            onNotify={showToast}
          />
        );
      case 'fees':
        return (
          <FeesView
            data={data}
            onAddPayment={(payment) =>
              setData((prev) => ({ ...prev, feePayments: [payment, ...prev.feePayments] }))
            }
            onTogglePaymentStatus={(id) =>
              setData((prev) => ({
                ...prev,
                feePayments: prev.feePayments.map((f) =>
                  f.id === id
                    ? {
                        ...f,
                        status: f.status === 'Paid' ? 'Unpaid' : 'Paid',
                        date: f.status === 'Paid' ? '' : new Date().toISOString().slice(0, 10),
                      }
                    : f,
                ),
              }))
            }
            onDeletePayment={(id) =>
              setData((prev) => ({ ...prev, feePayments: prev.feePayments.filter((f) => f.id !== id) }))
            }
            onNotify={showToast}
          />
        );
      case 'attendance':
        return <AttendanceView data={data} onSetAttendance={handleSetAttendance} />;
      case 'students':
        return (
          <StudentsView
            data={data}
            onAddStudent={(s) => setData((p) => ({ ...p, students: [s, ...p.students] }))}
            onUpdateStudent={(s) =>
              setData((p) => ({ ...p, students: p.students.map((st) => (st.id === s.id ? s : st)) }))
            }
            onDeleteStudent={(id) => {
              setData((p) => ({ ...p, students: p.students.filter((st) => st.id !== id) }));
              showToast('Student deleted');
            }}
            onNotify={showToast}
          />
        );
      case 'studentSearch':
        return <StudentSearchView data={data} />;
      case 'teachers':
        return (
          <TeachersView
            data={data}
            isAdmin={isAdmin}
            onAddTeacher={(tr) => setData((p) => ({ ...p, teachers: [...p.teachers, tr] }))}
            onDeleteTeacher={(id) => setData((p) => ({ ...p, teachers: p.teachers.filter((x) => x.id !== id) }))}
            onUpdateTeacherPhoto={(id, photo) =>
              setData((p) => ({ ...p, teachers: p.teachers.map((x) => (x.id === id ? { ...x, photo } : x)) }))
            }
            onNotify={showToast}
          />
        );
      case 'projects':
        return (
          <ProjectsView
            data={data}
            onAddProject={(pr) => setData((p) => ({ ...p, projects: [pr, ...p.projects] }))}
            onDeleteProject={(id) => setData((p) => ({ ...p, projects: p.projects.filter((x) => x.id !== id) }))}
            onNotify={showToast}
          />
        );
      case 'certificates':
        return (
          <CertificateView
            settings={data.settings}
            students={data.students}
            courses={data.courses}
            printLabel={t.sections.print}
            downloadLabel={t.sections.download}
          />
        );
      case 'gallery':
        return (
          <GalleryView
            data={data}
            onAddGallery={(g) => setData((p) => ({ ...p, gallery: [g, ...p.gallery] }))}
            onDeleteGallery={(id) => setData((p) => ({ ...p, gallery: p.gallery.filter((x) => x.id !== id) }))}
            onNotify={showToast}
          />
        );
      case 'timetable':
        return (
          <TimetableView
            data={data}
            onAddSlot={(s) => setData((p) => ({ ...p, timetable: [...p.timetable, s] }))}
            onDeleteSlot={(id) => setData((p) => ({ ...p, timetable: p.timetable.filter((x) => x.id !== id) }))}
          />
        );
      case 'results':
        return (
          <ResultsView
            data={data}
            onAddResult={(r) => setData((p) => ({ ...p, results: [r, ...p.results] }))}
            onDeleteResult={(id) => setData((p) => ({ ...p, results: p.results.filter((x) => x.id !== id) }))}
          />
        );
      case 'library':
        return (
          <LibraryView
            data={data}
            onAddBook={(b) => setData((p) => ({ ...p, library: [b, ...p.library] }))}
            onDeleteBook={(id) => setData((p) => ({ ...p, library: p.library.filter((x) => x.id !== id) }))}
          />
        );
      case 'events':
        return (
          <EventsView
            data={data}
            onAddEvent={(ev) => setData((p) => ({ ...p, events: [ev, ...p.events] }))}
            onDeleteEvent={(id) => setData((p) => ({ ...p, events: p.events.filter((x) => x.id !== id) }))}
          />
        );
      case 'news':
        return (
          <NewsView
            data={data}
            onAddNews={(n) => setData((p) => ({ ...p, news: [n, ...p.news] }))}
            onDeleteNews={(id) => setData((p) => ({ ...p, news: p.news.filter((x) => x.id !== id) }))}
          />
        );
      case 'aiAssistant':
        return (
          <div className="space-y-6">
            <SectionHeader
              title={t.sections.askAiTitle}
              subtitle="Keyword-based multilingual assistant (Pashto, Urdu, English) — works offline, no API key required"
            />
            <div className="max-w-2xl">
              <AiChatPanel
                lang={lang}
                settings={data.settings}
                courseNames={data.courses.map((c) => c.name)}
                title={t.sections.askAiTitle}
                subtitle={t.sections.askAiSubtitle}
                fullHeight
              />
            </div>
          </div>
        );
      case 'adminLogin':
        return (
          <AdminLoginView
            admins={data.admins}
            onLogin={(admin) => {
              setAdminUser(admin);
              setActiveView('adminDashboard');
              showToast(`Welcome back, ${admin.name}!`);
            }}
          />
        );
      case 'adminDashboard':
        return adminUser ? (
          <AdminDashboardView
            data={data}
            admin={adminUser}
            onNavigate={navigate}
            onLogout={() => {
              setAdminUser(null);
              setActiveView('home');
              showToast('Logged out of Admin Panel');
            }}
            onUpdateImage={(f, file) => void handleUpdateSettingsImage(f, file)}
          />
        ) : (
          <AdminLoginView
            admins={data.admins}
            onLogin={(admin) => {
              setAdminUser(admin);
              setActiveView('adminDashboard');
            }}
          />
        );
      case 'contact':
        return <ContactView data={data} />;
      case 'notifications':
        return (
          <NotificationsView
            data={data}
            onMarkAllRead={() =>
              setData((p) => ({ ...p, notifications: p.notifications.map((n) => ({ ...n, read: true })) }))
            }
            onAddNotification={(title) =>
              setData((p) => ({
                ...p,
                notifications: [{ id: `nt-${Date.now()}`, title, time: 'Just now', type: 'info', read: false }, ...p.notifications],
              }))
            }
          />
        );
      case 'settings':
        return (
          <SettingsView
            data={data}
            onSaveSettings={(settings) => setData((p) => ({ ...p, settings }))}
            onUpdateImage={(f, file) => void handleUpdateSettingsImage(f, file)}
            onResetAll={() => {
              const fresh = resetAppData();
              setData(fresh);
              showToast('Demo data restored!');
            }}
            onNotify={showToast}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="bca-bg min-h-screen flex flex-col text-slate-100">
      {/* Top Header matching reference image */}
      <header className="sticky top-0 z-30 no-print bg-[#070b1f]/88 backdrop-blur-xl border-b border-indigo-400/25">
        <div className="max-w-[1600px] mx-auto px-3 sm:px-6 py-2.5 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <button
              type="button"
              onClick={() => setSidebarOpen((o) => !o)}
              aria-label="Toggle navigation menu"
              className="lg:hidden w-10 h-10 rounded-xl bg-slate-900/90 border border-indigo-400/30 flex items-center justify-center text-white shrink-0 cursor-pointer"
            >
              {sidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
            <button
              type="button"
              onClick={() => navigate('home')}
              className="flex items-center gap-2.5 min-w-0 text-start cursor-pointer"
            >
              <ImageWithFallback
                src={data.settings.logo}
                alt={data.settings.centerName}
                fallbackLabel="B"
                className="w-11 h-11 sm:w-12 sm:h-12 rounded-full object-cover border-2 border-cyan-300/70 shadow-[0_0_20px_rgba(168,85,247,0.5)] shrink-0"
              />
              <div className="min-w-0 hidden sm:block">
                <div className="font-display font-extrabold text-lg sm:text-xl leading-none neon-gradient-text whitespace-nowrap truncate">
                  {data.settings.centerName}
                </div>
                <div className="text-[11px] text-cyan-200/90 mt-1 flex items-center gap-1 whitespace-nowrap">
                  <MapPin className="w-3 h-3 text-pink-300 shrink-0" />
                  <span>{t.brandSub}</span>
                </div>
              </div>
            </button>
          </div>

          <form onSubmit={handleGlobalSearchSubmit} className="hidden md:flex items-center flex-1 max-w-xs mx-2">
            <div className="relative w-full">
              <Search className="w-4 h-4 text-slate-400 absolute top-1/2 -translate-y-1/2 start-3" />
              <input
                type="search"
                value={globalSearch}
                onChange={(e) => setGlobalSearch(e.target.value)}
                placeholder={t.sections.searchPlaceholder}
                aria-label="Global search"
                className="bca-input !py-2 !ps-9 !pe-3 !text-xs"
              />
            </div>
          </form>

          <div className="flex items-center gap-2 shrink-0">
            {/* Language Switcher EN / اردو / پښتو */}
            <div className="flex items-center p-0.5 rounded-xl bg-slate-900/90 border border-indigo-400/30" role="group" aria-label="Language switcher">
              {([
                { code: 'en', label: 'EN' },
                { code: 'ur', label: 'اردو' },
                { code: 'ps', label: 'پښتو' },
              ] as const).map((item) => (
                <button
                  key={item.code}
                  type="button"
                  onClick={() => setLang(item.code)}
                  className={`px-2 sm:px-2.5 py-1.5 rounded-lg text-xs font-bold transition-colors whitespace-nowrap cursor-pointer ${
                    lang === item.code
                      ? 'bg-gradient-to-r from-cyan-500 to-purple-600 text-white'
                      : 'text-slate-300 hover:text-white'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => navigate('notifications')}
              aria-label="Open notifications"
              className="relative w-10 h-10 rounded-xl bg-slate-900/90 hover:bg-indigo-900 border border-indigo-400/30 flex items-center justify-center text-white cursor-pointer"
            >
              <Bell className="w-4 h-4" />
              {unreadCount > 0 && (
                <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 rounded-full bg-rose-500 text-[10px] font-bold text-white flex items-center justify-center tabular-nums">
                  {unreadCount}
                </span>
              )}
            </button>

            <a
              href={buildWhatsappUrl(data.settings.whatsappNumber, `Assalamu Alaikum! ${data.settings.centerName}`)}
              target="_blank"
              rel="noreferrer"
              className="hidden xl:inline-flex items-center gap-2 shiny-btn-green rounded-xl px-3.5 py-2 text-xs font-bold text-white whitespace-nowrap"
            >
              <MessageCircle className="w-4 h-4" />
              <span className="tabular-nums">{data.settings.whatsappNumber}</span>
            </a>

            <button
              type="button"
              onClick={() => navigate(isAdmin ? 'adminDashboard' : 'adminLogin')}
              className="inline-flex items-center gap-1.5 shiny-btn-purple rounded-xl px-3 py-2 text-xs font-bold text-white whitespace-nowrap cursor-pointer"
            >
              {isAdmin ? <ShieldCheck className="w-4 h-4" /> : <Lock className="w-4 h-4" />}
              <span className="hidden sm:inline">{isAdmin ? t.sections.adminPanel : t.nav.adminLogin}</span>
            </button>
          </div>
        </div>

        {/* Desktop secondary quick navigation strip matching reference */}
        <div className="hidden lg:block border-t border-indigo-400/15 bg-[#090e26]/70">
          <div className="max-w-[1600px] mx-auto px-6 py-1.5 flex items-center justify-between gap-4">
            <nav className="flex items-center gap-5 text-xs font-semibold">
              {([
                ['home', t.nav.home],
                ['about', t.nav.about],
                ['courses', t.nav.courses],
                ['gallery', t.nav.gallery],
                ['projects', t.nav.projects],
                ['certificates', t.nav.certificates],
                ['contact', t.nav.contact],
              ] as [ViewId, string][]).map(([id, label]) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => navigate(id)}
                  className={`py-1 whitespace-nowrap cursor-pointer transition-colors ${
                    activeView === id ? 'text-cyan-300 border-b-2 border-cyan-400' : 'text-slate-300 hover:text-white'
                  }`}
                >
                  {label}
                </button>
              ))}
            </nav>
            <button
              type="button"
              onClick={() => navigate('admission')}
              className="shiny-btn-orange text-white text-xs font-bold rounded-xl px-4 py-1.5 whitespace-nowrap cursor-pointer"
            >
              {t.hero.onlineAdmission} →
            </button>
          </div>
        </div>
      </header>

      {/* Main Layout: Sidebar + Content */}
      <div className="flex-1 max-w-[1600px] w-full mx-auto px-3 sm:px-6 py-5 flex gap-5 relative">
        {/* Mobile Overlay */}
        {sidebarOpen && (
          <div
            className="fixed inset-0 z-30 bg-black/60 backdrop-blur-sm lg:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}

        {/* Sidebar Navigation with ALL 23 options */}
        <aside
          className={`no-print ${
            sidebarOpen ? 'translate-x-0' : '-translate-x-full rtl:translate-x-full lg:translate-x-0 lg:rtl:translate-x-0'
          } fixed lg:sticky top-[68px] lg:top-[112px] bottom-16 lg:bottom-auto start-0 z-40 lg:z-10 w-64 shrink-0 lg:max-h-[calc(100vh-132px)] glass-panel rounded-e-3xl lg:rounded-3xl p-3 overflow-y-auto transition-transform duration-200`}
        >
          <div className="px-2 pb-2 mb-2 border-b border-indigo-400/20 flex items-center justify-between">
            <span className="text-[11px] font-bold uppercase tracking-wider text-cyan-200">
              {isAdmin ? 'Admin Dashboard' : 'Academy Menu'}
            </span>
            <span className="text-[10px] text-slate-400 tabular-nums">{sidebarItems.length}</span>
          </div>
          <nav className="space-y-1" aria-label="Academy sidebar">
            {sidebarItems.map((item) => {
              const active = activeView === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => navigate(item.id)}
                  className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm font-medium transition-all cursor-pointer text-start ${
                    active
                      ? 'bg-gradient-to-r from-blue-600/90 via-indigo-600/90 to-purple-600/90 text-white shadow-[0_6px_18px_rgba(79,70,229,0.45)]'
                      : item.highlight
                        ? 'bg-gradient-to-r from-orange-500/25 to-pink-500/25 border border-orange-400/35 text-amber-100 hover:brightness-110'
                        : 'text-slate-300 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  <span className={active ? 'text-white' : item.color}>{item.icon}</span>
                  <span className="truncate">{item.label}</span>
                </button>
              );
            })}
          </nav>
        </aside>

        {/* Active View Content */}
        <main className="flex-1 min-w-0 pb-24 lg:pb-8">{renderMainContent()}</main>
      </div>

      {/* Footer Bar matching reference image */}
      <footer className="no-print mt-auto border-t border-indigo-400/20 bg-[#050817]/90 pb-20 lg:pb-4 pt-4">
        <div className="max-w-[1600px] mx-auto px-4 sm:px-6 flex flex-wrap items-center justify-between gap-4 text-xs sm:text-sm text-slate-300">
          <div className="flex items-center gap-3">
            <ImageWithFallback src={data.settings.logo} alt={data.settings.centerName} fallbackLabel="B" className="w-9 h-9 rounded-full object-cover border border-cyan-400/50" />
            <div>
              <p className="font-display font-bold text-white">{data.settings.centerName}</p>
              <p className="text-[11px] text-slate-400">{data.settings.cityShort}</p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-4 tabular-nums">
            <a href={`tel:${data.settings.whatsappNumber}`} className="inline-flex items-center gap-1.5 hover:text-cyan-300">
              <Phone className="w-4 h-4 text-cyan-300" /> {data.settings.whatsappNumber}
            </a>
            <a
              href={buildWhatsappUrl(data.settings.whatsappNumber, `Assalamu Alaikum!`)}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-emerald-300 hover:underline"
            >
              <MessageCircle className="w-4 h-4" /> WhatsApp Chat
            </a>
            <span className="inline-flex items-center gap-1.5 text-slate-400">
              <Globe className="w-4 h-4 text-purple-300" /> Pashto · Urdu · English
            </span>
          </div>
        </div>
      </footer>

      {/* Mobile Bottom Navigation (5 exact items requested) */}
      <nav
        aria-label="Mobile navigation"
        className="lg:hidden fixed bottom-0 inset-x-0 z-30 no-print bg-[#080d24]/95 backdrop-blur-xl border-t border-indigo-400/30 px-2 py-1.5 flex items-center justify-around"
      >
        {([
          { id: 'home', label: t.mobileNav.home, icon: <Home className="w-5 h-5" /> },
          { id: 'courses', label: t.mobileNav.courses, icon: <BookOpen className="w-5 h-5" /> },
          { id: 'admission', label: t.mobileNav.admission, icon: <UserPlus className="w-5 h-5" /> },
          { id: 'onlineClass', label: t.mobileNav.onlineClass, icon: <PhoneCall className="w-5 h-5" /> },
          { id: 'contact', label: t.mobileNav.contact, icon: <Phone className="w-5 h-5" /> },
        ] as { id: ViewId; label: string; icon: React.ReactNode }[]).map((item) => {
          const active = activeView === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => navigate(item.id)}
              className={`flex flex-col items-center justify-center gap-0.5 px-2 py-1 rounded-xl min-w-[60px] text-[10px] font-bold cursor-pointer ${
                active ? 'text-cyan-300 bg-indigo-500/20' : 'text-slate-300'
              }`}
            >
              {item.icon}
              <span className="truncate max-w-[64px]">{item.label}</span>
            </button>
          );
        })}
      </nav>

      {/* Floating AI Assistant Robot Chat */}
      <FloatingAiAssistant
        lang={lang}
        settings={data.settings}
        courseNames={data.courses.map((c) => c.name)}
        title={t.sections.askAiTitle}
        subtitle={t.sections.askAiSubtitle}
      />

      {/* Toast confirmation */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed top-20 left-1/2 -translate-x-1/2 z-50 no-print rounded-2xl px-5 py-3 bg-emerald-600 text-white font-bold text-sm shadow-[0_10px_30px_rgba(16,185,129,0.5)] border border-emerald-300/60"
        >
          {toast}
        </div>
      )}
    </div>
  );
}
