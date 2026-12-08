import { ArrowLeft } from 'lucide-react';
import { PagePath } from '../routes';

interface PageHeaderProps {
  kicker: string;
  title: string;
  description: string;
  onNavigate: (path: PagePath) => void;
}

export function PageHeader({ kicker, title, description, onNavigate }: PageHeaderProps) {
  return (
    <div className="bg-[#0f0f0f] pt-16">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10 py-12 sm:py-16">
        <button
          type="button"
          onClick={() => onNavigate('/')}
          className="inline-flex items-center gap-1.5 text-xs text-white/35 hover:text-white/70 transition-colors cursor-pointer mb-8"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Home
        </button>
        <p className="text-xs font-600 text-[#E8450A] mb-2 uppercase tracking-widest">{kicker}</p>
        <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-800 text-white leading-tight">
          {title}
        </h1>
        <p className="mt-3 text-sm text-white/45 max-w-xl leading-relaxed">{description}</p>
      </div>
    </div>
  );
}
