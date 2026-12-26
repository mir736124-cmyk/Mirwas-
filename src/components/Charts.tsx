export function AttendanceDonutChart({
  title,
  present,
  absent,
  leave,
  percentage,
}: {
  title: string;
  present: number;
  absent: number;
  leave: number;
  percentage: number;
}) {
  const total = Math.max(1, present + absent + leave);
  const r = 48;
  const c = 2 * Math.PI * r;
  const presentLen = (present / total) * c;
  const leaveLen = (leave / total) * c;
  const absentLen = (absent / total) * c;

  return (
    <div className="glass-panel rounded-2xl p-5 flex flex-col justify-between h-full">
      <div className="flex items-center justify-between mb-3">
        <h3 className="font-display font-bold text-white text-base">{title}</h3>
        <span className="text-xs text-slate-300 tabular-nums">{present + absent + leave} total</span>
      </div>
      <div className="flex items-center justify-center my-1">
        <div className="relative w-36 h-36 flex items-center justify-center">
          <svg viewBox="0 0 120 120" className="w-full h-full -rotate-90 drop-shadow-[0_0_12px_rgba(34,211,238,0.35)]">
            <circle cx="60" cy="60" r={r} fill="none" stroke="rgba(148,163,184,0.16)" strokeWidth="14" />
            <circle
              cx="60"
              cy="60"
              r={r}
              fill="none"
              stroke="url(#gradPresent)"
              strokeWidth="14"
              strokeDasharray={`${presentLen} ${c}`}
              strokeLinecap="round"
            />
            <circle
              cx="60"
              cy="60"
              r={r}
              fill="none"
              stroke="#fbbf24"
              strokeWidth="14"
              strokeDasharray={`${leaveLen} ${c}`}
              strokeDashoffset={-presentLen}
              strokeLinecap="round"
            />
            <circle
              cx="60"
              cy="60"
              r={r}
              fill="none"
              stroke="#f43f5e"
              strokeWidth="14"
              strokeDasharray={`${absentLen} ${c}`}
              strokeDashoffset={-(presentLen + leaveLen)}
              strokeLinecap="round"
            />
            <defs>
              <linearGradient id="gradPresent" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#22d3ee" />
                <stop offset="50%" stopColor="#10b981" />
                <stop offset="100%" stopColor="#6366f1" />
              </linearGradient>
            </defs>
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-3xl font-display font-extrabold text-white tabular-nums">{percentage}%</span>
            <span className="text-[11px] text-cyan-200 font-medium">Present</span>
          </div>
        </div>
      </div>
      <div className="flex items-center justify-between gap-2 text-xs text-slate-300 mt-2 tabular-nums">
        <span className="text-emerald-300 font-semibold">Present: {present}</span>
        <span className="text-amber-300 font-semibold">Leave: {leave}</span>
        <span className="text-rose-300 font-semibold">Absent: {absent}</span>
      </div>
    </div>
  );
}

export function PerformanceBarChart({ title }: { title: string }) {
  const bars = [
    { label: 'Jan', value: 56, grad: 'from-cyan-400 to-blue-600' },
    { label: 'Feb', value: 68, grad: 'from-blue-500 to-violet-600' },
    { label: 'Mar', value: 78, grad: 'from-purple-500 to-fuchsia-600' },
    { label: 'Apr', value: 86, grad: 'from-pink-500 to-rose-500' },
    { label: 'May', value: 74, grad: 'from-orange-400 to-amber-500' },
    { label: 'Jun', value: 94, grad: 'from-emerald-400 to-cyan-500' },
  ];

  return (
    <div className="glass-panel rounded-2xl p-5 flex flex-col justify-between h-full">
      <div className="flex items-center justify-between mb-3">
        <h3 className="font-display font-bold text-white text-base">{title}</h3>
        <span className="text-xs text-amber-300 font-semibold">2026 Growth</span>
      </div>
      <div className="h-36 flex items-end justify-between gap-2.5 pt-3 border-b border-indigo-400/20 px-1">
        {bars.map((b) => (
          <div key={b.label} className="flex-1 flex flex-col items-center justify-end h-full group">
            <span className="text-[10px] text-slate-300 tabular-nums mb-1 opacity-80 group-hover:opacity-100">
              {b.value}%
            </span>
            <div
              className={`w-full max-w-[30px] rounded-t-lg bg-gradient-to-t ${b.grad} shadow-[0_0_16px_rgba(139,92,246,0.3)] transition-transform duration-200 origin-bottom group-hover:scale-y-105`}
              style={{ height: `${b.value}%` }}
            />
          </div>
        ))}
      </div>
      <div className="flex items-center justify-between gap-2.5 pt-2 px-1">
        {bars.map((b) => (
          <span key={b.label} className="flex-1 text-center text-[11px] text-slate-400 font-medium">
            {b.label}
          </span>
        ))}
      </div>
    </div>
  );
}
