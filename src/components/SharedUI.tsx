import React, { useState } from 'react';
import {
  LayoutGrid,
  Palette,
  Code2,
  Monitor,
  Smartphone,
  Video,
  Blocks,
  TrendingUp,
  Briefcase,
  BookOpen,
  X,
} from 'lucide-react';
import type { SocialLinks } from '../types';

export function CourseIcon({ name, className = 'w-7 h-7' }: { name: string; className?: string }) {
  switch (name) {
    case 'LayoutGrid':
      return <LayoutGrid className={className} />;
    case 'Palette':
      return <Palette className={className} />;
    case 'Code2':
      return <Code2 className={className} />;
    case 'Monitor':
      return <Monitor className={className} />;
    case 'Smartphone':
      return <Smartphone className={className} />;
    case 'Video':
      return <Video className={className} />;
    case 'Blocks':
      return <Blocks className={className} />;
    case 'TrendingUp':
      return <TrendingUp className={className} />;
    case 'Briefcase':
      return <Briefcase className={className} />;
    default:
      return <BookOpen className={className} />;
  }
}

export function ImageWithFallback({
  src,
  alt,
  className = '',
  fallbackLabel,
}: {
  src?: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
}) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-indigo-900/90 via-purple-900/80 to-slate-900 text-sky-200 select-none ${className}`}
        role="img"
        aria-label={alt}
      >
        <span className="font-display font-bold text-lg tracking-wide">
          {(fallbackLabel || alt || 'BCA').slice(0, 2).toUpperCase()}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}

export function SocialIconsRow({
  socialLinks,
  whatsappNumber,
  size = 'md',
}: {
  socialLinks: SocialLinks;
  whatsappNumber: string;
  size?: 'sm' | 'md';
}) {
  const box = size === 'sm' ? 'w-9 h-9 text-xs' : 'w-11 h-11 text-sm';
  const waDigits = whatsappNumber.replace(/\D/g, '') || '923258215250';
  const items = [
    {
      label: 'WhatsApp',
      href: `https://wa.me/${waDigits}`,
      bg: 'from-emerald-400 to-green-600 shadow-emerald-500/40',
      svg: (
        <svg viewBox="0 0 24 24" className="w-5 h-5 fill-white" aria-hidden="true">
          <path d="M20.52 3.48A11.86 11.86 0 0012.06 0C5.49 0 .14 5.34.14 11.92c0 2.1.55 4.15 1.59 5.95L0 24l6.3-1.65a11.9 11.9 0 005.75 1.47h.01c6.57 0 11.92-5.35 11.92-11.93 0-3.18-1.24-6.17-3.46-8.41zM12.06 21.8a9.86 9.86 0 01-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.87 9.87 0 01-1.51-5.25c0-5.45 4.43-9.89 9.89-9.89 2.64 0 5.12 1.03 6.99 2.9a9.83 9.83 0 012.9 6.99c0 5.45-4.44 9.88-9.9 9.88zm5.42-7.41c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.22 3.08c.15.2 2.1 3.21 5.09 4.5.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.69.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35z" />
        </svg>
      ),
    },
    {
      label: 'Facebook',
      href: socialLinks.facebook || 'https://facebook.com',
      bg: 'from-blue-500 to-blue-700 shadow-blue-500/40',
      svg: (
        <svg viewBox="0 0 24 24" className="w-5 h-5 fill-white" aria-hidden="true">
          <path d="M13.5 22v-8.2h2.8l.4-3.2h-3.2V8.5c0-.9.3-1.6 1.6-1.6h1.7V4c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.4H7.3v3.2h2.8V22h3.4z" />
        </svg>
      ),
    },
    {
      label: 'TikTok',
      href: socialLinks.tiktok || 'https://tiktok.com',
      bg: 'from-slate-800 via-cyan-600 to-rose-500 shadow-pink-500/30',
      svg: (
        <svg viewBox="0 0 24 24" className="w-5 h-5 fill-white" aria-hidden="true">
          <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-5.2 1.74 2.89 2.89 0 012.31-4.64c.29 0 .57.04.84.11V9.36a6.34 6.34 0 00-.84-.06A6.33 6.33 0 003 15.63 6.34 6.34 0 009.34 22a6.34 6.34 0 006.34-6.34V8.81a8.26 8.26 0 004.76 1.5V6.86a4.85 4.85 0 01-.85-.17z" />
        </svg>
      ),
    },
    {
      label: 'Instagram',
      href: socialLinks.instagram || 'https://instagram.com',
      bg: 'from-amber-400 via-pink-500 to-purple-600 shadow-pink-500/40',
      svg: (
        <svg viewBox="0 0 24 24" className="w-5 h-5 fill-white" aria-hidden="true">
          <path d="M12 2.2c3.2 0 3.58.01 4.85.07 1.17.05 1.8.25 2.22.41.56.22.96.48 1.38.9.42.42.68.82.9 1.38.16.42.36 1.05.41 2.22.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.05 1.17-.25 1.8-.41 2.22a3.7 3.7 0 01-.9 1.38c-.42.42-.82.68-1.38.9-.42.16-1.05.36-2.22.41-1.27.06-1.65.07-4.85.07s-3.58-.01-4.85-.07c-1.17-.05-1.8-.25-2.22-.41a3.7 3.7 0 01-1.38-.9 3.7 3.7 0 01-.9-1.38c-.16-.42-.36-1.05-.41-2.22C2.21 15.58 2.2 15.2 2.2 12s.01-3.58.07-4.85c.05-1.17.25-1.8.41-2.22.22-.56.48-.96.9-1.38.42-.42.82-.68 1.38-.9.42-.16 1.05-.36 2.22-.41C8.42 2.21 8.8 2.2 12 2.2zm0 1.8c-3.15 0-3.52.01-4.76.07-1.03.05-1.59.22-1.96.36-.49.19-.84.42-1.21.79-.37.37-.6.72-.79 1.21-.14.37-.31.93-.36 1.96C2.86 9.63 2.85 10 2.85 12s.01 2.37.07 3.61c.05 1.03.22 1.59.36 1.96.19.49.42.84.79 1.21.37.37.72.6 1.21.79.37.14.93.31 1.96.36 1.24.06 1.61.07 4.76.07s3.52-.01 4.76-.07c1.03-.05 1.59-.22 1.96-.36.49-.19.84-.42 1.21-.79.37-.37.6-.72.79-1.21.14-.37.31-.93.36-1.96.06-1.24.07-1.61.07-4.76s-.01-3.52-.07-4.76c-.05-1.03-.22-1.59-.36-1.96a3.3 3.3 0 00-.79-1.21 3.3 3.3 0 00-1.21-.79c-.37-.14-.93-.31-1.96-.36-1.24-.06-1.61-.07-4.76-.07zm0 3.05A4.95 4.95 0 1112 16.95 4.95 4.95 0 0112 7.05zm0 8.15a3.2 3.2 0 100-6.4 3.2 3.2 0 000 6.4zm6.3-8.35a1.16 1.16 0 11-2.32 0 1.16 1.16 0 012.32 0z" />
        </svg>
      ),
    },
    {
      label: 'YouTube',
      href: socialLinks.youtube || 'https://youtube.com',
      bg: 'from-red-500 to-rose-700 shadow-red-500/40',
      svg: (
        <svg viewBox="0 0 24 24" className="w-5 h-5 fill-white" aria-hidden="true">
          <path d="M23.5 6.2a3 3 0 00-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 00.5 6.2 31.2 31.2 0 000 12a31.2 31.2 0 00.5 5.8 3 3 0 002.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 002.1-2.1A31.2 31.2 0 0024 12a31.2 31.2 0 00-.5-5.8zM9.6 15.6V8.4l6.3 3.6-6.3 3.6z" />
        </svg>
      ),
    },
  ];

  return (
    <div className="flex flex-wrap items-center gap-2.5">
      {items.map((item) => (
        <a
          key={item.label}
          href={item.href}
          target="_blank"
          rel="noreferrer"
          aria-label={item.label}
          title={item.label}
          className={`${box} rounded-full bg-gradient-to-br ${item.bg} flex items-center justify-center shadow-lg transition-transform duration-150 hover:scale-110 active:scale-95`}
        >
          {item.svg}
        </a>
      ))}
    </div>
  );
}

export function SectionHeader({
  title,
  subtitle,
  action,
}: {
  title: string;
  subtitle?: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
      <div>
        <h2 className="text-2xl sm:text-3xl font-bold font-display neon-gradient-text tracking-tight">
          {title}
        </h2>
        {subtitle && <p className="text-sm sm:text-base text-slate-300 mt-1">{subtitle}</p>}
      </div>
      {action && <div className="flex flex-wrap items-center gap-2">{action}</div>}
    </div>
  );
}

export function Modal({
  open,
  title,
  onClose,
  children,
}: {
  open: boolean;
  title: string;
  onClose: () => void;
  children: React.ReactNode;
}) {
  if (!open) return null;
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm no-print"
      role="dialog"
      aria-modal="true"
      aria-label={title}
    >
      <div className="glass-panel-glow rounded-2xl w-full max-w-xl max-h-[90vh] flex flex-col overflow-hidden">
        <div className="flex items-center justify-between gap-3 px-5 py-4 border-b border-indigo-400/20">
          <h3 className="text-lg font-bold font-display text-white">{title}</h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="w-9 h-9 rounded-xl bg-slate-800/80 hover:bg-rose-500/80 text-slate-200 hover:text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        <div className="p-5 overflow-y-auto">{children}</div>
      </div>
    </div>
  );
}
