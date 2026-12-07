import type { Metadata } from 'next';
import { Archivo, Plus_Jakarta_Sans, IBM_Plex_Mono } from 'next/font/google';
import './globals.css';

const archivo = Archivo({
  subsets: ['latin'],
  weight: ['600', '700'],
  variable: '--font-archivo',
  display: 'swap',
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-jakarta',
  display: 'swap',
});

const plexMono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-plex-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Ing. Julio Zambrano — Soluciones de Ingeniería | MP 4097',
  description:
    'Sitio personal y galería de proyectos del Ing. Julio Zambrano (Ingeniero Civil y Especialista Ambiental · MP 4097). Obras industriales, fundaciones eólicas, consultoría técnica y aplicaciones profesionales.',
  openGraph: {
    title: 'Ing. Julio Zambrano — Soluciones de Ingeniería | MP 4097',
    description:
      'Ingeniería civil, gestión ambiental, galería de proyectos en obra y aplicaciones digitales para profesionales de la construcción en Córdoba.',
    type: 'website',
    locale: 'es_AR',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Ing. Julio Zambrano — Soluciones de Ingeniería | MP 4097',
    description:
      'Obras industriales, fundaciones especiales, consultoría técnica y aplicaciones digitales de ingeniería.',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="es"
      className={`${archivo.variable} ${jakarta.variable} ${plexMono.variable} scroll-smooth`}
    >
      <body
        suppressHydrationWarning
        className="font-sans bg-[#F8F9FA] text-slate-900 antialiased selection:bg-[#164273] selection:text-white"
      >
        {children}
      </body>
    </html>
  );
}
