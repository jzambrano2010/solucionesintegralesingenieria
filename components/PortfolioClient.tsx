'use client';

import { useCallback, useState, type ReactNode } from 'react';
import SiteHeader from '@/components/SiteHeader';
import HeroSection from '@/components/HeroSection';
import ProjectGallery from '@/components/ProjectGallery';
import ConsultingSection from '@/components/ConsultingSection';
import ContactSection from '@/components/ContactSection';
import { INQUIRY_AREAS } from '@/lib/portfolio-data';

interface PortfolioClientProps {
  appsSection: ReactNode;
  portalsSection: ReactNode;
  footerSection: ReactNode;
}

export default function PortfolioClient({
  appsSection,
  portalsSection,
  footerSection,
}: PortfolioClientProps) {
  const [selectedPhotoId, setSelectedPhotoId] = useState<string | null>(null);
  const [selectedArea, setSelectedArea] = useState<string>(INQUIRY_AREAS[0]);
  const [inquiryNote, setInquiryNote] = useState<string>('');

  const scrollToContact = useCallback(() => {
    const contactEl = document.getElementById('contacto');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleInquireAboutProject = useCallback(
    (area: string, projectTitle: string) => {
      setSelectedArea(area);
      setInquiryNote(
        `Me interesa consultar por un proyecto similar a "${projectTitle}".`
      );
      setTimeout(scrollToContact, 120);
    },
    [scrollToContact]
  );

  const handleSelectServiceArea = useCallback(
    (area: string) => {
      setSelectedArea(area);
      scrollToContact();
    },
    [scrollToContact]
  );

  return (
    <div className="min-h-screen flex flex-col">
      <SiteHeader />

      <main className="flex-1">
        <HeroSection onOpenFeaturedPhoto={setSelectedPhotoId} />

        <ProjectGallery
          selectedPhotoId={selectedPhotoId}
          onSelectPhoto={setSelectedPhotoId}
          onInquireAboutProject={handleInquireAboutProject}
        />

        {appsSection}

        <ConsultingSection onSelectServiceArea={handleSelectServiceArea} />

        {portalsSection}

        <ContactSection
          selectedArea={selectedArea}
          onAreaChange={setSelectedArea}
          prefilledNote={inquiryNote}
          onNoteChange={setInquiryNote}
        />
      </main>

      {footerSection}
    </div>
  );
}
