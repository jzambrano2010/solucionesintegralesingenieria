'use client';

import { useMemo, useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Copy,
  HardHat,
  Instagram,
  Phone,
} from 'lucide-react';
import {
  CLIENT_PROFILES,
  INQUIRY_AREAS,
  PROFESSIONAL_INFO,
} from '@/lib/portfolio-data';

interface ContactSectionProps {
  selectedArea: string;
  onAreaChange: (area: string) => void;
  prefilledNote: string;
  onNoteChange: (note: string) => void;
}

export default function ContactSection({
  selectedArea,
  onAreaChange,
  prefilledNote,
  onNoteChange,
}: ContactSectionProps) {
  const [nombre, setNombre] = useState('');
  const [perfil, setPerfil] = useState(CLIENT_PROFILES[0]);
  const [copied, setCopied] = useState(false);
  const [validationError, setValidationError] = useState<string | null>(null);

  const formattedMessage = useMemo(() => {
    const cleanName = nombre.trim() || 'Consulta web';
    const cleanDetail = prefilledNote.trim() || 'Solicito asesoramiento técnico.';
    return `Hola Ing. Julio Zambrano, me contacto desde su web.\n*Nombre:* ${cleanName}\n*Perfil:* ${perfil}\n*Área:* ${selectedArea}\n*Consulta:* ${cleanDetail}`;
  }, [nombre, perfil, selectedArea, prefilledNote]);

  const whatsappHref = useMemo(() => {
    return `${PROFESSIONAL_INFO.whatsappBase}?text=${encodeURIComponent(
      formattedMessage
    )}`;
  }, [formattedMessage]);

  const isFormValid =
    nombre.trim().length >= 2 && prefilledNote.trim().length >= 5;

  const handleCopyMessage = async () => {
    if (!isFormValid) {
      setValidationError(
        'Completá tu nombre y una breve descripción de la consulta antes de enviar o copiar.'
      );
      return;
    }
    setValidationError(null);
    try {
      await navigator.clipboard.writeText(formattedMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      setValidationError(
        'No se pudo copiar automáticamente; podés usar el botón directo de WhatsApp.'
      );
    }
  };

  const handleWhatsappClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    if (!isFormValid) {
      event.preventDefault();
      setValidationError(
        'Completá tu nombre y una breve descripción de la consulta para abrir WhatsApp.'
      );
      return;
    }
    setValidationError(null);
  };

  return (
    <section
      id="contacto"
      className="py-16 lg:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
    >
      <div className="bg-white rounded-2xl border border-slate-200/90 overflow-hidden grid lg:grid-cols-12">
        {/* Left panel: direct credentials & contact channels */}
        <div className="lg:col-span-5 bg-[#164273] text-white p-8 sm:p-10 flex flex-col justify-between">
          <div>
            <p className="text-xs sm:text-sm font-semibold text-emerald-300">
              Contacto directo
            </p>
            <h2 className="font-display text-3xl font-bold tracking-tight mt-2 text-balance">
              Iniciemos tu consulta técnica
            </h2>
            <p className="text-slate-200 text-sm mt-3 leading-relaxed">
              Comunicate para solicitar presupuestos de cálculo estructural,
              estudios ambientales, certificación de instalaciones, soporte en
              licitaciones o desarrollo de herramientas digitales a medida.
            </p>

            <div className="mt-8 space-y-5 text-sm">
              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center shrink-0">
                  <HardHat className="w-5 h-5 text-emerald-300" />
                </div>
                <div>
                  <div className="text-slate-300 text-xs">
                    Profesional responsable
                  </div>
                  <div className="font-semibold mt-0.5">
                    {PROFESSIONAL_INFO.fullName} ·{' '}
                    <span className="font-mono tabular-nums">
                      {PROFESSIONAL_INFO.registration}
                    </span>
                  </div>
                </div>
              </div>

              <a
                href={PROFESSIONAL_INFO.whatsappBase}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-3.5 hover:text-emerald-200 transition-colors group"
              >
                <div className="w-10 h-10 rounded-lg bg-white/10 group-hover:bg-white/15 flex items-center justify-center shrink-0 transition-colors">
                  <Phone className="w-5 h-5 text-emerald-300" />
                </div>
                <div>
                  <div className="text-slate-300 text-xs">
                    Teléfono / WhatsApp
                  </div>
                  <div className="font-mono tabular-nums font-semibold mt-0.5">
                    {PROFESSIONAL_INFO.phoneDisplay}
                  </div>
                </div>
              </a>

              <a
                href={PROFESSIONAL_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-3.5 hover:text-emerald-200 transition-colors group"
              >
                <div className="w-10 h-10 rounded-lg bg-white/10 group-hover:bg-white/15 flex items-center justify-center shrink-0 transition-colors">
                  <Instagram className="w-5 h-5 text-emerald-300" />
                </div>
                <div>
                  <div className="text-slate-300 text-xs">
                    Instagram profesional
                  </div>
                  <div className="font-semibold mt-0.5">
                    {PROFESSIONAL_INFO.instagramHandle}
                  </div>
                </div>
              </a>
            </div>
          </div>

          <div className="mt-10 pt-6 border-t border-white/15 text-xs text-slate-200/90">
            {PROFESSIONAL_INFO.region} · Argentina
          </div>
        </div>

        {/* Right panel: interactive WhatsApp message builder */}
        <div className="lg:col-span-7 p-8 sm:p-10">
          <h3 className="font-display text-2xl font-bold text-slate-950">
            Enviar consulta rápida por WhatsApp
          </h3>
          <p className="text-sm text-slate-600 mt-1 mb-6">
            Completá los datos básicos para preparar tu mensaje técnico directo.
          </p>

          <div className="space-y-4">
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="contacto-nombre"
                  className="block text-xs font-semibold text-slate-700 mb-1.5"
                >
                  Nombre, estudio o empresa
                </label>
                <input
                  id="contacto-nombre"
                  type="text"
                  value={nombre}
                  onChange={(e) => {
                    setNombre(e.target.value);
                    if (validationError) setValidationError(null);
                  }}
                  placeholder="Ej. Arq. Juan Pérez"
                  className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 bg-white text-slate-900 placeholder:text-slate-400 focus:border-[#164273] focus:ring-2 focus:ring-[#164273]/20 outline-none text-sm transition-colors"
                />
              </div>

              <div>
                <label
                  htmlFor="contacto-perfil"
                  className="block text-xs font-semibold text-slate-700 mb-1.5"
                >
                  Perfil profesional
                </label>
                <select
                  id="contacto-perfil"
                  value={perfil}
                  onChange={(e) => setPerfil(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 bg-white text-slate-900 focus:border-[#164273] focus:ring-2 focus:ring-[#164273]/20 outline-none text-sm transition-colors"
                >
                  {CLIENT_PROFILES.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label
                htmlFor="contacto-area"
                className="block text-xs font-semibold text-slate-700 mb-1.5"
              >
                Área de consulta
              </label>
              <select
                id="contacto-area"
                value={selectedArea}
                onChange={(e) => onAreaChange(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 bg-white text-slate-900 focus:border-[#164273] focus:ring-2 focus:ring-[#164273]/20 outline-none text-sm transition-colors"
              >
                {INQUIRY_AREAS.map((area) => (
                  <option key={area} value={area}>
                    {area}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="contacto-detalle"
                className="block text-xs font-semibold text-slate-700 mb-1.5"
              >
                Detalle de la consulta
              </label>
              <textarea
                id="contacto-detalle"
                rows={4}
                value={prefilledNote}
                onChange={(e) => {
                  onNoteChange(e.target.value);
                  if (validationError) setValidationError(null);
                }}
                placeholder="Describí brevemente tu proyecto, ubicación o necesidad técnica..."
                className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 bg-white text-slate-900 placeholder:text-slate-400 focus:border-[#164273] focus:ring-2 focus:ring-[#164273]/20 outline-none text-sm transition-colors resize-y"
              />
            </div>

            {validationError && (
              <p
                role="alert"
                className="text-xs font-medium text-red-700 bg-red-50 border border-red-200 rounded-lg px-3.5 py-2.5"
              >
                {validationError}
              </p>
            )}

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleWhatsappClick}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-[#0F6B4F] hover:bg-[#0B523C] text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#0F6B4F]"
              >
                <span>Enviar por WhatsApp</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>

              <button
                type="button"
                onClick={handleCopyMessage}
                className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-slate-800 text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-slate-400"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4 text-[#0F6B4F]" />
                    <span>Mensaje copiado</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4 text-slate-500" />
                    <span>Copiar texto</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
