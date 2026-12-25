import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { PlannerCallout } from '@/components/chrome';
import { FaqList, type FaqItem } from '@/components/faq-list';
import { images, type ImageKey } from '@/lib/images';

function GuideAside({ related }: { related: { href: string; label: string }[] }) {
  return (
    <aside>
      <div className="related-links">
        <h2>Related pages</h2>
        {related.map((item) => <Link href={item.href} key={item.href}>{item.label} <ArrowRight size={14} /></Link>)}
      </div>
      <div className="sources">
        <h2>Official sources</h2>
        <p>Park rules and tickets come from Thailand’s national park authorities, not from this website.</p>
        <a href="https://portal.dnp.go.th/Content/nationalpark?contentId=35043">Khao Sok National Park <ArrowUpRight size={14} /></a>
        <a href="https://catalog.dnp.go.th/dataset/npentrancefee">DNP entrance-fee catalog <ArrowUpRight size={14} /></a>
      </div>
    </aside>
  );
}

export function GuideShell({
  eyebrow, title, lead, image, crumbs, facts, children, related, fullWidth,
  compareLabel = 'Compare tours', compareHref = '/tours',
  primaryLabel = 'Plan my trip', primaryHref = '/plan',
  showAside = true, callout, faq,
}: {
  eyebrow: string;
  title: string;
  lead: string;
  image: ImageKey;
  crumbs: { href: string; label: string }[];
  facts?: { label: string; value: string }[];
  children: React.ReactNode;
  related: { href: string; label: string }[];
  fullWidth?: React.ReactNode;
  compareLabel?: string;
  compareHref?: string;
  primaryLabel?: string;
  primaryHref?: string;
  showAside?: boolean;
  callout?: { title?: string; note?: string; action?: string };
  faq?: FaqItem[];
}) {
  const photo = images[image];
  return (
    <div className="wrap inner-page">
      <nav className="breadcrumbs" aria-label="Breadcrumb">
        <Link href="/">Home</Link>
        {crumbs.map((crumb) => <Link href={crumb.href} key={crumb.href}>{crumb.label}</Link>)}
      </nav>
      <div className="guide-hero">
        <header className="page-intro">
          <p className="eyebrow">{eyebrow}</p>
          <h1>{title}</h1>
          <p>{lead}</p>
          <div className="inline-links">
            <Link className="button button-blue" href={primaryHref}>{primaryLabel} <ArrowRight size={16} /></Link>
            <Link href={compareHref}>{compareLabel}</Link>
          </div>
        </header>
        <figure>
          <div className="guide-hero-photo"><Image src={photo.src} alt={photo.alt} fill sizes="(max-width: 760px) 100vw, 520px" /></div>
          <figcaption>Illustrative stock photo</figcaption>
        </figure>
      </div>
      {facts && <dl className="facts-row">{facts.map((fact) => <div key={fact.label}><dt>{fact.label}</dt><dd>{fact.value}</dd></div>)}</dl>}
      {fullWidth ? (
        <>
          <div className="guide-prose guide-intro">{children}</div>
          <div className="guide-fullwidth">{fullWidth}</div>
          {showAside ? <div className="guide-aside-row"><GuideAside related={related} /></div> : null}
        </>
      ) : (
        <div className="guide-content">
          <div className="guide-prose">{children}</div>
          {showAside ? <GuideAside related={related} /> : null}
        </div>
      )}
      {faq?.length ? <div className="section"><FaqList items={faq} /></div> : null}
      <section className="section"><PlannerCallout {...callout} /></section>
    </div>
  );
}
