import PortfolioClient from '@/components/PortfolioClient';
import EngineeringAppsSection from '@/components/EngineeringAppsSection';
import InstitutionalPortalsSection from '@/components/InstitutionalPortalsSection';
import SiteFooter from '@/components/SiteFooter';

export default function HomePage() {
  return (
    <PortfolioClient
      appsSection={<EngineeringAppsSection />}
      portalsSection={<InstitutionalPortalsSection />}
      footerSection={<SiteFooter />}
    />
  );
}
