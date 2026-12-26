import React, { useState } from 'react';
import { Upload, Box } from 'lucide-react';
import { ImageWithFallback } from './SharedUI';

export function Tilt3DCard({
  imageSrc,
  title,
  uploadLabel,
  onUpload,
}: {
  imageSrc: string;
  title: string;
  uploadLabel: string;
  onUpload?: (file: File) => void;
}) {
  const [transform, setTransform] = useState('rotateX(0deg) rotateY(0deg) scale3d(1,1,1)');
  const [glare, setGlare] = useState({ x: 50, y: 50, opacity: 0 });

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const rx = (0.5 - py) * 18;
    const ry = (px - 0.5) * 18;
    setTransform(`rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) scale3d(1.03,1.03,1.03)`);
    setGlare({ x: px * 100, y: py * 100, opacity: 0.35 });
  };

  const handleLeave = () => {
    setTransform('rotateX(0deg) rotateY(0deg) scale3d(1,1,1)');
    setGlare({ x: 50, y: 50, opacity: 0 });
  };

  return (
    <div className="glass-panel-glow rounded-2xl p-4 flex flex-col gap-3">
      <div
        className="tilt-scene relative rounded-xl overflow-hidden cursor-pointer select-none"
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
      >
        <div className="tilt-card relative rounded-xl overflow-hidden aspect-[4/3] border border-cyan-400/40 shadow-[0_0_30px_rgba(6,182,212,0.28)]" style={{ transform }}>
          <ImageWithFallback
            src={imageSrc}
            alt={title}
            className="w-full h-full object-cover"
            fallbackLabel="3D"
          />
          <div
            className="pointer-events-none absolute inset-0 transition-opacity duration-200"
            style={{
              opacity: glare.opacity,
              background: `radial-gradient(circle at ${glare.x}% ${glare.y}%, rgba(255,255,255,0.65), transparent 55%)`,
            }}
          />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#06091a]/90 via-[#06091a]/40 to-transparent" />
          <div className="pointer-events-none absolute top-2.5 right-2.5 w-10 h-10 rounded-xl bg-cyan-500/25 border border-cyan-300/60 backdrop-blur-md flex items-center justify-center shadow-[0_0_18px_rgba(34,211,238,0.5)]">
            <Box className="w-5 h-5 text-cyan-200" />
          </div>
          <div className="pointer-events-none absolute bottom-2.5 left-3 right-3 flex items-center justify-between">
            <span className="font-display font-bold text-sm text-white drop-shadow">{title}</span>
            <span className="text-[11px] font-semibold text-cyan-200">3D View</span>
          </div>
        </div>
      </div>

      {onUpload && (
        <label className="cursor-pointer w-full inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold text-white shiny-btn-cyan transition-transform active:scale-95">
          <Upload className="w-4 h-4 shrink-0" />
          <span>{uploadLabel}</span>
          <input
            type="file"
            accept="image/*"
            className="sr-only"
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) onUpload(file);
              e.target.value = '';
            }}
          />
        </label>
      )}
    </div>
  );
}
