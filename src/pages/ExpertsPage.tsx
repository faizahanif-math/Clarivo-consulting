import { SEOHead } from '../components/SEOHead';
import { PageBanner } from '../components/PageBanner';
import { ExpertsSection } from '../components/ExpertsSection';
import { PreFooterCTA } from '../components/PreFooterCTA';

export function ExpertsPage() {
  return (
    <>
      <SEOHead
        title="Qualified Accountants & Consultants"
        description="Clarivo Consulting brings together Qualified Accounting Professionals, Tax & Compliance Specialists, Technology & Digital Solutions leads, and Business Analytics Specialists."
        canonicalPath="/consultants"
      />

      <PageBanner
        eyebrow="Leadership & Practice Teams"
        title="Qualified Accountants & Consultants"
        subtitle="Multidisciplinary accounting, tax compliance, technology, and business analytics professionals delivering institutional-grade advisory locally and internationally."
        breadcrumbLabel="Accountants & Consultants"
      />

      <ExpertsSection showHeading={false} />

      <PreFooterCTA variant="final" />
    </>
  );
}
