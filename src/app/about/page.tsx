import Link from 'next/link';
import { affiliateDisclaimer } from '@/lib/disclosure';
import { pageMetadata } from '@/lib/site';

const description = 'How CheowLanLake.org researches and compares lake trips, who runs the tours and how affiliate links work.';
export const metadata = pageMetadata('About this independent planner', description, '/about');

export default function AboutPage() {
  return (
    <div className="wrap inner-page">
      <header className="page-intro"><p className="eyebrow">About & disclosure</p><h1>An independent Cheow Lan Lake trip planner</h1><p>{description}</p></header>
      <div className="guide-prose narrow">
        <div>
          <h2>Independence</h2>
          <p>{affiliateDisclaimer}</p>
          <p>We compare departure towns, day trips, overnight packages and floating bungalows so you can choose a trip that fits. CheowLanLake.org is not affiliated with Khao Sok National Park or Thailand’s Department of National Parks.</p>
        </div>
        <div>
          <h2>Affiliate partnerships</h2>
          <p>Some links on this site take you to Viator to book with a tour operator. Those booking links may include affiliate attribution. If you book through them, we may earn a commission at no extra cost to you.</p>
        </div>
        <div>
          <h2>How we select and compare tours</h2>
          <p>We list reviewed experiences that actually visit Cheow Lan Lake. Unrelated lake tours from other countries are excluded. Cabin assignment, bathroom type, air conditioning, park fees and meeting points are shown only when a listing confirms them. Ratings and review counts, when shown, are reported by Viator for that product.</p>
        </div>
        <div><h2>Photography</h2><p>Guide pages use stock photos supplied for this site. Tour cards use listing photos from the Viator Partner API. See our <Link href="/photo-credits">photo credits</Link>.</p></div>
      </div>
    </div>
  );
}
