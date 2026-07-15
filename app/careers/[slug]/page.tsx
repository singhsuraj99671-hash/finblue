import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { careers, getCertificationBySlug } from '@/lib/data';
import { buildMetadata, breadcrumbSchema } from '@/lib/seo';
import { Breadcrumb } from '@/components/Breadcrumb';
import { CertificationCard } from '@/components/CertificationCard';
import { JsonLd } from '@/components/JsonLd';

export function generateStaticParams() {
  return careers.map((c) => ({ slug: c.slug }));
}

function getCareer(slug: string) {
  return careers.find((c) => c.slug === slug);
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const career = getCareer(slug);
  if (!career) return buildMetadata({ title: 'Not found', description: 'Career not found.', path: `/careers/${slug}`, noindex: true });
  return buildMetadata({ title: career.title, description: career.description, path: `/careers/${career.slug}` });
}

export default async function CareerPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const career = getCareer(slug);
  if (!career) notFound();

  const relatedCerts = career.relatedCertSlugs.map((slug) => getCertificationBySlug(slug)).filter((c): c is NonNullable<typeof c> => Boolean(c));

  const crumbs = [
    { name: 'Home', path: '/' },
    { name: 'Careers', path: '/careers' },
    { name: career.title, path: `/careers/${career.slug}` },
  ];

  return (
    <div className="mx-auto max-w-content px-6 py-12">
      <JsonLd data={breadcrumbSchema(crumbs)} />
      <Breadcrumb items={crumbs} />
      <h1 className="font-serif text-display-md text-ink">{career.title}</h1>
      <p className="mt-4 max-w-prose text-lg leading-relaxed text-steel">{career.description}</p>

      <section className="mt-10">
        <h2 className="font-serif text-display-sm text-ink">Certifications for this path</h2>
        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          {relatedCerts.map((cert) => (
            <CertificationCard key={cert.slug} cert={cert} />
          ))}
        </div>
      </section>
    </div>
  );
}
