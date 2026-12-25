import Link from 'next/link';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { GuideShell } from '@/components/guide-shell';
import { fromFaqs } from '@/lib/faqs';
import { pageMetadata } from '@/lib/site';

const title = 'How to Get to Cheow Lan Lake from Phuket, Krabi & Khao Sok';
const description = 'Find out how to get to Cheow Lan Lake from Phuket, Krabi, Khao Lak and Khao Sok village. Compare departure options, transfers and guided lake tours.';

export const metadata = { ...pageMetadata(title, description, '/from'), title: { absolute: title } };

const towns = [
  {
    href: '/from/phuket',
    title: 'Phuket',
    text: 'Combine your Phuket holiday with a visit to Cheow Lan Lake. Choose between a full-day excursion or an overnight adventure in a floating bungalow.',
    action: 'Explore tours from Phuket',
  },
  {
    href: '/from/krabi',
    title: 'Krabi & Ao Nang',
    text: 'Discover Cheow Lan Lake from Krabi with guided day trips, overnight stays and multi-day rainforest packages.',
    action: 'Explore tours from Krabi',
  },
  {
    href: '/from/khao-lak',
    title: 'Khao Lak',
    text: 'Explore Cheow Lan Lake on a day trip from Khao Lak, with options combining scenic boat rides, limestone formations and rainforest attractions.',
    action: 'Explore tours from Khao Lak',
  },
  {
    href: '/from/khao-sok',
    title: 'Khao Sok village',
    text: 'Combine your stay in Khao Sok with a visit to the lake. The village and national park headquarters are separate from the lake pier, so check whether transportation is included in your chosen experience.',
    action: 'Explore tours from Khao Sok',
  },
];

export default function FromPage() {
  return (
    <GuideShell
      eyebrow="Getting to the lake"
      title="How to get to Cheow Lan Lake"
      lead="Planning a visit to Cheow Lan Lake in southern Thailand? Compare departure options from Phuket, Krabi, Khao Lak and Khao Sok village, and find the lake experience that fits your itinerary."
      image="mountains"
      crumbs={[{ href: '/from', label: 'Where to start' }]}
      facts={[
        { label: 'Getting there', value: 'Road transfer followed by a boat journey' },
        { label: 'Departure pier', value: 'Ratchaprapha Dam Marina' },
        { label: 'Trip options', value: 'Day trips, overnight stays and multi-day adventures' },
      ]}
      compareLabel="Explore lake tours"
      related={[
        { href: '/tours/day-trips', label: 'Cheow Lan Lake day trips' },
        { href: '/tours/overnight', label: 'Overnight tours' },
        { href: '/floating-bungalows', label: 'Floating bungalows' },
        { href: '/day-trip-vs-overnight', label: 'Day trip vs overnight stay' },
        { href: '/cost', label: 'Cheow Lan Lake tour prices' },
      ]}
      showAside={false}
      faq={fromFaqs}
      callout={{
        title: 'Find the right Cheow Lan Lake tour from your departure town',
        note: 'Choose where you are staying, your preferred trip duration and your budget to discover suitable lake experiences.',
        action: 'Open the trip planner',
      }}
      fullWidth={(
        <>
          <section>
            <div className="from-town-grid">
              {towns.map((town) => (
                <article className="from-town-card" key={town.href}>
                  <h3>{town.title}</h3>
                  <p>{town.text}</p>
                  <Link className="text-link" href={town.href}>{town.action} <ArrowRight size={15} /></Link>
                </article>
              ))}
            </div>
          </section>
          <section>
            <h2>Already staying near Cheow Lan Lake?</h2>
            <p>If you are arranging your own transportation, compare tours and floating bungalow packages that start near the Ratchaprapha Dam area.</p>
            <p>Some experiences use an operator’s office as the meeting point rather than the pier itself. Check your exact meeting location before traveling.</p>
            <p className="inline-links"><Link href="/tours?departure=pier">Explore tours starting near the lake</Link></p>
          </section>
          <section>
            <h2>Continue planning your visit</h2>
            <ul className="guide-link-list">
              <li><Link href="/tours/day-trips">Cheow Lan Lake day trips <ArrowRight size={15} /></Link></li>
              <li><Link href="/tours/overnight">Overnight tours <ArrowRight size={15} /></Link></li>
              <li><Link href="/floating-bungalows">Floating bungalows <ArrowRight size={15} /></Link></li>
              <li><Link href="/day-trip-vs-overnight">Day trip vs overnight stay <ArrowRight size={15} /></Link></li>
              <li><Link href="/cost">Cheow Lan Lake tour prices <ArrowRight size={15} /></Link></li>
            </ul>
          </section>
          <section>
            <h2>Official park information</h2>
            <p>Check the national park authorities for current entrance fees, regulations and visitor information.</p>
            <p className="inline-links">
              <a href="https://portal.dnp.go.th/Content/nationalpark?contentId=35043">Khao Sok National Park <ArrowUpRight size={15} /></a>
              <Link href="/entrance-fees">National park entrance fees</Link>
            </p>
          </section>
        </>
      )}
    >
      <div>
        <h2>Where should you start your Cheow Lan Lake trip?</h2>
        <p>Cheow Lan Lake, also known as Khao Sok Lake, is located in Surat Thani province. Most visitors travel by road to the Ratchaprapha Dam area before continuing across the lake by boat.</p>
        <p>Many guided tours include transportation from your departure town. Alternatively, you can arrange your own transport and book an experience that starts near the lake pier.</p>
      </div>
    </GuideShell>
  );
}
