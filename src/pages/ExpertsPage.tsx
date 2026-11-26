import { SEOHead } from '../components/SEOHead';
import { PageBanner } from '../components/PageBanner';
import { ExpertsSection } from '../components/ExpertsSection';
import { PreFooterCTA } from '../components/PreFooterCTA';

export function ExpertsPage() {
  return (
    <>
      <SEOHead
        title="Meet Our Experts"
        description="Meet the Clarivo Consulting leadership team: Shamas Choudhary (CA Finalist | Audit & Tax Consultant), Faiza Hanif (Team Leader | Technology & Digital Solutions Specialist), and Laiba Hanif (Data Science & Business Analytics Specialist)."
        canonicalPath="/experts"
      />

      <PageBanner
        eyebrow="Leadership & Advisory Team"
        title="Meet Our Experts"
        subtitle="Qualified CA Finalist tax and audit leadership supported by dedicated digital operations and business analytics specialists."
        breadcrumbLabel="Experts"
      />

      <ExpertsSection showHeading={false} />

      <PreFooterCTA variant="final" />
    </>
  );
}
