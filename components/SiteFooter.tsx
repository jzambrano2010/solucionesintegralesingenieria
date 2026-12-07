import { PROFESSIONAL_INFO } from '@/lib/portfolio-data';

export default function SiteFooter() {
  return (
    <footer className="bg-slate-950 text-slate-400 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs sm:text-sm">
        <div className="space-y-1">
          <p className="text-slate-100 font-semibold">
            {PROFESSIONAL_INFO.firmName} · {PROFESSIONAL_INFO.fullName} (
            {PROFESSIONAL_INFO.credentials} ·{' '}
            <span className="font-mono tabular-nums">
              {PROFESSIONAL_INFO.registration}
            </span>
            )
          </p>
          <p className="text-slate-400">
            {PROFESSIONAL_INFO.council} · {PROFESSIONAL_INFO.region}
          </p>
        </div>

        <p className="text-slate-400">
          Elaborado junto a{' '}
          <a
            href={PROFESSIONAL_INFO.partnerUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-emerald-400 hover:text-emerald-300 hover:underline font-medium transition-colors"
          >
            {PROFESSIONAL_INFO.partnerName}
          </a>{' '}
          · Impresiones gráficas y 3D
        </p>
      </div>
    </footer>
  );
}
