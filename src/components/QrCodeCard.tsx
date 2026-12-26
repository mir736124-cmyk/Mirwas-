import { useEffect, useState } from 'react';
import QRCode from 'qrcode';
import { MapPin, ExternalLink } from 'lucide-react';
import { buildMapsUrl } from '../utils/logic';

export function QrCodeCard({
  address,
  title,
  subtitle,
  directionsLabel,
  compact = false,
}: {
  address: string;
  title: string;
  subtitle: string;
  directionsLabel: string;
  compact?: boolean;
}) {
  const [dataUrl, setDataUrl] = useState('');
  const mapsUrl = buildMapsUrl(address);

  useEffect(() => {
    let active = true;
    QRCode.toDataURL(mapsUrl, {
      width: 240,
      margin: 2,
      color: {
        dark: '#090e26',
        light: '#ffffff',
      },
    })
      .then((url) => {
        if (active) setDataUrl(url);
      })
      .catch(() => {
        if (active) setDataUrl('');
      });
    return () => {
      active = false;
    };
  }, [mapsUrl]);

  return (
    <div className={`glass-panel-glow rounded-2xl ${compact ? 'p-4' : 'p-5'} flex flex-col items-center text-center`}>
      <div className="bg-white rounded-2xl p-2.5 shadow-[0_0_25px_rgba(56,189,248,0.35)]">
        {dataUrl ? (
          <img
            src={dataUrl}
            alt={`QR Code for ${address}`}
            className={compact ? 'w-32 h-32 block' : 'w-40 h-40 block'}
          />
        ) : (
          <div className={`${compact ? 'w-32 h-32' : 'w-40 h-40'} flex items-center justify-center text-slate-900 font-semibold text-xs`}>
            Generating QR...
          </div>
        )}
      </div>
      <div className="mt-3">
        <h3 className="font-display font-bold text-white text-base flex items-center justify-center gap-1.5">
          <MapPin className="w-4 h-4 text-cyan-300 shrink-0" />
          <span>{title}</span>
        </h3>
        <p className="text-xs text-slate-300 mt-1">{subtitle}</p>
        <p className="text-xs text-cyan-200/90 mt-1 line-clamp-2 max-w-[230px]">{address}</p>
      </div>
      <a
        href={mapsUrl}
        target="_blank"
        rel="noreferrer"
        className="mt-3 w-full inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold text-white shiny-btn-cyan transition-transform active:scale-95"
      >
        <span>{directionsLabel}</span>
        <ExternalLink className="w-4 h-4 shrink-0" />
      </a>
    </div>
  );
}
