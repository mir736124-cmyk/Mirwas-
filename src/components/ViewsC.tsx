import React, { useState } from 'react';
import {
  Plus,
  Trash2,
  Upload,
  Share2,
  MessageCircle,
  BookMarked,
  CalendarDays,
  Newspaper,
  Trophy,
  Bell,
  Lock,
  ShieldCheck,
  Download,
  Printer,
  RotateCcw,
  Users,
  Wallet,
  GraduationCap,
  CheckCircle2,
  ExternalLink,
  LogOut,
  FileCode2,
} from 'lucide-react';
import type {
  AcademyEvent,
  AcademySettings,
  AdminUser,
  AppData,
  ExamResult,
  GalleryItem,
  LibraryBook,
  NewsItem,
  StudentProject,
  TimetableSlot,
  ViewId,
} from '../types';
import { ADMIN_ACCESS_CODE, getTodayIso } from '../data/seedData';
import {
  buildFacebookShareUrl,
  buildProjectShareText,
  buildWhatsappUrl,
  calculateAttendanceSummary,
  calculateFeeSummary,
  calculateGrade,
  generateProjectPraise,
} from '../utils/logic';
import { exportBackupJson, exportStudentsCsv, readFileAsDataUrl } from '../utils/storage';
import { downloadStandaloneHtmlFile } from '../utils/exportHtml';
import { ImageWithFallback, Modal, SectionHeader, SocialIconsRow } from './SharedUI';
import { QrCodeCard } from './QrCodeCard';

export function ProjectsView({
  data,
  onAddProject,
  onDeleteProject,
  onNotify,
}: {
  data: AppData;
  onAddProject: (p: StudentProject) => void;
  onDeleteProject: (id: string) => void;
  onNotify: (msg: string) => void;
}) {
  const [modalOpen, setModalOpen] = useState(false);
  const [studentName, setStudentName] = useState('');
  const [projectName, setProjectName] = useState('');
  const [courseName, setCourseName] = useState(data.courses[0]?.name || 'Web Development / Coding');
  const [image, setImage] = useState('');

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    const praise = generateProjectPraise(studentName, projectName, courseName);
    onAddProject({
      id: `p-${Date.now()}`,
      studentName: studentName.trim(),
      projectName: projectName.trim(),
      courseName,
      date: getTodayIso(),
      praise,
      image,
    });
    setModalOpen(false);
    setStudentName('');
    setProjectName('');
    setImage('');
    onNotify('Project published with encouraging praise!');
  };

  return (
    <div className="space-y-6">
      <SectionHeader
        title="Student Projects Showcase"
        subtitle="Upload student project photos — encouraging words are generated automatically with Facebook & WhatsApp share buttons"
        action={
          <button
            type="button"
            onClick={() => setModalOpen(true)}
            className="inline-flex items-center gap-1.5 shiny-btn-orange text-white font-bold rounded-xl px-4 py-2.5 text-sm cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            Add Project
          </button>
        }
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {data.projects.map((p) => {
          const shareText = buildProjectShareText(p.studentName, p.projectName, p.courseName, p.praise);
          const fbUrl = buildFacebookShareUrl(shareText, data.settings.websiteUrl);
          const waUrl = buildWhatsappUrl('', shareText);
          return (
            <article key={p.id} className="glass-panel-glow rounded-3xl overflow-hidden flex flex-col">
              <div className="aspect-[16/10] bg-slate-900 overflow-hidden relative">
                <ImageWithFallback src={p.image} alt={p.projectName} fallbackLabel="PRJ" className="w-full h-full object-cover" />
              </div>
              <div className="p-5 flex-1 flex flex-col">
                <p className="text-xs font-semibold text-cyan-300">{p.studentName} · {p.courseName}</p>
                <h3 className="font-display font-bold text-xl text-white mt-1">{p.projectName}</h3>
                <p className="text-sm text-amber-100/95 bg-amber-500/10 border border-amber-400/25 rounded-xl p-3 mt-3 flex-1 leading-relaxed">
                  {p.praise}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  <a
                    href={fbUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl px-3 py-2 text-xs font-bold bg-blue-600 hover:bg-blue-500 text-white"
                  >
                    <Share2 className="w-3.5 h-3.5" />
                    Facebook Share
                  </a>
                  <a
                    href={waUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl px-3 py-2 text-xs font-bold shiny-btn-green text-white"
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                    WhatsApp Share
                  </a>
                  <button
                    type="button"
                    onClick={() => onDeleteProject(p.id)}
                    aria-label={`Delete ${p.projectName}`}
                    className="w-9 h-9 rounded-xl bg-slate-800 hover:bg-rose-600 text-white flex items-center justify-center cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      <Modal open={modalOpen} title="Upload Student Project" onClose={() => setModalOpen(false)}>
        <form onSubmit={handleCreate} className="space-y-3">
          <label className="block">
            <span className="text-xs font-semibold text-slate-300">Student Name</span>
            <input className="bca-input mt-1" required value={studentName} onChange={(e) => setStudentName(e.target.value)} />
          </label>
          <label className="block">
            <span className="text-xs font-semibold text-slate-300">Project Name</span>
            <input className="bca-input mt-1" required value={projectName} onChange={(e) => setProjectName(e.target.value)} />
          </label>
          <label className="block">
            <span className="text-xs font-semibold text-slate-300">Course</span>
            <select className="bca-input mt-1" value={courseName} onChange={(e) => setCourseName(e.target.value)}>
              {data.courses.map((c) => <option key={c.id} value={c.name}>{c.name}</option>)}
            </select>
          </label>
          <label className="cursor-pointer inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-bold shiny-btn-cyan text-white">
            <Upload className="w-4 h-4" />
            Upload Project Picture
            <input
              type="file"
              accept="image/*"
              className="sr-only"
              onChange={async (e) => {
                const f = e.target.files?.[0];
                if (f) setImage(await readFileAsDataUrl(f, 900));
                e.target.value = '';
              }}
            />
          </label>
          {studentName && projectName && (
            <div className="rounded-xl bg-amber-500/10 border border-amber-400/30 p-3 text-xs text-amber-100">
              <strong>Auto-Praise Preview:</strong> {generateProjectPraise(studentName, projectName, courseName)}
            </div>
          )}
          <div className="flex justify-end gap-2 pt-2">
            <button type="button" onClick={() => setModalOpen(false)} className="px-4 py-2 rounded-xl bg-slate-800 text-slate-200 cursor-pointer">
              Cancel
            </button>
            <button type="submit" className="px-5 py-2 rounded-xl shiny-btn-orange text-white font-bold cursor-pointer">
              Publish Project
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}

export function GalleryView({
  data,
  onAddGallery,
  onDeleteGallery,
  onNotify,
}: {
  data: AppData;
  onAddGallery: (g: GalleryItem) => void;
  onDeleteGallery: (id: string) => void;
  onNotify: (msg: string) => void;
}) {
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Classes');

  const handleUpload = async (file: File) => {
    const img = await readFileAsDataUrl(file, 1000);
    onAddGallery({
      id: `g-${Date.now()}`,
      title: title.trim() || file.name.replace(/\.[^.]+$/, ''),
      category,
      date: getTodayIso(),
      image: img,
    });
    setTitle('');
    onNotify('Photo uploaded to gallery!');
  };

  return (
    <div className="space-y-6">
      <SectionHeader
        title="Academy Gallery"
        subtitle="Classrooms, workshops, campus events, and student highlights"
      />
      <div className="glass-panel rounded-2xl p-4 flex flex-wrap items-center gap-3">
        <input className="bca-input sm:!w-64" placeholder="Photo title (optional)" value={title} onChange={(e) => setTitle(e.target.value)} />
        <select className="bca-input sm:!w-44" value={category} onChange={(e) => setCategory(e.target.value)}>
          <option value="Classes">Classes</option>
          <option value="Campus">Campus</option>
          <option value="Workshops">Workshops</option>
          <option value="Certificates">Certificates</option>
        </select>
        <label className="cursor-pointer inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-bold shiny-btn-cyan text-white">
          <Upload className="w-4 h-4" />
          Upload Class Photo
          <input
            type="file"
            accept="image/*"
            className="sr-only"
            onChange={(e) => {
              const f = e.target.files?.[0];
              if (f) void handleUpload(f);
              e.target.value = '';
            }}
          />
        </label>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {data.gallery.map((g) => (
          <div key={g.id} className="glass-panel rounded-2xl overflow-hidden group">
            <div className="aspect-[4/3] overflow-hidden relative bg-slate-900">
              <ImageWithFallback src={g.image} alt={g.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
              <button
                type="button"
                onClick={() => onDeleteGallery(g.id)}
                aria-label={`Delete ${g.title}`}
                className="absolute top-2 right-2 w-8 h-8 rounded-lg bg-black/60 hover:bg-rose-600 text-white flex items-center justify-center cursor-pointer"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
            <div className="p-3.5">
              <p className="font-semibold text-white text-sm truncate">{g.title}</p>
              <p className="text-xs text-slate-400">{g.category} · {g.date}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function TimetableView({
  data,
  onAddSlot,
  onDeleteSlot,
}: {
  data: AppData;
  onAddSlot: (s: TimetableSlot) => void;
  onDeleteSlot: (id: string) => void;
}) {
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState({ day: 'Mon - Sat', time: '08:00 AM - 10:00 AM', courseName: data.courses[0]?.name || '', teacherName: data.teachers[0]?.name || '', room: 'Lab 1' });

  const save = (e: React.FormEvent) => {
    e.preventDefault();
    onAddSlot({ id: `tt-${Date.now()}`, ...form });
    setModalOpen(false);
  };

  return (
    <div className="space-y-6">
      <SectionHeader
        title="Timetable & Class Schedule"
        subtitle="Admin chooses class days, times, teachers, and labs"
        action={
          <button type="button" onClick={() => setModalOpen(true)} className="inline-flex items-center gap-1.5 shiny-btn-cyan text-white font-bold rounded-xl px-4 py-2 text-sm cursor-pointer">
            <Plus className="w-4 h-4" /> Add Class Slot
          </button>
        }
      />
      <div className="glass-panel rounded-2xl overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-xs text-slate-400 border-b border-indigo-400/20">
              <th className="p-3.5 text-start">Days</th>
              <th className="p-3.5 text-start">Time</th>
              <th className="p-3.5 text-start">Course</th>
              <th className="p-3.5 text-start">Teacher</th>
              <th className="p-3.5 text-start">Room</th>
              <th className="p-3.5 text-end">Action</th>
            </tr>
          </thead>
          <tbody>
            {data.timetable.map((slot) => (
              <tr key={slot.id} className="border-b border-indigo-400/10 last:border-0 hover:bg-white/5">
                <td className="p-3.5 text-cyan-200 font-semibold whitespace-nowrap">{slot.day}</td>
                <td className="p-3.5 text-white tabular-nums whitespace-nowrap">{slot.time}</td>
                <td className="p-3.5 text-slate-100 font-medium whitespace-nowrap">{slot.courseName}</td>
                <td className="p-3.5 text-slate-300 whitespace-nowrap">{slot.teacherName}</td>
                <td className="p-3.5 text-amber-300 whitespace-nowrap">{slot.room}</td>
                <td className="p-3.5 text-end">
                  <button type="button" onClick={() => onDeleteSlot(slot.id)} aria-label="Delete slot" className="w-8 h-8 rounded-lg bg-slate-800 hover:bg-rose-600 text-white inline-flex items-center justify-center cursor-pointer">
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <Modal open={modalOpen} title="Add Timetable Slot" onClose={() => setModalOpen(false)}>
        <form onSubmit={save} className="space-y-3">
          <input className="bca-input" placeholder="Days (e.g. Mon - Sat)" value={form.day} onChange={(e) => setForm({ ...form, day: e.target.value })} required />
          <input className="bca-input" placeholder="Time (e.g. 10:00 AM - 12:00 PM)" value={form.time} onChange={(e) => setForm({ ...form, time: e.target.value })} required />
          <input className="bca-input" placeholder="Course Name" value={form.courseName} onChange={(e) => setForm({ ...form, courseName: e.target.value })} required />
          <input className="bca-input" placeholder="Teacher Name" value={form.teacherName} onChange={(e) => setForm({ ...form, teacherName: e.target.value })} required />
          <input className="bca-input" placeholder="Lab / Room" value={form.room} onChange={(e) => setForm({ ...form, room: e.target.value })} required />
          <button type="submit" className="w-full shiny-btn-cyan text-white font-bold rounded-xl py-2.5 cursor-pointer">Save Schedule</button>
        </form>
      </Modal>
    </div>
  );
}

export function ResultsView({
  data,
  onAddResult,
  onDeleteResult,
}: {
  data: AppData;
  onAddResult: (r: ExamResult) => void;
  onDeleteResult: (id: string) => void;
}) {
  const [query, setQuery] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [studentId, setStudentId] = useState(data.students[0]?.id || '');
  const [examTitle, setExamTitle] = useState('Final Practical Exam');
  const [totalMarks, setTotalMarks] = useState(100);
  const [obtainedMarks, setObtainedMarks] = useState(85);

  const filtered = data.results.filter((r) => {
    const q = query.toLowerCase();
    return !q || r.studentName.toLowerCase().includes(q) || r.rollNo.toLowerCase().includes(q) || r.courseName.toLowerCase().includes(q);
  });

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const s = data.students.find((st) => st.id === studentId);
    if (!s) return;
    onAddResult({
      id: `r-${Date.now()}`,
      studentId: s.id,
      studentName: s.name,
      rollNo: s.rollNo,
      courseName: s.courseName,
      examTitle,
      totalMarks: Number(totalMarks),
      obtainedMarks: Number(obtainedMarks),
      date: getTodayIso(),
    });
    setModalOpen(false);
  };

  return (
    <div className="space-y-6">
      <SectionHeader
        title="Exam & Results"
        subtitle="Search exam marks by student name, roll number, or course"
        action={
          <>
            <input className="bca-input !w-56 !py-2" placeholder="Search result..." value={query} onChange={(e) => setQuery(e.target.value)} />
            <button type="button" onClick={() => setModalOpen(true)} className="inline-flex items-center gap-1.5 shiny-btn-orange text-white font-bold rounded-xl px-4 py-2 text-sm cursor-pointer">
              <Plus className="w-4 h-4" /> Add Result
            </button>
          </>
        }
      />
      <div className="glass-panel rounded-2xl overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-xs text-slate-400 border-b border-indigo-400/20">
              <th className="p-3.5 text-start">Student</th>
              <th className="p-3.5 text-start">Course</th>
              <th className="p-3.5 text-start">Exam</th>
              <th className="p-3.5 text-start">Marks</th>
              <th className="p-3.5 text-start">Grade</th>
              <th className="p-3.5 text-end">Action</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((r) => {
              const g = calculateGrade(r.obtainedMarks, r.totalMarks);
              return (
                <tr key={r.id} className="border-b border-indigo-400/10 last:border-0 hover:bg-white/5">
                  <td className="p-3.5 font-semibold text-white whitespace-nowrap">{r.studentName} <span className="text-xs text-slate-400 font-mono">({r.rollNo})</span></td>
                  <td className="p-3.5 text-slate-300 whitespace-nowrap">{r.courseName}</td>
                  <td className="p-3.5 text-slate-300 whitespace-nowrap">{r.examTitle}</td>
                  <td className="p-3.5 text-white font-bold tabular-nums whitespace-nowrap">{r.obtainedMarks}/{r.totalMarks} ({g.percentage}%)</td>
                  <td className="p-3.5 whitespace-nowrap">
                    <span className="inline-flex items-center gap-1 font-bold text-amber-300"><Trophy className="w-3.5 h-3.5" /> {g.grade}</span>
                  </td>
                  <td className="p-3.5 text-end">
                    <button type="button" onClick={() => onDeleteResult(r.id)} aria-label="Delete result" className="w-8 h-8 rounded-lg bg-slate-800 hover:bg-rose-600 text-white inline-flex items-center justify-center cursor-pointer">
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <Modal open={modalOpen} title="Add Exam Result" onClose={() => setModalOpen(false)}>
        <form onSubmit={handleSave} className="space-y-3">
          <select className="bca-input" value={studentId} onChange={(e) => setStudentId(e.target.value)} required>
            {data.students.map((s) => <option key={s.id} value={s.id}>{s.name} ({s.rollNo})</option>)}
          </select>
          <input className="bca-input" placeholder="Exam Title" value={examTitle} onChange={(e) => setExamTitle(e.target.value)} required />
          <div className="grid grid-cols-2 gap-3">
            <input type="number" className="bca-input" placeholder="Obtained" value={obtainedMarks} onChange={(e) => setObtainedMarks(Number(e.target.value))} required />
            <input type="number" className="bca-input" placeholder="Total" value={totalMarks} onChange={(e) => setTotalMarks(Number(e.target.value))} required />
          </div>
          <button type="submit" className="w-full shiny-btn-orange text-white font-bold rounded-xl py-2.5 cursor-pointer">Save Result</button>
        </form>
      </Modal>
    </div>
  );
}

export function LibraryView({ data, onAddBook, onDeleteBook }: { data: AppData; onAddBook: (b: LibraryBook) => void; onDeleteBook: (id: string) => void }) {
  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');
  const [category, setCategory] = useState('Coding');

  const add = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    onAddBook({ id: `l-${Date.now()}`, title: title.trim(), author: author.trim() || 'Faculty', category });
    setTitle('');
    setAuthor('');
  };

  return (
    <div className="space-y-6">
      <SectionHeader title="Digital Library" subtitle="Study guides, course books, and notes for Burhan Computer Academy students" />
      <form onSubmit={add} className="glass-panel rounded-2xl p-4 grid grid-cols-1 sm:grid-cols-4 gap-3">
        <input className="bca-input" placeholder="Book Title" value={title} onChange={(e) => setTitle(e.target.value)} required />
        <input className="bca-input" placeholder="Author" value={author} onChange={(e) => setAuthor(e.target.value)} />
        <input className="bca-input" placeholder="Category" value={category} onChange={(e) => setCategory(e.target.value)} />
        <button type="submit" className="shiny-btn-purple text-white font-bold rounded-xl px-4 py-2.5 cursor-pointer">Add Book</button>
      </form>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {data.library.map((b) => (
          <div key={b.id} className="glass-panel rounded-2xl p-5 flex flex-col justify-between gap-3">
            <div>
              <BookMarked className="w-8 h-8 text-emerald-300 mb-3" />
              <h3 className="font-display font-bold text-white text-base">{b.title}</h3>
              <p className="text-xs text-slate-300 mt-1">{b.author} · {b.category}</p>
            </div>
            <button type="button" onClick={() => onDeleteBook(b.id)} className="text-xs text-rose-300 hover:text-rose-200 self-end cursor-pointer">
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export function EventsView({ data, onAddEvent, onDeleteEvent }: { data: AppData; onAddEvent: (ev: AcademyEvent) => void; onDeleteEvent: (id: string) => void }) {
  const [title, setTitle] = useState('');
  const [date, setDate] = useState(getTodayIso());
  const [time, setTime] = useState('10:00 AM');
  const [description, setDescription] = useState('');

  const add = (e: React.FormEvent) => {
    e.preventDefault();
    onAddEvent({ id: `e-${Date.now()}`, title, date, time, location: data.settings.address, description });
    setTitle('');
    setDescription('');
  };

  return (
    <div className="space-y-6">
      <SectionHeader title="Events & Seminars" subtitle="Upcoming expos, coding competitions, and parent days" />
      <form onSubmit={add} className="glass-panel rounded-2xl p-4 grid grid-cols-1 sm:grid-cols-4 gap-3">
        <input className="bca-input" placeholder="Event Title" value={title} onChange={(e) => setTitle(e.target.value)} required />
        <input type="date" className="bca-input" value={date} onChange={(e) => setDate(e.target.value)} required />
        <input className="bca-input" placeholder="Time" value={time} onChange={(e) => setTime(e.target.value)} required />
        <button type="submit" className="shiny-btn-orange text-white font-bold rounded-xl px-4 py-2.5 cursor-pointer">Add Event</button>
        <input className="bca-input sm:col-span-4" placeholder="Short description" value={description} onChange={(e) => setDescription(e.target.value)} />
      </form>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {data.events.map((ev) => (
          <div key={ev.id} className="glass-panel-glow rounded-2xl p-5 space-y-2">
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-2 text-pink-300 text-xs font-bold">
                <CalendarDays className="w-4 h-4" />
                <span>{ev.date} · {ev.time}</span>
              </div>
              <button type="button" onClick={() => onDeleteEvent(ev.id)} aria-label="Delete event" className="text-rose-300 hover:text-rose-200 cursor-pointer"><Trash2 className="w-4 h-4" /></button>
            </div>
            <h3 className="font-display font-bold text-xl text-white">{ev.title}</h3>
            <p className="text-sm text-slate-300">{ev.description}</p>
            <p className="text-xs text-cyan-200">{ev.location}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export function NewsView({ data, onAddNews, onDeleteNews }: { data: AppData; onAddNews: (n: NewsItem) => void; onDeleteNews: (id: string) => void }) {
  const [title, setTitle] = useState('');
  const [summary, setSummary] = useState('');
  const add = (e: React.FormEvent) => {
    e.preventDefault();
    onAddNews({ id: `n-${Date.now()}`, title, summary, date: getTodayIso() });
    setTitle('');
    setSummary('');
  };

  return (
    <div className="space-y-6">
      <SectionHeader title="Academy News" subtitle="Latest announcements and batch updates" />
      <form onSubmit={add} className="glass-panel rounded-2xl p-4 grid grid-cols-1 sm:grid-cols-3 gap-3">
        <input className="bca-input" placeholder="News Headline" value={title} onChange={(e) => setTitle(e.target.value)} required />
        <input className="bca-input" placeholder="Summary" value={summary} onChange={(e) => setSummary(e.target.value)} required />
        <button type="submit" className="shiny-btn-cyan text-white font-bold rounded-xl px-4 py-2.5 cursor-pointer">Post News</button>
      </form>
      <div className="space-y-3">
        {data.news.map((n) => (
          <div key={n.id} className="glass-panel rounded-2xl p-5 flex items-start justify-between gap-4">
            <div>
              <p className="text-xs text-cyan-300 flex items-center gap-1.5"><Newspaper className="w-3.5 h-3.5" /> {n.date}</p>
              <h3 className="font-display font-bold text-lg text-white mt-1">{n.title}</h3>
              <p className="text-sm text-slate-300 mt-1">{n.summary}</p>
            </div>
            <button type="button" onClick={() => onDeleteNews(n.id)} aria-label="Delete news" className="text-rose-300 hover:text-rose-200 cursor-pointer"><Trash2 className="w-4 h-4" /></button>
          </div>
        ))}
      </div>
    </div>
  );
}

export function ContactView({ data }: { data: AppData }) {
  const [msg, setMsg] = useState('');
  const waHref = buildWhatsappUrl(
    data.settings.whatsappNumber,
    msg.trim() || `Assalamu Alaikum! I am contacting ${data.settings.centerName}, Pishin.`,
  );
  return (
    <div className="space-y-6">
      <SectionHeader title="Contact Us" subtitle={data.settings.address} />
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 glass-panel-glow rounded-3xl p-6 space-y-5">
          <div>
            <h3 className="font-display font-bold text-2xl text-white">Send a Quick WhatsApp Message</h3>
            <p className="text-sm text-slate-300 mt-1">Direct line: <strong className="text-emerald-300 tabular-nums">{data.settings.whatsappNumber}</strong></p>
          </div>
          <textarea
            className="bca-input min-h-[120px]"
            placeholder="Write your message about admissions, courses, or timings..."
            value={msg}
            onChange={(e) => setMsg(e.target.value)}
          />
          <div className="flex flex-wrap gap-3">
            <a href={waHref} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 shiny-btn-green text-white font-bold rounded-xl px-6 py-3">
              <MessageCircle className="w-5 h-5" /> Send on WhatsApp
            </a>
            <a href={data.settings.whatsappGroupLink} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 shiny-btn-cyan text-white font-bold rounded-xl px-6 py-3">
              <Users className="w-5 h-5" /> Join WhatsApp Group
            </a>
          </div>
          <div className="pt-3 border-t border-indigo-400/20">
            <p className="text-xs font-semibold text-slate-300 mb-3">Follow Us on Social Media</p>
            <SocialIconsRow socialLinks={data.settings.socialLinks} whatsappNumber={data.settings.whatsappNumber} />
          </div>
        </div>
        <div className="lg:col-span-5">
          <QrCodeCard
            address={data.settings.address}
            title="QR Code Location"
            subtitle="Scan with phone camera for Google Maps"
            directionsLabel="Open Google Maps"
          />
        </div>
      </div>
    </div>
  );
}

export function NotificationsView({
  data,
  onMarkAllRead,
  onAddNotification,
}: {
  data: AppData;
  onMarkAllRead: () => void;
  onAddNotification: (title: string) => void;
}) {
  const [text, setText] = useState('');
  return (
    <div className="space-y-6">
      <SectionHeader
        title="Notifications"
        subtitle="Admissions, fee payments, exam schedules, and online class alerts"
        action={
          <button type="button" onClick={onMarkAllRead} className="inline-flex items-center gap-1.5 rounded-xl px-4 py-2 bg-slate-800 hover:bg-indigo-700 text-white text-sm font-semibold cursor-pointer">
            <CheckCircle2 className="w-4 h-4 text-emerald-300" /> Mark All Read
          </button>
        }
      />
      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (!text.trim()) return;
          onAddNotification(text.trim());
          setText('');
        }}
        className="glass-panel rounded-2xl p-4 flex gap-3"
      >
        <input className="bca-input" placeholder="Post a new academy announcement..." value={text} onChange={(e) => setText(e.target.value)} />
        <button type="submit" className="shiny-btn-purple text-white font-bold rounded-xl px-5 py-2.5 shrink-0 cursor-pointer">Post</button>
      </form>
      <div className="space-y-3">
        {data.notifications.map((n) => (
          <div key={n.id} className={`glass-panel rounded-2xl p-4 flex items-center justify-between gap-4 ${n.read ? 'opacity-75' : 'border-cyan-400/50'}`}>
            <div className="flex items-start gap-3">
              <Bell className="w-5 h-5 text-amber-300 mt-0.5 shrink-0" />
              <div>
                <p className="text-sm font-semibold text-white">{n.title}</p>
                <p className="text-xs text-slate-400 mt-0.5">{n.time} · {n.type}</p>
              </div>
            </div>
            {!n.read && <span className="text-xs font-bold text-cyan-300 whitespace-nowrap">New</span>}
          </div>
        ))}
      </div>
    </div>
  );
}

export function SettingsView({
  data,
  onSaveSettings,
  onUpdateImage,
  onResetAll,
  onNotify,
}: {
  data: AppData;
  onSaveSettings: (s: AcademySettings) => void;
  onUpdateImage: (field: 'logo' | 'heroImage' | 'centerPhoto' | 'center3DPhoto', file: File) => void;
  onResetAll: () => void;
  onNotify: (msg: string) => void;
}) {
  const [form, setForm] = useState(data.settings);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveSettings(form);
    onNotify('Settings saved to localStorage!');
  };

  return (
    <div className="space-y-6">
      <SectionHeader
        title="Settings & Exports"
        subtitle="Edit center info, social links, WhatsApp group link, uploads, and download standalone single HTML"
        action={
          <button
            type="button"
            onClick={() => downloadStandaloneHtmlFile(data)}
            className="inline-flex items-center gap-2 shiny-btn-orange text-white font-bold rounded-xl px-4 py-2.5 text-sm cursor-pointer"
          >
            <FileCode2 className="w-4 h-4" />
            Download Single HTML File
          </button>
        }
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <form onSubmit={handleSave} className="lg:col-span-8 glass-panel rounded-3xl p-6 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <label className="block">
              <span className="text-xs font-semibold text-slate-300">Center Name</span>
              <input className="bca-input mt-1" value={form.centerName} onChange={(e) => setForm({ ...form, centerName: e.target.value })} />
            </label>
            <label className="block">
              <span className="text-xs font-semibold text-slate-300">WhatsApp Number</span>
              <input className="bca-input mt-1" value={form.whatsappNumber} onChange={(e) => setForm({ ...form, whatsappNumber: e.target.value })} />
            </label>
            <label className="block sm:col-span-2">
              <span className="text-xs font-semibold text-slate-300">Address (used for QR Code Google Maps)</span>
              <input className="bca-input mt-1" value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} />
            </label>
            <label className="block sm:col-span-2">
              <span className="text-xs font-semibold text-slate-300">WhatsApp Group Link (editable by admin)</span>
              <input className="bca-input mt-1" value={form.whatsappGroupLink} onChange={(e) => setForm({ ...form, whatsappGroupLink: e.target.value })} />
            </label>
            <label className="block">
              <span className="text-xs font-semibold text-slate-300">Facebook URL</span>
              <input className="bca-input mt-1" value={form.socialLinks.facebook} onChange={(e) => setForm({ ...form, socialLinks: { ...form.socialLinks, facebook: e.target.value } })} />
            </label>
            <label className="block">
              <span className="text-xs font-semibold text-slate-300">TikTok URL</span>
              <input className="bca-input mt-1" value={form.socialLinks.tiktok} onChange={(e) => setForm({ ...form, socialLinks: { ...form.socialLinks, tiktok: e.target.value } })} />
            </label>
            <label className="block">
              <span className="text-xs font-semibold text-slate-300">Instagram URL</span>
              <input className="bca-input mt-1" value={form.socialLinks.instagram} onChange={(e) => setForm({ ...form, socialLinks: { ...form.socialLinks, instagram: e.target.value } })} />
            </label>
            <label className="block">
              <span className="text-xs font-semibold text-slate-300">YouTube URL</span>
              <input className="bca-input mt-1" value={form.socialLinks.youtube} onChange={(e) => setForm({ ...form, socialLinks: { ...form.socialLinks, youtube: e.target.value } })} />
            </label>
          </div>
          <div className="rounded-xl bg-emerald-500/15 border border-emerald-400/35 p-3.5 text-xs text-emerald-100">
            <strong>WhatsApp Group Connection:</strong> When <strong>{form.whatsappNumber}</strong> is added to the WhatsApp group, share <strong>{form.websiteUrl}</strong> in the group description so members can open this portal directly.
          </div>
          <button type="submit" className="shiny-btn-green text-white font-bold rounded-xl px-6 py-3 text-sm cursor-pointer">
            Save Settings
          </button>
        </form>

        <div className="lg:col-span-4 space-y-4">
          <div className="glass-panel rounded-3xl p-5 space-y-3">
            <h3 className="font-display font-bold text-white text-base">Upload Branding Photos</h3>
            {(['logo', 'heroImage', 'centerPhoto', 'center3DPhoto'] as const).map((field) => (
              <label key={field} className="cursor-pointer flex items-center justify-between rounded-xl px-4 py-2.5 bg-slate-900/80 hover:bg-indigo-900/70 border border-indigo-400/25 text-xs font-semibold text-slate-200">
                <span>
                  {field === 'logo' ? 'Academy Logo' : field === 'heroImage' ? 'Hero Banner Image' : field === 'centerPhoto' ? 'Center Classroom Photo' : '3D Tilt Center Photo'}
                </span>
                <Upload className="w-4 h-4 text-cyan-300" />
                <input
                  type="file"
                  accept="image/*"
                  className="sr-only"
                  onChange={(e) => {
                    const f = e.target.files?.[0];
                    if (f) onUpdateImage(field, f);
                    e.target.value = '';
                  }}
                />
              </label>
            ))}
          </div>

          <div className="glass-panel rounded-3xl p-5 space-y-2.5">
            <h3 className="font-display font-bold text-white text-base">Backups & Exports</h3>
            <button type="button" onClick={() => exportStudentsCsv(data)} className="w-full inline-flex items-center justify-center gap-2 shiny-btn-cyan text-white font-bold rounded-xl py-2.5 text-xs cursor-pointer">
              <Download className="w-4 h-4" /> Export Students CSV
            </button>
            <button type="button" onClick={() => exportBackupJson(data)} className="w-full inline-flex items-center justify-center gap-2 shiny-btn-purple text-white font-bold rounded-xl py-2.5 text-xs cursor-pointer">
              <Download className="w-4 h-4" /> Backup JSON Data
            </button>
            <button type="button" onClick={() => window.print()} className="w-full inline-flex items-center justify-center gap-2 bg-slate-800 hover:bg-slate-700 text-white font-semibold rounded-xl py-2.5 text-xs cursor-pointer">
              <Printer className="w-4 h-4" /> Print Page
            </button>
            <button type="button" onClick={onResetAll} className="w-full inline-flex items-center justify-center gap-2 bg-rose-950/70 hover:bg-rose-700 border border-rose-400/35 text-rose-200 font-semibold rounded-xl py-2.5 text-xs cursor-pointer">
              <RotateCcw className="w-4 h-4" /> Reset Demo Data
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export function AdminLoginView({
  admins,
  onLogin,
}: {
  admins: AdminUser[];
  onLogin: (admin: AdminUser) => void;
}) {
  const [selectedId, setSelectedId] = useState(admins[0]?.id || '');
  const [code, setCode] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (code.trim() !== ADMIN_ACCESS_CODE) {
      setError(`Invalid admin code. Enter: ${ADMIN_ACCESS_CODE}`);
      return;
    }
    const admin = admins.find((a) => a.id === selectedId) || admins[0];
    setError('');
    onLogin(admin);
  };

  return (
    <div className="max-w-lg mx-auto py-8">
      <form onSubmit={handleSubmit} className="glass-panel-glow rounded-3xl p-7 space-y-5">
        <div className="text-center">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-purple-500 to-cyan-500 mx-auto flex items-center justify-center shadow-[0_0_28px_rgba(139,92,246,0.5)]">
            <Lock className="w-8 h-8 text-white" />
          </div>
          <h2 className="font-display font-extrabold text-3xl text-white mt-4">Admin Login</h2>
          <p className="text-sm text-slate-300 mt-1">Select one of 3 authorized admins and enter the admin code</p>
        </div>

        {error && (
          <div className="rounded-xl bg-rose-500/20 border border-rose-400/50 px-4 py-3 text-sm text-rose-200">{error}</div>
        )}

        <label className="block">
          <span className="text-xs font-semibold text-slate-300">Select Admin Account (3 Admins)</span>
          <select className="bca-input mt-1.5" value={selectedId} onChange={(e) => setSelectedId(e.target.value)}>
            {admins.map((a) => (
              <option key={a.id} value={a.id}>
                {a.name} — {a.role}
              </option>
            ))}
          </select>
        </label>

        <label className="block">
          <span className="text-xs font-semibold text-slate-300">Admin Access Code</span>
          <input
            type="password"
            className="bca-input mt-1.5"
            placeholder="Enter admin code"
            value={code}
            onChange={(e) => setCode(e.target.value)}
            required
          />
          <span className="block text-[11px] text-cyan-300 mt-1">Hint: Burhan Computer</span>
        </label>

        <button type="submit" className="w-full shiny-btn-orange text-white font-bold text-base rounded-2xl py-3.5 cursor-pointer">
          Unlock Admin Dashboard
        </button>
      </form>
    </div>
  );
}

export function AdminDashboardView({
  data,
  admin,
  onNavigate,
  onLogout,
  onUpdateImage,
}: {
  data: AppData;
  admin: AdminUser;
  onNavigate: (v: ViewId) => void;
  onLogout: () => void;
  onUpdateImage: (field: 'logo' | 'heroImage' | 'centerPhoto' | 'center3DPhoto', file: File) => void;
}) {
  const fees = calculateFeeSummary(data.students, data.feePayments);
  const att = calculateAttendanceSummary(data.attendance, getTodayIso());

  const tiles: { label: string; view: ViewId; desc: string; grad: string }[] = [
    { label: 'Students List & Add', view: 'students', desc: `${data.students.length} enrolled`, grad: 'from-blue-600/70 to-indigo-700/70' },
    { label: 'Student Search', view: 'studentSearch', desc: 'Full profile lookup', grad: 'from-cyan-600/70 to-blue-700/70' },
    { label: 'Fees Management', view: 'fees', desc: `Rs ${fees.totalRemaining.toLocaleString()} pending`, grad: 'from-emerald-600/70 to-teal-700/70' },
    { label: 'Attendance Management', view: 'attendance', desc: `${att.percentage}% today`, grad: 'from-purple-600/70 to-indigo-700/70' },
    { label: 'Teachers', view: 'teachers', desc: `${data.teachers.length} faculty`, grad: 'from-fuchsia-600/70 to-purple-700/70' },
    { label: 'Courses', view: 'courses', desc: `${data.courses.length} active`, grad: 'from-pink-600/70 to-rose-700/70' },
    { label: 'Timetable', view: 'timetable', desc: 'Days & times', grad: 'from-orange-600/70 to-amber-700/70' },
    { label: 'Projects Showcase', view: 'projects', desc: 'Auto praise & share', grad: 'from-amber-500/70 to-orange-700/70' },
    { label: 'Certificates', view: 'certificates', desc: 'Print & download', grad: 'from-yellow-500/70 to-amber-700/70' },
    { label: 'Gallery', view: 'gallery', desc: 'Upload class photos', grad: 'from-sky-500/70 to-cyan-700/70' },
    { label: 'Exam & Results', view: 'results', desc: 'Marks & grades', grad: 'from-indigo-600/70 to-blue-800/70' },
    { label: 'Library', view: 'library', desc: `${data.library.length} books`, grad: 'from-teal-600/70 to-emerald-800/70' },
    { label: 'Events', view: 'events', desc: `${data.events.length} scheduled`, grad: 'from-rose-600/70 to-pink-800/70' },
    { label: 'News', view: 'news', desc: `${data.news.length} posts`, grad: 'from-violet-600/70 to-purple-800/70' },
    { label: 'Notifications', view: 'notifications', desc: 'Academy alerts', grad: 'from-blue-600/70 to-cyan-800/70' },
    { label: 'Settings & Links', view: 'settings', desc: 'Social, WA Group, HTML', grad: 'from-slate-700/90 to-indigo-900/90' },
  ];

  return (
    <div className="space-y-6">
      <SectionHeader
        title={`Admin Dashboard — ${admin.name}`}
        subtitle={`${admin.role} · Full control over Burhan Computer Academy`}
        action={
          <>
            <button type="button" onClick={() => downloadStandaloneHtmlFile(data)} className="inline-flex items-center gap-1.5 shiny-btn-orange text-white font-bold rounded-xl px-4 py-2 text-sm cursor-pointer">
              <FileCode2 className="w-4 h-4" /> Single HTML Export
            </button>
            <button type="button" onClick={onLogout} className="inline-flex items-center gap-1.5 bg-slate-800 hover:bg-rose-600 text-white font-semibold rounded-xl px-4 py-2 text-sm cursor-pointer">
              <LogOut className="w-4 h-4" /> Logout
            </button>
          </>
        }
      />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="glass-panel rounded-2xl p-5 flex items-center justify-between">
          <div><span className="text-xs text-slate-400">Total Students</span><p className="text-2xl font-display font-extrabold text-white tabular-nums">{data.students.length}</p></div>
          <Users className="w-7 h-7 text-sky-300" />
        </div>
        <div className="glass-panel rounded-2xl p-5 flex items-center justify-between">
          <div><span className="text-xs text-slate-400">Teachers</span><p className="text-2xl font-display font-extrabold text-white tabular-nums">{data.teachers.length}</p></div>
          <GraduationCap className="w-7 h-7 text-purple-300" />
        </div>
        <div className="glass-panel rounded-2xl p-5 flex items-center justify-between">
          <div><span className="text-xs text-slate-400">Fees Collected</span><p className="text-2xl font-display font-extrabold text-emerald-300 tabular-nums">Rs {fees.totalCollected.toLocaleString()}</p></div>
          <Wallet className="w-7 h-7 text-emerald-300" />
        </div>
        <div className="glass-panel rounded-2xl p-5 flex items-center justify-between">
          <div><span className="text-xs text-slate-400">Attendance Today</span><p className="text-2xl font-display font-extrabold text-cyan-300 tabular-nums">{att.percentage}%</p></div>
          <ShieldCheck className="w-7 h-7 text-cyan-300" />
        </div>
      </div>

      <div className="glass-panel rounded-2xl p-5 flex flex-wrap items-center gap-3">
        <span className="text-sm font-bold text-white mr-2">Quick Upload:</span>
        {(['logo', 'centerPhoto', 'center3DPhoto', 'heroImage'] as const).map((field) => (
          <label key={field} className="cursor-pointer inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold shiny-btn-cyan text-white">
            <Upload className="w-3.5 h-3.5" />
            {field === 'logo' ? 'Upload Logo' : field === 'centerPhoto' ? 'Center Photo' : field === 'center3DPhoto' ? '3D Photo' : 'Hero Image'}
            <input type="file" accept="image/*" className="sr-only" onChange={(e) => { const f = e.target.files?.[0]; if (f) onUpdateImage(field, f); e.target.value = ''; }} />
          </label>
        ))}
        <button type="button" onClick={() => exportStudentsCsv(data)} className="inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold shiny-btn-green text-white cursor-pointer">
          <Download className="w-3.5 h-3.5" /> CSV Report
        </button>
        <button type="button" onClick={() => window.print()} className="inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold bg-slate-800 hover:bg-slate-700 text-white cursor-pointer">
          <Printer className="w-3.5 h-3.5" /> Print Report
        </button>
        <a href={data.settings.whatsappGroupLink} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold shiny-btn-purple text-white">
          <ExternalLink className="w-3.5 h-3.5" /> Open WA Group
        </a>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
        {tiles.map((t) => (
          <button
            key={t.label}
            type="button"
            onClick={() => onNavigate(t.view)}
            className={`text-start rounded-2xl p-5 bg-gradient-to-br ${t.grad} border border-white/20 hover:scale-[1.02] transition-transform cursor-pointer shadow-lg`}
          >
            <h3 className="font-display font-bold text-base text-white">{t.label}</h3>
            <p className="text-xs text-white/85 mt-1">{t.desc}</p>
          </button>
        ))}
      </div>
    </div>
  );
}
