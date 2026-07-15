import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import {
  comparisons,
  getComparisonBySlug,
  getCertificationBySlug,
  getCategoryBySlug,
  getCountryByCode,
  getCareersByCertSlug,
  getFaqsByIds,
  estimateReadingTime,
} from '@/lib/data';
import { buildMetadata, breadcrumbSchema, faqSchema, comparisonItemListSchema } from '@/lib/seo';
import { Breadcrumb } from '@/components/Breadcrumb';
import { ComparisonHero } from '@/components/ComparisonHero';
import { AtAGlanceTable } from '@/components/AtAGlanceTable';
import { AudienceRecommendations } from '@/components/AudienceRecommendations';
import { CareerOutcomesComparison } from '@/components/CareerOutcomesComparison';
import { SalaryComparison } from '@/components/SalaryComparison';
import { CostComparison } from '@/components/CostComparison';
import { DifficultyComparison } from '@/components/DifficultyComparison';
import { StudyCommitmentComparison } from '@/components/StudyCommitmentComparison';
import { ProsConsComparison } from '@/components/ProsConsComparison';
import { KeyDifferences } from '@/components/KeyDifferences';
import { Similarities } from '@/components/Similarities';
import { DecisionMatrix } from '@/components/DecisionMatrix';
import { FaqAccordion } from '@/components/FaqAccordion';
import { ComparisonSources } from '@/components/ComparisonSources';
import { ComparisonRelatedPages } from '@/components/ComparisonRelatedPages';
import { CtaCompare } from '@/components/CtaCompare';
import { MobileToc, DesktopToc } from '@/components/TableOfContents';
import { AdPlaceholder } from '@/components/AdPlaceholder';
import { JsonLd } from '@/components/JsonLd';
import type { Certification } from '@/lib/types';

export function generateStaticParams() {
  return comparisons.map((c) => ({ slug: c.slug }));
}

function getCerts(cmp: { certSlugs: [string, string] }): [Certification, Certification] | null {
  const [a, b] = cmp.certSlugs.map((slug) => getCertificationBySlug(slug));
  if (!a || !b) return null;
  return [a, b];
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const cmp = getComparisonBySlug(slug);
  if (!cmp) return buildMetadata({ title: 'Not found', description: 'Comparison not found.', path: `/compare/${slug}`, noindex: true });
  const certs = getCerts(cmp);
  const names = certs ? `${certs[0].shortName} vs ${certs[1].shortName}` : cmp.title;
  return buildMetadata({
    title: `${names}: Which Should You Choose?`,
    description: `${cmp.summary} Cost, difficulty, study time, salary, and career fit compared side by side.`,
    path: `/compare/${cmp.slug}`,
    ogType: 'article',
  });
}

export default async function ComparisonPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const cmp = getComparisonBySlug(slug);
  if (!cmp) notFound();
  const certs = getCerts(cmp);
  if (!certs) notFound();

  const careersByCert: [ReturnType<typeof getCareersByCertSlug>, ReturnType<typeof getCareersByCertSlug>] = [
    getCareersByCertSlug(certs[0].slug),
    getCareersByCertSlug(certs[1].slug),
  ];
  const unionedCareers = Array.from(new Map([...careersByCert[0], ...careersByCert[1]].map((c) => [c.slug, c])).values());

  const unionedCountryCodes = Array.from(new Set([...certs[0].countryCodes, ...certs[1].countryCodes]));
  const unionedCountries = unionedCountryCodes.map((code) => getCountryByCode(code)).filter((c): c is NonNullable<typeof c> => Boolean(c));

  const unionedCategorySlugs = Array.from(new Set([certs[0].categorySlug, certs[1].categorySlug]));
  const unionedCategories = unionedCategorySlugs.map((slug) => getCategoryBySlug(slug)).filter((c): c is NonNullable<typeof c> => Boolean(c));

  const otherComparisons = comparisons.filter(
    (c) => c.slug !== cmp.slug && (c.certSlugs.includes(certs[0].slug) || c.certSlugs.includes(certs[1].slug))
  );

  const faqs = getFaqsByIds(cmp.relatedFaqIds);

  const readingTime = estimateReadingTime(
    cmp.summary,
    cmp.recommendationNotes,
    cmp.audienceRecommendations.map((a) => a.recommendation),
    cmp.difficultyComparisonNotes,
    cmp.studyCommitmentNotes,
    cmp.keyDifferences,
    cmp.similarities,
    faqs.map((f) => f.answer)
  );

  const crumbs = [
    { name: 'Home', path: '/' },
    { name: 'Compare', path: '/compare' },
    { name: cmp.title, path: `/compare/${cmp.slug}` },
  ];

  const toc = [
    { id: 'overview', label: 'Overview' },
    { id: 'at-a-glance', label: 'At a glance' },
    { id: 'which-to-choose', label: 'Which should you choose?' },
    { id: 'career-outcomes', label: 'Career outcomes' },
    { id: 'salary', label: 'Salary comparison' },
    { id: 'costs', label: 'Cost comparison' },
    { id: 'difficulty', label: 'Difficulty comparison' },
    { id: 'study-commitment', label: 'Study commitment' },
    { id: 'pros-cons', label: 'Pros & cons' },
    { id: 'key-differences', label: 'Key differences' },
    { id: 'similarities', label: 'Similarities' },
    { id: 'decision-matrix', label: 'Decision matrix' },
    { id: 'faq', label: 'FAQ' },
    { id: 'sources', label: 'Sources' },
    { id: 'related', label: 'Related pages' },
  ];

  return (
    <div className="mx-auto max-w-content px-6 py-12">
      <JsonLd data={breadcrumbSchema(crumbs)} />
      <JsonLd
        data={comparisonItemListSchema([
          { name: certs[0].name, path: `/certifications/${certs[0].slug}` },
          { name: certs[1].name, path: `/certifications/${certs[1].slug}` },
        ])}
      />
      {faqs.length > 0 && <JsonLd data={faqSchema(faqs.map((f) => ({ question: f.question, answer: f.answer })))} />}

      <Breadcrumb items={crumbs} />

      <MobileToc items={toc} />

      <div className="grid gap-12 lg:grid-cols-[1fr_220px] lg:gap-10">
        <div className="min-w-0">
          <section id="overview">
            <ComparisonHero cmp={cmp} certs={certs} readingTime={readingTime} />
          </section>

          <section id="at-a-glance" className="mt-14 scroll-mt-24">
            <h2 className="font-serif text-display-sm text-ink">At a glance</h2>
            <div className="mt-5">
              <AtAGlanceTable certs={certs} />
            </div>
          </section>

          <section id="which-to-choose" className="mt-14 scroll-mt-24">
            <h2 className="font-serif text-display-sm text-ink">Which certification should you choose?</h2>
            <p className="mt-2 max-w-prose text-sm text-steel">Recommendations by starting point and target role.</p>
            <div className="mt-5">
              <AudienceRecommendations items={cmp.audienceRecommendations} />
            </div>
          </section>

          <div className="my-14">
            <AdPlaceholder slot="in-article" />
          </div>

          <section id="career-outcomes" className="mt-14 scroll-mt-24">
            <h2 className="font-serif text-display-sm text-ink">Career outcomes</h2>
            <div className="mt-5">
              <CareerOutcomesComparison certs={certs} careersByCert={careersByCert} />
            </div>
          </section>

          <section id="salary" className="mt-14 scroll-mt-24">
            <h2 className="font-serif text-display-sm text-ink">Salary comparison</h2>
            <div className="mt-5">
              <SalaryComparison certs={certs} />
            </div>
          </section>

          <section id="costs" className="mt-14 scroll-mt-24">
            <h2 className="font-serif text-display-sm text-ink">Cost comparison</h2>
            <div className="mt-5">
              <CostComparison certs={certs} />
            </div>
          </section>

          <div className="my-14">
            <AdPlaceholder slot="in-article" />
          </div>

          <section id="difficulty" className="mt-14 scroll-mt-24">
            <h2 className="font-serif text-display-sm text-ink">Difficulty comparison</h2>
            <div className="mt-5">
              <DifficultyComparison certs={certs} notes={cmp.difficultyComparisonNotes} />
            </div>
          </section>

          <section id="study-commitment" className="mt-14 scroll-mt-24">
            <h2 className="font-serif text-display-sm text-ink">Study commitment</h2>
            <div className="mt-5">
              <StudyCommitmentComparison certs={certs} notes={cmp.studyCommitmentNotes} />
            </div>
          </section>

          <section id="pros-cons" className="mt-14 scroll-mt-24">
            <h2 className="font-serif text-display-sm text-ink">Pros &amp; cons</h2>
            <div className="mt-5">
              <ProsConsComparison certs={certs} />
            </div>
          </section>

          <section id="key-differences" className="mt-14 scroll-mt-24">
            <h2 className="font-serif text-display-sm text-ink">Key differences</h2>
            <div className="mt-5 max-w-prose">
              <KeyDifferences items={cmp.keyDifferences} />
            </div>
          </section>

          <section id="similarities" className="mt-14 scroll-mt-24">
            <h2 className="font-serif text-display-sm text-ink">Similarities</h2>
            <div className="mt-5 max-w-prose">
              <Similarities items={cmp.similarities} />
            </div>
          </section>

          <section id="decision-matrix" className="mt-14 scroll-mt-24">
            <h2 className="font-serif text-display-sm text-ink">Decision matrix</h2>
            <div className="mt-5">
              <DecisionMatrix rows={cmp.decisionMatrix} certs={certs} />
            </div>
          </section>

          <section id="faq" className="mt-14 scroll-mt-24">
            <FaqAccordion items={faqs} />
          </section>

          <section id="sources" className="mt-14 scroll-mt-24">
            <h2 className="eyebrow">Sources</h2>
            <div className="mt-3">
              <ComparisonSources certs={certs} lastUpdated={cmp.lastUpdated} />
            </div>
          </section>

          <section id="related" className="mt-14 scroll-mt-24">
            <h2 className="font-serif text-display-sm text-ink">Related pages</h2>
            <div className="mt-5">
              <ComparisonRelatedPages
                certs={certs}
                careers={unionedCareers}
                countries={unionedCountries}
                categories={unionedCategories}
                otherComparisons={otherComparisons}
              />
            </div>
          </section>

          <div className="mt-14">
            <CtaCompare shortName={`${certs[0].shortName} or ${certs[1].shortName}`} />
          </div>
        </div>

        <aside className="hidden lg:block">
          <DesktopToc items={toc} />
        </aside>
      </div>
    </div>
  );
}
