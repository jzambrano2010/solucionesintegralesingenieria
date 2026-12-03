'use client';

import { useEffect, useMemo, useState } from 'react';
import Image from 'next/image';
import { AnimatePresence, motion } from 'motion/react';
import {
  ChevronLeft,
  ChevronRight,
  Columns3,
  LayoutGrid,
  MapPin,
  Maximize2,
  X,
  ArrowRight,
} from 'lucide-react';
import {
  GALLERY_CATEGORIES,
  PROJECT_PHOTOS,
  type ProjectCategory,
  type ProjectPhoto,
} from '@/lib/portfolio-data';

interface ProjectGalleryProps {
  selectedPhotoId: string | null;
  onSelectPhoto: (photoId: string | null) => void;
  onInquireAboutProject: (area: string, projectTitle: string) => void;
}

export default function ProjectGallery({
  selectedPhotoId,
  onSelectPhoto,
  onInquireAboutProject,
}: ProjectGalleryProps) {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('todos');
  const [viewMode, setViewMode] = useState<'bento' | 'grid'>('bento');

  const filteredPhotos = useMemo(() => {
    if (activeCategory === 'todos') return PROJECT_PHOTOS;
    return PROJECT_PHOTOS.filter((photo) => photo.category === activeCategory);
  }, [activeCategory]);

  const categoryCounts = useMemo(() => {
    const counts: Record<ProjectCategory, number> = {
      todos: PROJECT_PHOTOS.length,
      'energia-eolica': 0,
      'hormigon-armado': 0,
      'montaje-industrial': 0,
    };
    for (const p of PROJECT_PHOTOS) {
      counts[p.category] += 1;
    }
    return counts;
  }, []);

  // Determine the lightbox list: if the selected photo belongs to the current filter,
  // navigate within the filtered list; otherwise fall back to all photos.
  const lightboxList = useMemo(() => {
    if (!selectedPhotoId) return filteredPhotos;
    const inFiltered = filteredPhotos.some((p) => p.id === selectedPhotoId);
    return inFiltered ? filteredPhotos : PROJECT_PHOTOS;
  }, [filteredPhotos, selectedPhotoId]);

  const activeIndex = useMemo(() => {
    if (!selectedPhotoId) return -1;
    return lightboxList.findIndex((p) => p.id === selectedPhotoId);
  }, [lightboxList, selectedPhotoId]);

  const activePhoto: ProjectPhoto | null =
    activeIndex >= 0 ? lightboxList[activeIndex] : null;

  const goPrev = () => {
    if (lightboxList.length === 0 || activeIndex < 0) return;
    const prevIdx = (activeIndex - 1 + lightboxList.length) % lightboxList.length;
    onSelectPhoto(lightboxList[prevIdx].id);
  };

  const goNext = () => {
    if (lightboxList.length === 0 || activeIndex < 0) return;
    const nextIdx = (activeIndex + 1) % lightboxList.length;
    onSelectPhoto(lightboxList[nextIdx].id);
  };

  // Keyboard navigation and body scroll lock when lightbox is open
  useEffect(() => {
    if (!selectedPhotoId) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onSelectPhoto(null);
      } else if (event.key === 'ArrowLeft') {
        const idx = lightboxList.findIndex((p) => p.id === selectedPhotoId);
        if (idx >= 0) {
          const prevIdx = (idx - 1 + lightboxList.length) % lightboxList.length;
          onSelectPhoto(lightboxList[prevIdx].id);
        }
      } else if (event.key === 'ArrowRight') {
        const idx = lightboxList.findIndex((p) => p.id === selectedPhotoId);
        if (idx >= 0) {
          const nextIdx = (idx + 1) % lightboxList.length;
          onSelectPhoto(lightboxList[nextIdx].id);
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedPhotoId, lightboxList, onSelectPhoto]);

  const useBentoLayout = viewMode === 'bento' && activeCategory === 'todos';

  return (
    <section
      id="proyectos"
      className="py-16 lg:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
    >
      {/* Section Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
        <div className="max-w-2xl">
          <p className="text-xs sm:text-sm font-semibold text-[#164273]">
            Registro fotográfico en obra · Infraestructura civil e industrial
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-950 mt-2 text-balance">
            Galería de proyectos en los que participé
          </h2>
          <p className="text-sm sm:text-base text-slate-600 mt-3 leading-relaxed">
            Selección de registros propios en frentes de obra pesada: fundaciones
            especiales para parques eólicos, estructuras monumentales de hormigón
            armado, montaje de equipos industriales y maniobras de izaje con
            grúas de gran porte.
          </p>
        </div>

        {/* Layout view toggle */}
        <div className="flex items-center gap-1 p-1 bg-slate-200/70 rounded-lg self-start lg:self-end shrink-0">
          <button
            type="button"
            onClick={() => setViewMode('bento')}
            aria-pressed={viewMode === 'bento'}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              viewMode === 'bento'
                ? 'bg-white text-slate-950 shadow-xs'
                : 'text-slate-600 hover:text-slate-950'
            }`}
          >
            <Columns3 className="w-3.5 h-3.5" />
            <span>Mosaico</span>
          </button>
          <button
            type="button"
            onClick={() => setViewMode('grid')}
            aria-pressed={viewMode === 'grid'}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              viewMode === 'grid'
                ? 'bg-white text-slate-950 shadow-xs'
                : 'text-slate-600 hover:text-slate-950'
            }`}
          >
            <LayoutGrid className="w-3.5 h-3.5" />
            <span>Cuadrícula</span>
          </button>
        </div>
      </div>

      {/* Category Filter Bar */}
      <div
        role="tablist"
        aria-label="Filtrar proyectos por disciplina"
        className="flex items-center gap-1.5 p-1 bg-slate-200/65 rounded-xl overflow-x-auto mb-8 w-full sm:w-fit"
      >
        {GALLERY_CATEGORIES.map((category) => {
          const isActive = activeCategory === category.id;
          return (
            <button
              key={category.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveCategory(category.id)}
              className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#164273] ${
                isActive
                  ? 'bg-white text-slate-950 shadow-xs'
                  : 'text-slate-600 hover:text-slate-950'
              }`}
            >
              <span>{category.label}</span>
              <span className="ml-1.5 font-mono tabular-nums text-[11px] text-slate-500">
                {categoryCounts[category.id]}
              </span>
            </button>
          );
        })}
      </div>

      {/* Gallery Grid */}
      <div
        className={
          useBentoLayout
            ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-5'
            : 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6'
        }
      >
        {filteredPhotos.map((photo, index) => {
          const heightClass = useBentoLayout
            ? index < 2
              ? 'h-[340px] sm:h-[400px] lg:h-[470px]'
              : index < 4
                ? 'h-[280px] sm:h-[310px]'
                : 'h-[260px] sm:h-[280px]'
            : 'aspect-[4/3]';

          return (
            <motion.article
              key={photo.id}
              layout
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className={useBentoLayout ? photo.bentoSpan : ''}
            >
              <button
                type="button"
                onClick={() => onSelectPhoto(photo.id)}
                aria-label={`Ver detalle del proyecto: ${photo.title}`}
                className={`group relative block w-full ${heightClass} rounded-2xl overflow-hidden bg-slate-900 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#164273]`}
              >
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  sizes={
                    useBentoLayout && index === 0
                      ? '(max-width: 1024px) 100vw, 58vw'
                      : '(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw'
                  }
                  referrerPolicy="no-referrer"
                  className="object-cover object-center group-hover:scale-[1.04] transition-transform duration-500 ease-out"
                />

                {/* Measured bottom contrast scrim */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/30 to-transparent opacity-90 group-hover:opacity-100 transition-opacity duration-200" />

                {/* Expand indicator */}
                <span className="absolute top-3.5 right-3.5 inline-flex items-center justify-center w-9 h-9 rounded-lg bg-slate-950/65 text-white backdrop-blur-sm opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-200">
                  <Maximize2 className="w-4 h-4" />
                </span>

                {/* Unboxed metadata and caption */}
                <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                  <div className="flex items-center gap-2 text-xs text-slate-200 font-medium">
                    <span>{photo.categoryLabel}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums">{photo.year}</span>
                  </div>
                  <h3 className="font-display text-lg sm:text-xl font-bold mt-1 leading-snug">
                    {photo.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-300 mt-1 line-clamp-2">
                    {photo.subtitle}
                  </p>
                </div>
              </button>
            </motion.article>
          );
        })}
      </div>

      {/* Fullscreen Lightbox Modal */}
      <AnimatePresence>
        {activePhoto && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`Visor de proyecto: ${activePhoto.title}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="fixed inset-0 z-50 bg-slate-950/95 backdrop-blur-md flex flex-col"
            onClick={() => onSelectPhoto(null)}
          >
            {/* Top Lightbox Bar */}
            <div
              className="flex items-center justify-between gap-4 px-4 sm:px-6 h-16 border-b border-slate-800/90 text-slate-200 shrink-0"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center gap-3 text-xs sm:text-sm min-w-0">
                <span className="font-mono tabular-nums text-white font-medium shrink-0">
                  {String(activeIndex + 1).padStart(2, '0')} /{' '}
                  {String(lightboxList.length).padStart(2, '0')}
                </span>
                <span aria-hidden="true" className="text-slate-600">
                  ·
                </span>
                <span className="truncate text-slate-300">
                  {activePhoto.categoryLabel}
                </span>
                <span
                  aria-hidden="true"
                  className="hidden sm:inline text-slate-600"
                >
                  ·
                </span>
                <span className="hidden sm:inline text-slate-400 shrink-0">
                  {activePhoto.dateLabel}
                </span>
              </div>

              <button
                type="button"
                onClick={() => onSelectPhoto(null)}
                aria-label="Cerrar visor"
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs sm:text-sm font-medium text-slate-200 hover:bg-slate-800 hover:text-white transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <span>Cerrar</span>
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Main Lightbox Content */}
            <div
              className="flex-1 min-h-0 grid lg:grid-cols-12 overflow-y-auto lg:overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Photo Stage */}
              <div className="lg:col-span-8 relative flex items-center justify-center bg-[#06090F] min-h-[45vh] sm:min-h-[55vh] lg:min-h-0 p-4 sm:p-8">
                <div className="relative w-full h-full min-h-[300px] sm:min-h-[420px]">
                  <Image
                    key={activePhoto.id}
                    src={activePhoto.src}
                    alt={activePhoto.alt}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 68vw"
                    referrerPolicy="no-referrer"
                    className="object-contain"
                  />
                </div>

                {/* Prev / Next arrows */}
                <button
                  type="button"
                  onClick={goPrev}
                  aria-label="Fotografía anterior"
                  className="absolute left-3 sm:left-5 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-slate-900/80 hover:bg-slate-800 border border-slate-700/80 text-white flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={goNext}
                  aria-label="Siguiente fotografía"
                  className="absolute right-3 sm:right-5 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-slate-900/80 hover:bg-slate-800 border border-slate-700/80 text-white flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>

              {/* Technical Fiche Sidebar */}
              <div className="lg:col-span-4 border-t lg:border-t-0 lg:border-l border-slate-800 bg-slate-950 p-6 sm:p-8 flex flex-col justify-between lg:overflow-y-auto">
                <div className="space-y-6">
                  <div>
                    <div className="flex items-center gap-2 text-xs text-slate-400 font-medium">
                      <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                      <span>{activePhoto.location}</span>
                    </div>
                    <h3 className="font-display text-2xl sm:text-[1.65rem] font-bold text-white mt-2 leading-tight text-balance">
                      {activePhoto.title}
                    </h3>
                    <p className="text-sm text-slate-300 mt-3 leading-relaxed">
                      {activePhoto.description}
                    </p>
                  </div>

                  <div className="pt-5 border-t border-slate-800">
                    <h4 className="text-xs font-semibold text-slate-400 tracking-wide">
                      Alcance técnico del registro
                    </h4>
                    <ul className="mt-3 space-y-2.5 text-sm text-slate-200">
                      {activePhoto.technicalHighlights.map((item) => (
                        <li key={item} className="flex items-start gap-2.5">
                          <span
                            aria-hidden="true"
                            className="text-emerald-400 font-mono text-xs mt-1"
                          >
                            —
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="pt-6 mt-6 border-t border-slate-800">
                  <button
                    type="button"
                    onClick={() => {
                      const { inquiryArea, title } = activePhoto;
                      onSelectPhoto(null);
                      onInquireAboutProject(inquiryArea, title);
                    }}
                    className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-[#0F6B4F] hover:bg-[#0B523C] text-white text-sm font-semibold transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
                  >
                    <span>Consultar por proyecto similar</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Bottom Thumbnail Filmstrip */}
            <div
              className="px-4 sm:px-6 py-3 border-t border-slate-800/90 bg-slate-950 shrink-0"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-start sm:justify-center gap-2.5 overflow-x-auto pb-0.5">
                {lightboxList.map((thumb) => {
                  const isCurrent = thumb.id === activePhoto.id;
                  return (
                    <button
                      key={thumb.id}
                      type="button"
                      onClick={() => onSelectPhoto(thumb.id)}
                      aria-label={`Ir a: ${thumb.title}`}
                      className={`relative w-16 h-11 sm:w-20 sm:h-12 rounded-md overflow-hidden shrink-0 cursor-pointer transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white ${
                        isCurrent
                          ? 'ring-2 ring-white opacity-100'
                          : 'opacity-45 hover:opacity-80'
                      }`}
                    >
                      <Image
                        src={thumb.src}
                        alt={thumb.title}
                        fill
                        sizes="80px"
                        referrerPolicy="no-referrer"
                        className="object-cover"
                      />
                    </button>
                  );
                })}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
