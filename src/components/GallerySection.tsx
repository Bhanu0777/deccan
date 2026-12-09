import { useEffect, useState } from 'react';
import { Maximize2, X } from 'lucide-react';
import { GalleryItem, PROPERTY_CONFIG } from '../config/propertyConfig';
import { PropertyVisual } from './PropertyVisual';

type GalleryCategory = 'All' | 'Lounge & Common' | 'Rooms' | 'Facilities';

const GALLERY_TABS: GalleryCategory[] = ['All', 'Lounge & Common', 'Rooms', 'Facilities'];

export function GallerySection() {
  const { gallery } = PROPERTY_CONFIG;
  const [activeTab, setActiveTab] = useState<GalleryCategory>('All');
  const [lightboxItem, setLightboxItem] = useState<GalleryItem | null>(null);

  const filteredGallery =
    activeTab === 'All' ? gallery : gallery.filter((item) => item.category === activeTab);

  useEffect(() => {
    if (!lightboxItem) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxItem(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxItem]);

  return (
    <section id="gallery" className="bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 border-b border-[#E2E8F0] pb-8 md:flex-row md:items-end">
          <div>
            <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-[#E8450A]/10 px-3 py-1">
              <span className="text-xs font-semibold text-[#E8450A] uppercase tracking-wide">Gallery</span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-700 leading-tight text-[#111827]">
              Inside the Property
            </h2>
          </div>

          {/* Filter tabs */}
          <div
            role="tablist"
            aria-label="Filter gallery"
            className="flex items-center gap-1 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-1 overflow-x-auto scrollbar-none max-w-full"
          >
            {GALLERY_TABS.map((tab) => {
              const isActive = activeTab === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveTab(tab)}
                  className={`min-h-8 rounded-lg px-3 py-1.5 text-xs font-semibold transition-all whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111827] ${
                    isActive
                      ? 'bg-[#111827] text-white shadow-sm'
                      : 'text-[#64748B] hover:text-[#111827]'
                  }`}
                >
                  {tab}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filteredGallery.map((item) => (
            <figure
              key={item.id}
              className="group overflow-hidden rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] hover:border-[#E8450A]/30 hover:shadow-md transition-all"
            >
              <button
                type="button"
                onClick={() => setLightboxItem(item)}
                aria-label={`View ${item.title}`}
                className="relative block aspect-[4/3] w-full overflow-hidden bg-[#1E293B] text-left cursor-pointer"
              >
                <PropertyVisual
                  src={item.src}
                  alt={item.title}
                  variant={item.visualVariant}
                  className="h-full w-full transition-transform duration-300 group-hover:scale-[1.03]"
                  imgClassName="h-full w-full object-cover object-center"
                  label={item.title}
                />
                <span className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-lg bg-[#111827]/70 text-white opacity-0 transition-opacity group-hover:opacity-100">
                  <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
                {/* Category badge */}
                <span className="absolute left-3 top-3 rounded-full bg-[#111827]/70 px-2.5 py-1 text-[10px] font-semibold text-white backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity">
                  {item.category}
                </span>
              </button>
              <figcaption className="p-4">
                <p className="font-display text-sm font-700 text-[#111827]">{item.title}</p>
                <p className="mt-1 text-xs leading-relaxed text-[#64748B]">{item.caption}</p>
              </figcaption>
            </figure>
          ))}
        </div>


      </div>

      {/* Lightbox */}
      {lightboxItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightboxItem.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#111827]/90 p-4 backdrop-blur-sm"
          onClick={() => setLightboxItem(null)}
        >
          <div
            className="relative w-full max-w-3xl overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-[#F1F5F9] px-5 py-4">
              <div>
                <p className="text-xs font-semibold text-[#E8450A] uppercase tracking-wide">{lightboxItem.category}</p>
                <h3 className="font-display text-xl font-700 text-[#111827]">{lightboxItem.title}</h3>
              </div>
              <button
                type="button"
                onClick={() => setLightboxItem(null)}
                aria-label="Close preview"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#E2E8F0] text-[#64748B] transition-colors hover:bg-[#F1F5F9] cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
            <div className="aspect-[16/10] w-full bg-[#1E293B]">
              <PropertyVisual
                src={lightboxItem.src}
                alt={lightboxItem.title}
                variant={lightboxItem.visualVariant}
                className="h-full w-full"
                imgClassName="h-full w-full object-cover object-center"
                label={lightboxItem.title}
              />
            </div>
            <p className="px-5 py-4 text-sm leading-relaxed text-[#64748B]">{lightboxItem.caption}</p>
          </div>
        </div>
      )}
    </section>
  );
}
