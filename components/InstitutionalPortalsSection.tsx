import { ArrowUpRight } from 'lucide-react';
import { INSTITUTIONAL_PORTALS } from '@/lib/portfolio-data';

export default function InstitutionalPortalsSection() {
  return (
    <section
      id="portales"
      className="py-12 lg:py-16 bg-[#F1F4F7] border-b border-slate-200/90"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-8">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-950">
              Accesos directos para colegas
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              Portales oficiales de consulta habitual en la Provincia de Córdoba
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5">
          {INSTITUTIONAL_PORTALS.map((portal) => (
            <a
              key={portal.url}
              href={portal.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group p-4 rounded-xl bg-white border border-slate-200/90 hover:border-[#164273] transition-colors flex items-start justify-between gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#164273]"
            >
              <div className="min-w-0">
                <div className="text-sm font-semibold text-slate-900 group-hover:text-[#164273] transition-colors leading-snug">
                  {portal.name}
                </div>
                <div className="text-xs text-slate-500 mt-1">
                  {portal.shortNote}
                </div>
              </div>
              <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-[#164273] shrink-0 mt-0.5 transition-colors" />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
