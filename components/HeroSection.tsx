'use client';

import Image from 'next/image';
import { motion } from 'motion/react';
import { ArrowDownRight, ArrowUpRight, Maximize2 } from 'lucide-react';
import { PROFESSIONAL_INFO, PROJECT_PHOTOS } from '@/lib/portfolio-data';

interface HeroSectionProps {
  onOpenFeaturedPhoto: (photoId: string) => void;
}

export default function HeroSection({ onOpenFeaturedPhoto }: HeroSectionProps) {
  const featured = PROJECT_PHOTOS[0];

  return (
    <section id="inicio" className="bg-white border-b border-slate-200/90">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-12 lg:pt-14 lg:pb-16">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left column: typographic hierarchy */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 flex flex-col justify-between py-1"
          >
            <div className="space-y-6">
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs sm:text-sm font-medium text-slate-600">
                <span className="text-[#164273] font-semibold">
                  {PROFESSIONAL_INFO.firmName}
                </span>
                <span aria-hidden="true" className="text-slate-300">
                  ·
                </span>
                <span>{PROFESSIONAL_INFO.credentials}</span>
                <span aria-hidden="true" className="text-slate-300">
                  ·
                </span>
                <span className="font-mono tabular-nums text-slate-900 font-medium">
                  {PROFESSIONAL_INFO.registration}
                </span>
              </div>

              <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.35rem] font-bold tracking-tight leading-[1.06] text-slate-950 text-balance">
                Ingeniería civil, ambiental e innovación digital
              </h1>

              <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
                Consultoría técnica especializada en cálculos estructurales,
                gestión ambiental, instalaciones, cómputos métricos y
                presupuestos de obra. Desarrollo de herramientas digitales con
                Inteligencia Artificial para colegas, arquitectos, instaladores
                y desarrollistas.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href="#proyectos"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#164273] hover:bg-[#0F2F54] text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#164273]"
                >
                  <span>Explorar proyectos</span>
                  <ArrowDownRight className="w-4 h-4" />
                </a>

                <a
                  href="#aplicaciones"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-lg border border-slate-300 bg-white hover:border-slate-400 hover:bg-slate-50 text-slate-900 text-sm font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-slate-400"
                >
                  <span>Apps de cálculo</span>
                </a>

                <a
                  href={`${PROFESSIONAL_INFO.whatsappBase}?text=${encodeURIComponent(
                    'Hola Ing. Julio Zambrano, me comunico desde su página web por una consulta técnica.'
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-3 text-sm font-semibold text-[#0F6B4F] hover:text-[#0A4D38] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F6B4F] rounded-lg"
                >
                  <span>WhatsApp {PROFESSIONAL_INFO.phoneDisplay}</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </div>

            <div className="pt-8 mt-8 border-t border-slate-200/80 flex flex-wrap items-center justify-between gap-3 text-xs sm:text-sm text-slate-500">
              <span>{PROFESSIONAL_INFO.council}</span>
              <span>{PROFESSIONAL_INFO.region}</span>
            </div>
          </motion.div>

          {/* Right column: full-height featured engineering site photograph */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            <button
              type="button"
              onClick={() => onOpenFeaturedPhoto(featured.id)}
              aria-label={`Ampliar fotografía: ${featured.title}`}
              className="group relative block w-full min-h-[320px] sm:min-h-[420px] lg:h-full rounded-2xl overflow-hidden bg-slate-900 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#164273]"
            >
              <Image
                src={featured.src}
                alt={featured.alt}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                referrerPolicy="no-referrer"
                className="object-cover object-center group-hover:scale-[1.03] transition-transform duration-500 ease-out"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/20 to-transparent" />

              <span className="absolute top-4 right-4 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-950/70 text-white text-xs font-medium backdrop-blur-sm opacity-90 group-hover:opacity-100 transition-opacity">
                <Maximize2 className="w-3.5 h-3.5" />
                <span>Ampliar</span>
              </span>

              <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6 text-white">
                <div className="flex items-center gap-2 text-xs text-slate-200 font-medium">
                  <span>{featured.categoryLabel}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono tabular-nums">{featured.year}</span>
                </div>
                <p className="font-display text-lg sm:text-xl font-bold mt-1 leading-snug">
                  {featured.title}
                </p>
                <p className="text-xs sm:text-sm text-slate-300 mt-1 line-clamp-2">
                  {featured.subtitle}
                </p>
              </div>
            </button>
          </motion.div>
        </div>

        {/* Full-width 4-column credibility strip below the split */}
        <div className="mt-10 pt-8 border-t border-slate-200 grid grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-6">
          <div>
            <div className="font-mono tabular-nums text-2xl sm:text-3xl font-medium text-slate-950">
              MP 4097
            </div>
            <p className="text-xs sm:text-sm text-slate-600 mt-1">
              Matrícula profesional activa · CIC Córdoba
            </p>
          </div>
          <div>
            <div className="font-mono tabular-nums text-2xl sm:text-3xl font-medium text-slate-950">
              {PROJECT_PHOTOS.length}
            </div>
            <p className="text-xs sm:text-sm text-slate-600 mt-1">
              Registros fotográficos de obras industriales y eólicas
            </p>
          </div>
          <div>
            <div className="font-mono tabular-nums text-2xl sm:text-3xl font-medium text-slate-950">
              5
            </div>
            <p className="text-xs sm:text-sm text-slate-600 mt-1">
              Aplicaciones web propias de cálculo y gestión
            </p>
          </div>
          <div>
            <div className="font-mono tabular-nums text-2xl sm:text-3xl font-medium text-slate-950">
              Regional 9
            </div>
            <p className="text-xs sm:text-sm text-slate-600 mt-1">
              Asesoramiento civil y ambiental en Córdoba
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
