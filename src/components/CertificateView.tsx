import { useState } from 'react';
import { Award, Printer, Download } from 'lucide-react';
import type { AcademySettings, Course, Student } from '../types';
import { getTodayIso } from '../data/seedData';
import { downloadTextFile } from '../utils/storage';
import { ImageWithFallback, SectionHeader } from './SharedUI';

export function CertificateView({
  settings,
  students,
  courses,
  printLabel,
  downloadLabel,
}: {
  settings: AcademySettings;
  students: Student[];
  courses: Course[];
  printLabel: string;
  downloadLabel: string;
}) {
  const [studentName, setStudentName] = useState(students[0]?.name || 'Ahmed Khan');
  const [fatherName, setFatherName] = useState(students[0]?.fatherName || 'Haji Muhammad Khan');
  const [courseName, setCourseName] = useState(courses[0]?.name || 'Web Development / Coding');
  const [issueDate, setIssueDate] = useState(getTodayIso());
  const [certNo, setCertNo] = useState(`BCA-CERT-${new Date().getFullYear()}-001`);

  const handleSelectStudent = (id: string) => {
    const s = students.find((st) => st.id === id);
    if (!s) return;
    setStudentName(s.name);
    setFatherName(s.fatherName);
    setCourseName(s.courseName);
    setCertNo(`BCA-CERT-${s.rollNo}`);
  };

  const handleDownloadHtml = () => {
    const html = `<!doctype html><html><head><meta charset="utf-8"><title>Certificate - ${studentName}</title>
<style>body{margin:0;padding:40px;background:#070b1e;font-family:Georgia,serif;color:#f8fafc;display:flex;justify-content:center}
.cert{width:960px;padding:56px;border:10px double #fbbf24;border-radius:18px;background:linear-gradient(135deg,#0b1026,#171e46,#0d1330);text-align:center;box-shadow:0 20px 60px rgba(0,0,0,.6)}
h1{font-size:44px;color:#fbbf24;margin:12px 0 4px;letter-spacing:2px}
h2{font-size:28px;color:#67e8f9;margin:0 0 24px}
.name{font-size:46px;color:#fff;font-weight:bold;border-bottom:2px solid #fbbf24;display:inline-block;padding:0 28px 6px;margin:14px 0}
.course{font-size:26px;color:#f472b6;font-weight:bold;margin:10px 0}
.meta{display:flex;justify-content:space-between;margin-top:52px;font-family:system-ui,sans-serif;font-size:14px;color:#cbd5e1}
.sig{border-top:1px solid #fbbf24;padding-top:8px;width:220px}</style></head>
<body><div class="cert">
<div style="font-family:system-ui;letter-spacing:3px;color:#93c5fd;font-weight:700">${settings.centerName.toUpperCase()}</div>
<h1>CERTIFICATE OF COMPLETION</h1>
<h2>${settings.address}</h2>
<p style="font-size:18px;color:#e2e8f0">This is proudly awarded to</p>
<div class="name">${studentName}</div>
<p style="font-size:16px;color:#cbd5e1">Son / Daughter of <strong>${fatherName}</strong></p>
<p style="font-size:18px;color:#e2e8f0;margin-top:18px">for successfully completing the course</p>
<div class="course">${courseName}</div>
<p style="font-size:14px;color:#94a3b8">Certificate No: ${certNo} &nbsp;|&nbsp; Date: ${issueDate}</p>
<div class="meta">
  <div class="sig">Director Signature<br/><strong>Burhan Computer Academy</strong></div>
  <div class="sig">Verification Contact<br/><strong>${settings.whatsappNumber}</strong></div>
</div>
</div></body></html>`;
    downloadTextFile(`certificate-${studentName.toLowerCase().replace(/\s+/g, '-')}.html`, html, 'text/html;charset=utf-8');
  };

  return (
    <div className="space-y-6">
      <div className="no-print">
        <SectionHeader
          title="Certificate Generator"
          subtitle="Generate, print, and download shiny official academy certificates"
          action={
            <>
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold text-white shiny-btn-cyan cursor-pointer"
              >
                <Printer className="w-4 h-4" />
                {printLabel}
              </button>
              <button
                type="button"
                onClick={handleDownloadHtml}
                className="inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold text-white shiny-btn-orange cursor-pointer"
              >
                <Download className="w-4 h-4" />
                {downloadLabel}
              </button>
            </>
          }
        />

        <div className="glass-panel rounded-2xl p-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          <label className="block">
            <span className="text-xs font-semibold text-slate-300">Pick Student</span>
            <select
              className="bca-input mt-1"
              onChange={(e) => handleSelectStudent(e.target.value)}
              defaultValue={students[0]?.id || ''}
            >
              <option value="">Custom Entry</option>
              {students.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.name}
                </option>
              ))}
            </select>
          </label>
          <label className="block">
            <span className="text-xs font-semibold text-slate-300">Student Name</span>
            <input className="bca-input mt-1" value={studentName} onChange={(e) => setStudentName(e.target.value)} />
          </label>
          <label className="block">
            <span className="text-xs font-semibold text-slate-300">Father Name</span>
            <input className="bca-input mt-1" value={fatherName} onChange={(e) => setFatherName(e.target.value)} />
          </label>
          <label className="block">
            <span className="text-xs font-semibold text-slate-300">Course Name</span>
            <select className="bca-input mt-1" value={courseName} onChange={(e) => setCourseName(e.target.value)}>
              {courses.map((c) => (
                <option key={c.id} value={c.name}>
                  {c.name}
                </option>
              ))}
            </select>
          </label>
          <label className="block">
            <span className="text-xs font-semibold text-slate-300">Issue Date</span>
            <input type="date" className="bca-input mt-1" value={issueDate} onChange={(e) => setIssueDate(e.target.value)} />
          </label>
        </div>
      </div>

      {/* Shiny Certificate Preview */}
      <div className="print-only-area flex justify-center">
        <div className="cert-frame rounded-2xl w-full max-w-4xl p-5 sm:p-8 text-center relative overflow-hidden">
          <div className="pointer-events-none absolute -top-24 -left-24 w-64 h-64 rounded-full bg-amber-400/15 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 -right-24 w-64 h-64 rounded-full bg-cyan-400/15 blur-3xl" />

          <div className="relative z-10 flex flex-col items-center">
            <div className="flex items-center gap-3 mb-2">
              <ImageWithFallback
                src={settings.logo}
                alt={settings.centerName}
                className="w-14 h-14 rounded-full object-cover border-2 border-amber-400 shadow-[0_0_24px_rgba(251,191,36,0.5)]"
                fallbackLabel="B"
              />
            </div>
            <p className="font-display font-bold tracking-widest text-sm sm:text-base text-cyan-300 uppercase">
              {settings.centerName}
            </p>
            <p className="text-xs sm:text-sm text-slate-300 mt-0.5 max-w-lg">{settings.address}</p>

            <div className="mt-3.5 inline-flex items-center gap-2 text-amber-300">
              <Award className="w-6 h-6" />
              <h3 className="font-display font-extrabold text-2xl sm:text-3xl tracking-wide text-amber-300">
                Certificate of Achievement
              </h3>
              <Award className="w-6 h-6" />
            </div>

            <p className="text-sm text-slate-200 mt-3.5">This is proudly presented to</p>
            <div className="mt-1.5 px-6 pb-1.5 border-b-2 border-amber-400/90">
              <span className="font-display font-extrabold text-3xl sm:text-4xl neon-gradient-text">
                {studentName || 'Student Name'}
              </span>
            </div>
            <p className="text-sm text-slate-300 mt-2">
              Son / Daughter of <strong className="text-white">{fatherName || 'Father Name'}</strong>
            </p>

            <p className="text-sm text-slate-200 mt-3.5">
              for successfully completing the professional program in
            </p>
            <p className="font-display font-bold text-xl sm:text-2xl text-pink-300 mt-0.5">
              {courseName}
            </p>

            <p className="text-xs text-slate-400 mt-2.5 font-mono tabular-nums" dir="ltr">
              Certificate No: {certNo} · Date: {issueDate}
            </p>

            <div className="mt-6 w-full flex flex-col sm:flex-row items-center justify-between gap-5 px-4 sm:px-10">
              <div className="w-52 border-t border-amber-400/70 pt-2 text-center">
                <p className="text-sm font-bold text-white">Director Signature</p>
                <p className="text-xs text-slate-300">{settings.centerName}</p>
              </div>
              <div className="w-20 h-20 rounded-full bg-gradient-to-br from-amber-300 via-yellow-500 to-orange-500 text-slate-950 flex flex-col items-center justify-center shadow-[0_0_25px_rgba(251,191,36,0.55)] border-2 border-white/60">
                <Award className="w-7 h-7" />
                <span className="text-[9px] font-extrabold uppercase tracking-wider">Verified</span>
              </div>
              <div className="w-52 border-t border-amber-400/70 pt-2 text-center">
                <p className="text-sm font-bold text-white">Official Contact</p>
                <p className="text-xs text-cyan-200 tabular-nums">{settings.whatsappNumber}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
