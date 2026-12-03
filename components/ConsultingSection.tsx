'use client';

import { ArrowRight } from 'lucide-react';
import { CONSULTING_SERVICES } from '@/lib/portfolio-data';

interface ConsultingSectionProps {
  onSelectServiceArea: (area: string) => void;
}

export default function ConsultingSection({
  onSelectServiceArea,
}: ConsultingSectionProps) {
  return (
    <section id="servicios" className="py-16 lg:py-24 bg-[#0B1524] text-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-12 border-b border-slate-800">
          <div className="max-w-2xl">
            <p className="text-xs sm:text-sm font-semibold text-emerald-400 tracking-wide">
              Asesoramiento integral
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white mt-2 text-balance">
              Servicios de consultoría e ingeniería
            </h2>
          </div>
          <p className="text-sm sm:text-base text-slate-300 max-w-md leading-relaxed">
            Soporte técnico directo a estudios de arquitectura, empresas
            constructoras, instaladores matriculados y desarrolladores
            inmobiliarios.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 divide-y sm:divide-y-0 gap-x-10 gap-y-10 pt-12">
          {CONSULTING_SERVICES.map((service) => (
            <div
              key={service.number}
              className="pt-6 sm:pt-0 sm:border-t sm:border-slate-800/90 sm:pt-7 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-baseline gap-3">
                  <span className="font-mono tabular-nums text-xs font-medium text-emerald-400">
                    {service.number}.
                  </span>
                  <h3 className="font-display text-xl font-bold text-white tracking-wide">
                    {service.title}
                  </h3>
                </div>
                <p className="text-sm text-slate-300 leading-relaxed mt-3">
                  {service.description}
                </p>
              </div>

              <div className="mt-5">
                <button
                  type="button"
                  onClick={() => onSelectServiceArea(service.inquiryArea)}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-200 hover:text-emerald-300 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 rounded-sm py-1"
                >
                  <span>Solicitar asesoramiento</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
