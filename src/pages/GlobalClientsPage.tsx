import { SEOHead } from '../components/SEOHead';
import { PageBanner } from '../components/PageBanner';
import { GlobalClientsSection } from '../components/GlobalClientsSection';
import { StatsCounter } from '../components/StatsCounter';
import { PreFooterCTA } from '../components/PreFooterCTA';
import { globalClientsIntro } from '../data/content';

export function GlobalClientsPage() {
  return (
    <>
      <SEOHead
        title="Global Clients"
        description="Clarivo Consulting serves clients across Pakistan, UAE, Saudi Arabia, Qatar, Oman, Bahrain, United Kingdom, and United States with remote tax, accounting, bookkeeping, financial reporting, and advisory services."
        canonicalPath="/global-clients"
      />

      <PageBanner
        eyebrow="International Desk"
        title="Serving Clients Across Multiple Countries"
        subtitle={globalClientsIntro}
        breadcrumbLabel="Global Clients"
      />

      <GlobalClientsSection showLinkToPage={false} />
      <StatsCounter />
      <PreFooterCTA variant="final" />
    </>
  );
}
