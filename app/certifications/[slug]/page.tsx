import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import {
  certifications,
  comparisons,
  getCertificationBySlug,
  getProviderById,
  getFaqsByIds,
  getRelatedCertifications,
  getCareersByCertSlug,
  getCountryByCode,
  estimateReadingTime,
} from '@/lib/data';
import { buildMetadata, breadcrumbSchema, faqSchema, credentialSchema } from '@/lib/seo';
import { Breadcrumb } from '@/components/Breadcrumb';
import { CertHero } from '@/components/CertHero';
import { QuickFactsTable } from '@/components/QuickFactsTable';
import { WhyChooseSection } from '@/components/WhyChooseSection';
import { CareerOpportunitiesSection } from '@/components/CareerOpportunitiesSection';
import { SalaryCard } from '@/components/SalaryCard';
import { EligibilityTable } from '@/components/EligibilityTable';
import { ExamStructureSection } from '@/components/ExamStructureSection';
import { StudyPlanSection } from '@/components/StudyPlanSection';
import { CostsTable } from '@/components/CostsTable';
import { ProsCons } from '@/components/ProsCons';
import { RelatedCertifications } from '@/components/RelatedCertifications';
import { FaqAccordion } from '@/components/FaqAccordion';
import { SourcesSection } from '@/components/SourcesSection';
import { RelatedContentGrid } from '@/components/RelatedContentGrid';
import { CtaCompare } from '@/components/CtaCompare';
import { MobileToc, DesktopToc } from '@/components/TableOfContents';
import { AdPlaceholder } from '@/components/AdPlaceholder';
import { JsonLd } from '@/components/JsonLd';

export function generateStaticParams() {
  return certifications.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const cert = getCertificationBySlug(slug);
  if (!cert) {
    return buildMetadata({
      title: 'Not found',
      description: 'Certification not found.',
      path: `/certifications/${slug}`,
      noindex: true,
    });
  }
  return buildMetadata({
    title: `${cert.name} (${cert.shortName}): Cost, Difficulty, Timeline & Careers`,
    description: `${cert.summary} Requirements, exam structure, cost, salary impact, and alternatives, reviewed against official sources.`,
    path: `/certifications/${cert.slug}`,
    ogType: 'article',
  });
}

export default async function CertificationPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const cert = getCertificationBySlug(slug);
  if (!cert) notFound();

  const provider = getProviderById(cert.providerId);
  const faqs = getFaqsByIds(cert.relatedFaqIds);
  const related = getRelatedCertifications(cert.slug);
  const careers = getCareersByCertSlug(cert.slug);
  const relatedComparisons = comparisons.filter((c) => c.certSlugs.includes(cert.slug));
  const relatedCountries = cert.countryCodes.map((code) => getCountryByCode(code)).filter((c): c is NonNullable<typeof c> => Boolean(c));

  const readingTime = estimateReadingTime(
    cert.summary,
    cert.description,
    cert.whyChoose.overview,
    cert.whyChoose.advantages,
    cert.whyChoose.bestFor,
    cert.whyChoose.avoidIf,
    cert.recommendedOrder,
    cert.prosAndCons.pros,
    cert.prosAndCons.cons,
    faqs.map((f) => f.answer)
  );

  const crumbs = [
    { name: 'Home', path: '/' },
    { name: 'Certifications', path: '/certifications' },
    { name: cert.shortName, path: `/certifications/${cert.slug}` },
  ];

  const toc = [
    { id: 'overview', label: 'Overview' },
    { id: 'quick-facts', label: 'Quick facts' },
    { id: 'why-choose', label: 'Why choose it' },
    { id: 'careers', label: 'Career opportunities' },
    { id: 'salary', label: 'Salary overview' },
    { id: 'eligibility', label: 'Eligibility' },
    { id: 'exam-structure', label: 'Exam structure' },
    { id: 'study-plan', label: 'Study plan' },
    { id: 'costs', label: 'Costs' },
    { id: 'pros-cons', label: 'Pros & cons' },
    { id: 'alternatives', label: 'Alternatives' },
    { id: 'faq', label: 'FAQ' },
    { id: 'sources', label: 'Sources' },
    { id: 'related', label: 'Related content' },
  ];

  return (
    <div className="mx-auto max-w-content px-6 py-12">
      <JsonLd data={breadcrumbSchema(crumbs)} />
      {provider && (
        <JsonLd
          data={credentialSchema({
            name: cert.name,
            description: cert.summary,
            path: `/certifications/${cert.slug}`,
            providerName: provider.name,
            providerUrl: provider.website,
            competencyRequired: cert.eligibility.prerequisites,
          })}
        />
      )}
      {faqs.length > 0 && <JsonLd data={faqSchema(faqs.map((f) => ({ question: f.question, answer: f.answer })))} />}

      <Breadcrumb items={crumbs} />

      <MobileToc items={toc} />

      <div className="grid gap-12 lg:grid-cols-[1fr_220px] lg:gap-10">
        <div className="min-w-0">
          <section id="overview">
            <CertHero cert={cert} readingTime={readingTime} />
            <p className="prose-content mt-8 max-w-prose leading-relaxed text-ink/90">{cert.description}</p>
          </section>

          <section id="quick-facts" className="mt-14 scroll-mt-24">
            <h2 className="font-serif text-display-sm text-ink">Quick facts</h2>
            <div className="mt-5">
              <QuickFactsTable cert={cert} />
            </div>
          </section>

          <section id="why-choose" className="mt-14 scroll-mt-24">
            <h2 className="font-serif text-display-sm text-ink">Why choose {cert.shortName}?</h2>
            <div className="mt-5">
              <WhyChooseSection data={cert.whyChoose} shortName={cert.shortName} />
            </div>
          </section>

          <div className="my-14">
            <AdPlaceholder slot="in-article" />
          </div>

          <section id="careers" className="mt-14 scroll-mt-24">
            <h2 className="font-serif text-display-sm text-ink">Career opportunities</h2>
            <div className="mt-5">
              <CareerOpportunitiesSection data={cert.careerOpportunities} careers={careers} />
            </div>
          </section>

          <section id="salary" className="mt-14 scroll-mt-24">
            <h2 className="font-serif text-display-sm text-ink">Salary overview</h2>
            <p className="mt-2 max-w-prose text-sm text-steel">
              FinBlue does not publish estimated salary figures until they can be verified against a named survey
              source. This section shows the data structure the page will populate once that source is confirmed.
            </p>
            <div className="mt-5">
              <SalaryCard cert={cert} />
            </div>
          </section>

          <section id="eligibility" className="mt-14 scroll-mt-24">
            <h2 className="font-serif text-display-sm text-ink">Eligibility</h2>
            <div className="mt-5 max-w-2xl">
              <EligibilityTable data={cert.eligibility} />
            </div>
          </section>

          <section id="exam-structure" className="mt-14 scroll-mt-24">
            <h2 className="font-serif text-display-sm text-ink">Exam structure</h2>
            <div className="mt-5">
              <ExamStructureSection data={cert.examStructure} />
            </div>
          </section>

          <div className="my-14">
            <AdPlaceholder slot="in-article" />
          </div>

          <section id="study-plan" className="mt-14 scroll-mt-24">
            <h2 className="font-serif text-display-sm text-ink">Study plan</h2>
            <div className="mt-5">
              <StudyPlanSection cert={cert} />
            </div>
          </section>

          <section id="costs" className="mt-14 scroll-mt-24">
            <h2 className="font-serif text-display-sm text-ink">Costs</h2>
            <div className="mt-5 max-w-2xl">
              <CostsTable costs={cert.costs} />
            </div>
          </section>

          <section id="pros-cons" className="mt-14 scroll-mt-24">
            <h2 className="font-serif text-display-sm text-ink">Pros &amp; cons</h2>
            <div className="mt-5">
              <ProsCons data={cert.prosAndCons} />
            </div>
          </section>

          <section id="alternatives" className="mt-14 scroll-mt-24">
            <RelatedCertifications certs={related} />
          </section>

          <section id="faq" className="mt-14 scroll-mt-24">
            <FaqAccordion items={faqs} />
          </section>

          <section id="sources" className="mt-14 scroll-mt-24">
            <SourcesSection sources={cert.sources} lastUpdated={cert.lastUpdated} />
          </section>

          <section id="related" className="mt-14 scroll-mt-24">
            <h2 className="font-serif text-display-sm text-ink">Related content</h2>
            <div className="mt-5">
              <RelatedContentGrid comparisons={relatedComparisons} countries={relatedCountries} careers={careers} />
            </div>
          </section>

          <div className="mt-14">
            <CtaCompare shortName={cert.shortName} />
          </div>
        </div>

        <aside className="hidden lg:block">
          <DesktopToc items={toc} />
        </aside>
      </div>
    </div>
  );
}
