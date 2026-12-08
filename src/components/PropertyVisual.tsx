import { useState } from 'react';

export type VisualVariant =
  | 'hero'
  | 'lounge'
  | 'deluxe'
  | 'dormitory'
  | 'reception'
  | 'corridor'
  | 'exterior';

interface PropertyVisualProps {
  src: string;
  alt: string;
  variant?: VisualVariant;
  className?: string;
  imgClassName?: string;
  label?: string;
}

function ArchitecturalFallback({
  variant,
  label,
}: {
  variant: VisualVariant;
  label?: string;
}) {
  if (variant === 'hero') {
    return (
      <div
        className="relative h-full w-full overflow-hidden bg-[#0D1E1A]"
        aria-hidden="true"
      >
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_74%_44%,rgba(229,186,115,0.28),transparent_54%),radial-gradient(ellipse_at_22%_28%,rgba(16,66,56,0.72),transparent_58%),linear-gradient(180deg,#0A1916_0%,#0F2822_55%,#091613_100%)]" />
        <div className="absolute inset-x-0 top-1/2 h-px bg-gradient-to-r from-transparent via-[#E5BA73]/25 to-transparent" />
        <div className="absolute inset-y-0 left-1/3 w-px bg-gradient-to-b from-transparent via-[#E5BA73]/15 to-transparent" />
        <div className="absolute inset-y-0 right-1/3 w-px bg-gradient-to-b from-transparent via-[#E5BA73]/15 to-transparent" />
      </div>
    );
  }

  const palettes: Record<Exclude<VisualVariant, 'hero'>, string> = {
    lounge: 'from-[#142D27] via-[#0F241F] to-[#0A1815]',
    deluxe: 'from-[#EAE3D5] via-[#DED5C3] to-[#D1C6B0]',
    dormitory: 'from-[#E4DFD4] via-[#D8D1C2] to-[#C8C0AF]',
    reception: 'from-[#16332C] via-[#102620] to-[#0B1915]',
    corridor: 'from-[#EAE3D5] via-[#DCD4C4] to-[#CEC4B2]',
    exterior: 'from-[#1E2724] via-[#151D1A] to-[#0E1412]',
  };

  const isDark = variant === 'lounge' || variant === 'reception' || variant === 'exterior';
  const strokeColor = isDark ? 'rgba(229,186,115,0.28)' : 'rgba(28,25,23,0.16)';
  const textColor = isDark ? 'text-[#E7E0D2]' : 'text-[#443F38]';

  return (
    <div
      className={`relative flex h-full w-full flex-col justify-end overflow-hidden bg-gradient-to-br ${palettes[variant]} p-4`}
    >
      <div
        className="pointer-events-none absolute inset-3 border"
        style={{ borderColor: strokeColor }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 opacity-25"
        style={{
          backgroundImage:
            'radial-gradient(circle at 78% 24%, rgba(229,186,115,0.28), transparent 48%)',
        }}
        aria-hidden="true"
      />
      {label && (
        <div className={`relative z-10 px-2 pb-1 font-display text-base italic ${textColor}`}>
          {label}
        </div>
      )}
    </div>
  );
}

export function PropertyVisual({
  src,
  alt,
  variant = 'lounge',
  className = '',
  imgClassName = 'h-full w-full object-cover',
  label,
}: PropertyVisualProps) {
  const [hasError, setHasError] = useState(false);

  return (
    <div className={`relative overflow-hidden ${className}`}>
      {!hasError && src ? (
        <img
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          loading={variant === 'hero' ? 'eager' : 'lazy'}
          onError={() => setHasError(true)}
          className={imgClassName}
        />
      ) : (
        <ArchitecturalFallback variant={variant} label={label} />
      )}
    </div>
  );
}
