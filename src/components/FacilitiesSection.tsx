import { Wifi, Wind, Zap, Users, Sparkles, Package, Shield, Flame } from 'lucide-react';
import { PROPERTY_CONFIG } from '../config/propertyConfig';

const FACILITY_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  wifi: Wifi,
  ac: Wind,
  'power-backup': Zap,
  caretaker: Users,
  housekeeping: Sparkles,
  luggage: Package,
  cctv: Shield,
  'fire-safety': Flame,
};

const CATEGORY_COLOR: Record<string, string> = {
  Comfort: 'bg-blue-50 text-blue-700 border-blue-100',
  Operations: 'bg-orange-50 text-[#E8450A] border-orange-100',
  Safety: 'bg-green-50 text-green-700 border-green-100',
};

export function FacilitiesSection() {
  const { facilities } = PROPERTY_CONFIG;

  return (
    <section id="facilities" className="bg-[#F8FAFC] py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 border-b border-[#E2E8F0] pb-8 md:flex-row md:items-end">
          <div>
            <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-[#E8450A]/10 px-3 py-1">
              <span className="text-xs font-semibold text-[#E8450A] uppercase tracking-wide">Amenities</span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-700 leading-tight text-[#111827]">
              What's Included
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#64748B]">
            All facilities below are available to guests. Confirm specific requests like early check-in or parking directly on WhatsApp.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {facilities.map((facility) => {
            const Icon = FACILITY_ICONS[facility.id] ?? Sparkles;
            const catClass = CATEGORY_COLOR[facility.category] ?? 'bg-slate-50 text-slate-700 border-slate-100';

            return (
              <div
                key={facility.id}
                className="flex flex-col rounded-2xl border border-[#E2E8F0] bg-white p-5 hover:border-[#E8450A]/30 hover:shadow-sm transition-all"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#111827] text-white">
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className={`rounded-full border px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide ${catClass}`}>
                    {facility.category}
                  </span>
                </div>
                <h3 className="font-display text-base font-700 text-[#111827]">
                  {facility.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#64748B] flex-1">
                  {facility.detail}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
