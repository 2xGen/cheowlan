import Link from 'next/link';
import { ArrowDownRight, ArrowRight, ArrowUpRight, Compass, MapPin } from 'lucide-react';
import { affiliateDisclaimer } from '@/lib/disclosure';

function Brand({ tag = 'Independent lake planner' }: { tag?: string }) {
  return (
    <Link href="/" className="brand" aria-label={`CheowLanLake.org home — ${tag}`}>
      <span className="brand-name">CheowLan<span>Lake</span><small>.org</small></span>
      <span className="brand-tag">{tag}</span>
    </Link>
  );
}

export function Header() {
  return (
    <header className="site-header">
      <div className="wrap header-inner">
        <Brand tag="Compare · Plan · Book" />
        <nav className="main-nav" aria-label="Main navigation">
          <Link href="/tours">Tours</Link>
          <Link href="/floating-bungalows">Floating bungalows</Link>
          <Link href="/from">Where to start</Link>
          <Link href="/experiences">Things to do</Link>
        </nav>
        <Link href="/plan" className="button button-outline header-button">Plan my trip <ArrowRight size={16} aria-hidden="true" /></Link>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-main">
          <div className="footer-brand">
            <Brand />
            <p>Independent planning for Cheow Lan Lake in Khao Sok National Park. We don’t operate tours or sell park tickets.</p>
            <span className="footer-locator"><MapPin size={14} /> Surat Thani, Thailand</span>
          </div>
          <nav aria-label="Explore" className="footer-links">
            <strong>Explore</strong>
            <Link href="/tours">All lake tours</Link>
            <Link href="/tours/day-trips">Day trips</Link>
            <Link href="/tours/overnight">Overnight tours</Link>
            <Link href="/floating-bungalows">Floating bungalows</Link>
            <Link href="/from">Departure towns</Link>
          </nav>
          <nav aria-label="Plan and resources" className="footer-links">
            <strong>Plan with confidence</strong>
            <Link href="/plan">Trip planner</Link>
            <Link href="/compare">Compare tours</Link>
            <Link href="/day-trip-vs-overnight">Day trip vs overnight</Link>
            <Link href="/entrance-fees">Entrance fees</Link>
            <a href="https://portal.dnp.go.th/Content/nationalpark?contentId=35043">Official park information <ArrowUpRight size={14} /></a>
          </nav>
        </div>
        <p className="footer-disclaimer">{affiliateDisclaimer} <Link href="/about">About & disclosure</Link></p>
        <div className="footer-bottom">
          <span>CheowLanLake.org · Independent travel planning</span>
          <nav aria-label="Site information"><Link href="/about">About & disclosure</Link><Link href="/privacy">Privacy</Link><Link href="/photo-credits">Photo credits</Link></nav>
        </div>
      </div>
    </footer>
  );
}

export function PlannerCallout({
  title = 'Find the trip that fits.',
  note = 'Start with your departure town and whether you want a day on the water or a night in a floating bungalow.',
  action = 'Open the trip planner',
}: {
  title?: string;
  note?: string;
  action?: string;
}) {
  return (
    <div className="planner-callout">
      <div className="callout-copy"><span className="eyebrow"><Compass size={16} /> Your lake itinerary</span><h2>{title}</h2><p>{note}</p></div>
      <Link href="/plan" className="button button-sand">{action} <ArrowDownRight size={18} /></Link>
    </div>
  );
}
