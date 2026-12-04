import { useEffect } from 'react';
import { X } from 'lucide-react';
import { ResilientImage } from './ResilientImage';

interface PhotoLightboxProps {
  src: string | null;
  caption: string;
  onClose: () => void;
}

export function PhotoLightbox({ src, caption, onClose }: PhotoLightboxProps) {
  useEffect(() => {
    if (!src) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [src, onClose]);

  if (!src) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="نمایش بزرگ تصویر"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8 bg-black/85 backdrop-blur-sm"
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="بستن تصویر"
        className="absolute top-5 left-5 w-11 h-11 rounded-full bg-white/15 hover:bg-white/25 text-[#FAF7F0] flex items-center justify-center transition-colors cursor-pointer"
      >
        <X className="w-5 h-5" />
      </button>

      <div
        onClick={(e) => e.stopPropagation()}
        className="max-w-3xl w-full flex flex-col items-center gap-4"
      >
        <div className="w-full max-h-[78vh] rounded-xl overflow-hidden shadow-2xl bg-[#1E4936]">
          <ResilientImage
            src={src}
            alt={caption}
            className="w-full h-full max-h-[78vh] object-contain"
          />
        </div>
        <p className="text-sm text-[#FAF7F0]/90 text-center leading-relaxed">{caption}</p>
      </div>
    </div>
  );
}
