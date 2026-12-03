import {
  ArrowUpRight,
  Building2,
  Layers,
  Map,
  Scale,
  Zap,
} from 'lucide-react';
import { ENGINEERING_APPS, type EngineeringApp } from '@/lib/portfolio-data';

function AppIcon({ icon }: { icon: EngineeringApp['icon'] }) {
  const iconClass = 'w-5 h-5 text-[#164273]';
  switch (icon) {
    case 'scale':
      return <Scale className={iconClass} />;
    case 'zap':
      return <Zap className={iconClass} />;
    case 'building':
      return <Building2 className={iconClass} />;
    case 'layers':
      return <Layers className={iconClass} />;
    case 'map':
      return <Map className={iconClass} />;
  }
}

export default function EngineeringAppsSection() {
  return (
    <section
      id="aplicaciones"
      className="py-16 lg:py-24 bg-white border-y border-slate-200/90"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12">
          <p className="text-xs sm:text-sm font-semibold text-[#0F6B4F]">
            Suite digital para la construcción
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-950 mt-2 text-balance">
            Aplicaciones y calculadoras profesionales
          </h2>
          <p className="text-sm sm:text-base text-slate-600 mt-3 leading-relaxed">
            Herramientas web desarrolladas para agilizar honorarios,
            presupuestos, cómputos métricos, informes catastrales e
            instalaciones certificadas. Cada aplicación incluye su propia guía
            de ayuda interna.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {ENGINEERING_APPS.map((app) => (
            <article
              key={app.id}
              className={`bg-[#F8F9FA] rounded-2xl border border-slate-200/90 p-6 sm:p-7 flex flex-col justify-between hover:border-slate-300 transition-colors ${
                app.featured ? 'md:col-span-2 lg:col-span-2' : ''
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-4 mb-5">
                  <div className="w-10 h-10 rounded-lg bg-white border border-slate-200 flex items-center justify-center shrink-0">
                    <AppIcon icon={app.icon} />
                  </div>
                  <span className="text-xs font-medium text-slate-500 text-right">
                    {app.kicker}
                  </span>
                </div>

                <h3 className="font-display text-xl font-bold text-slate-950 leading-snug">
                  {app.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed mt-2.5 max-w-2xl">
                  {app.description}
                </p>
              </div>

              <div className="pt-6 mt-6 border-t border-slate-200/80">
                <a
                  href={app.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#164273] ${
                    app.featured
                      ? 'bg-[#164273] hover:bg-[#0F2F54] text-white'
                      : 'bg-white hover:bg-slate-900 text-slate-900 hover:text-white border border-slate-300 hover:border-slate-900'
                  }`}
                >
                  <span>{app.ctaLabel}</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
