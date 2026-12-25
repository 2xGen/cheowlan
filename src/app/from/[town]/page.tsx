import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { AffiliateNote, TourCollection } from '@/components/tour-card';
import { EmptyCatalog } from '@/components/empty-catalog';
import { GuideShell } from '@/components/guide-shell';
import { toursFrom, type Departure } from '@/lib/catalog';
import { townFaqs } from '@/lib/faqs';
import { towns, type TownSlug } from '@/lib/pages';
import { pageMetadata } from '@/lib/site';

type Props = { params: Promise<{ town: string }> };

const townPages = {
  phuket: {
    facts: [
      { label: 'Departure', value: 'Phuket' },
      { label: 'Travel options', value: 'Hotel pickup or designated meeting point' },
      { label: 'Trip duration', value: 'Full-day and overnight experiences' },
    ],
    introTitle: 'Visiting Cheow Lan Lake from Phuket',
    intro: [
      'A trip from Phuket combines a road journey to the Ratchaprapha Dam area with a scenic boat ride across Cheow Lan Lake.',
      'Day trips are ideal if you want to experience the lake without changing accommodation. If you have more time, an overnight tour offers a more relaxed way to explore the lake and surrounding rainforest.',
      'Check whether your chosen tour includes hotel pickup, park entrance fees, meals and boat transportation.',
    ],
    dayTitle: 'Cheow Lan Lake day trips from Phuket',
    dayCopy: [
      'Discover the lake in a single day with guided longtail boat trips, limestone scenery, floating restaurants and activities such as kayaking or cave exploration.',
      'Some excursions also include additional attractions, such as Samet Nangshe viewpoint, making it possible to experience more of southern Thailand in one trip.',
    ],
    overnightTitle: 'Cheow Lan Lake overnight tours from Phuket',
    overnightCopy: [
      'Spend more time surrounded by nature with a two-day Khao Sok and Cheow Lan Lake experience.',
      'Compare floating bungalow packages and overnight adventures that include accommodation, meals and guided activities. Some packages stay directly on the lake, while others use rainforest accommodation or luxury tented camps.',
      'Check the accommodation type before booking if sleeping in a floating bungalow is part of your dream trip.',
    ],
    extra: 'phuket' as const,
    relatedTitle: 'More ways to explore Cheow Lan Lake',
    related: [
      { href: '/tours', label: 'All Cheow Lan Lake tours' },
      { href: '/floating-bungalows', label: 'Floating bungalow accommodation' },
      { href: '/from/khao-lak', label: 'Tours from Khao Lak' },
      { href: '/cost', label: 'Cheow Lan Lake trip prices' },
    ],
    officialNote: 'Check current park regulations and entrance fees before visiting.',
    calloutTitle: 'Find your perfect Cheow Lan Lake adventure from Phuket',
    calloutNote: 'Choose your trip duration, travel style and budget to compare experiences that fit your Phuket holiday.',
  },
  krabi: {
    facts: [
      { label: 'Departure', value: 'Krabi & Ao Nang' },
      { label: 'Travel options', value: 'Hotel pickup or designated meeting point' },
      { label: 'Trip duration', value: 'Full-day, two-day and three-day experiences' },
    ],
    introTitle: 'Visiting Cheow Lan Lake from Krabi',
    intro: [
      'Combine your Krabi holiday with a visit to one of southern Thailand’s most spectacular natural landscapes.',
      'Tours typically travel by road to the Ratchaprapha Dam area before continuing across Cheow Lan Lake by longtail boat. Selected operators offer pickup from Krabi Town, Ao Nang, Klong Muang and Tub Kaek.',
      'Compare departure locations, included activities and return arrangements to find the best option for your itinerary.',
    ],
    dayTitle: 'Cheow Lan Lake day trips from Krabi',
    dayCopy: [
      'Discover the highlights of Cheow Lan Lake in a single day. Depending on your chosen tour, enjoy scenic longtail boat rides, limestone formations, rainforest walks, cave exploration, swimming and kayaking.',
      'Many excursions also include lunch at a floating raft house before returning to Krabi.',
    ],
    overnightTitle: 'Overnight Cheow Lan Lake tours from Krabi',
    overnightCopy: [
      'Spend a night in a floating bungalow and experience the quieter side of Cheow Lan Lake.',
      'Choose a two-day lake adventure or a three-day package combining a Khao Sok jungle stay with an overnight experience on the water.',
      'Compare accommodation facilities, included meals, transportation and guided activities to find the package that suits your travel style and budget.',
    ],
    extra: 'krabi' as const,
    relatedTitle: 'Continue planning your lake adventure',
    related: [
      { href: '/tours/day-trips', label: 'Cheow Lan Lake day trips' },
      { href: '/tours/overnight', label: 'Overnight tours and floating bungalow stays' },
      { href: '/day-trip-vs-overnight', label: 'Day trip vs overnight stay' },
      { href: '/cost', label: 'Cheow Lan Lake tour prices' },
      { href: '/from', label: 'All departure towns' },
    ],
    officialNote: 'Check current park regulations, entrance fees and visitor information before your trip.',
    calloutTitle: 'Find your Cheow Lan Lake adventure from Krabi',
    calloutNote: 'Whether you are staying in Ao Nang, Krabi Town or along the coast, compare lake experiences that fit your holiday plans.',
  },
  'khao-lak': {
    facts: [
      { label: 'Departure', value: 'Khao Lak' },
      { label: 'Transportation', value: 'Hotel pickup options' },
      { label: 'Trip duration', value: 'Full-day lake excursions' },
    ],
    introTitle: 'Visiting Cheow Lan Lake from Khao Lak',
    intro: [
      'Khao Lak is a convenient base for exploring Cheow Lan Lake without changing accommodation.',
      'Guided excursions combine a road transfer to the Ratchaprapha Dam area with a scenic longtail boat ride across the lake. Depending on your itinerary, you can also visit rainforest caves, freshwater pools and floating raft houses.',
      'Compare pickup arrangements, the included stops and park entrance fees before choosing your tour.',
    ],
    dayTitle: 'Cheow Lan Lake day trips from Khao Lak',
    dayCopy: [
      'Choose between scenic lake excursions, cave exploration and tours that combine Cheow Lan Lake with Nam Rad Emerald Pool.',
      'Discover the famous Three Brothers limestone formations, enjoy the surrounding rainforest and experience life on the water at a floating raft house.',
    ],
    overnightTitle: 'Overnight tours from Khao Lak',
    overnightCopy: [],
    extra: 'khao-lak' as const,
    relatedTitle: 'Continue planning your trip',
    related: [
      { href: '/tours', label: 'All Cheow Lan Lake tours' },
      { href: '/day-trip-vs-overnight', label: 'Day trips vs overnight stays' },
      { href: '/entrance-fees', label: 'Cheow Lan Lake entrance fees' },
      { href: '/experiences', label: 'Things to do at Cheow Lan Lake' },
      { href: '/from', label: 'All departure towns' },
    ],
    officialNote: 'Check current park regulations and entrance fees before your visit.',
    calloutTitle: 'Find your Cheow Lan Lake adventure from Khao Lak',
    calloutNote: 'Compare day trips, included activities and transportation options to find the perfect excursion for your Khao Lak holiday.',
  },
  'khao-sok': {
    facts: [
      { label: 'Departure', value: 'Khao Sok village' },
      { label: 'Lake access', value: 'Road transfer and longtail boat' },
      { label: 'Available experience', value: 'Overnight lake tour' },
    ],
    introTitle: 'Getting from Khao Sok village to Cheow Lan Lake',
    intro: [
      'Khao Sok village and Cheow Lan Lake are two different areas of Khao Sok National Park. If you\'re staying near the national park headquarters, you\'ll need to travel by road to the Ratchaprapha Dam area before continuing by boat.',
      'Some lake tours include this transfer, while others start near Ban Ta Khun or the lake pier. Check the meeting location before booking.',
    ],
    dayTitle: 'Day trips from Khao Sok village',
    dayCopy: [],
    overnightTitle: 'Overnight tours from Khao Sok',
    overnightCopy: [
      'Spend two days exploring the lake and a night surrounded by rainforest in a floating bungalow. Overnight packages can combine accommodation, longtail boat sightseeing, kayaking, cave exploration and meals.',
      'Compare cabin facilities, included transfers and national park fees before choosing your experience.',
    ],
    extra: 'khao-sok' as const,
    relatedTitle: 'Explore more Cheow Lan Lake experiences',
    related: [
      { href: '/floating-bungalows', label: 'Floating bungalows and raft houses' },
      { href: '/tours/day-trips', label: 'Cheow Lan Lake day trips' },
      { href: '/tours/overnight', label: 'Overnight lake tours' },
      { href: '/entrance-fees', label: 'National park entrance fees' },
      { href: '/from', label: 'All departure towns' },
    ],
    officialNote: '',
    calloutTitle: 'Find your perfect Cheow Lan Lake experience',
    calloutNote: 'Choose your departure location, travel style, budget and available time to discover the lake experience that suits your trip.',
  },
} as const;

export function generateStaticParams() {
  return Object.keys(towns).map((town) => ({ town }));
}

export async function generateMetadata({ params }: Props) {
  const { town } = await params;
  const page = towns[town as TownSlug];
  if (!page) return {};
  return { ...pageMetadata(page.title, page.description, `/from/${page.slug}`), title: { absolute: page.title } };
}

export default async function TownPage({ params }: Props) {
  const { town } = await params;
  const page = towns[town as TownSlug];
  if (!page) notFound();
  const copy = townPages[page.slug];
  const listings = toursFrom(page.slug as Departure);
  const day = listings.filter((entry) => entry.duration === 'full-day' || entry.duration === 'half-day');
  const overnight = listings.filter((entry) => entry.duration === '2-days' || entry.duration === '3-plus');

  return (
    <GuideShell
      eyebrow={page.eyebrow}
      title={page.h1}
      lead={page.lead}
      image={page.image}
      crumbs={[{ href: '/from', label: 'Where to start' }, { href: `/from/${page.slug}`, label: page.name }]}
      facts={[...copy.facts]}
      compareLabel={page.compareLabel}
      compareHref={page.slug === 'khao-sok' ? '/tours' : `/tours?departure=${page.slug}`}
      related={[...copy.related]}
      showAside={false}
      faq={townFaqs(page.slug as Departure)}
      callout={{
        title: copy.calloutTitle,
        note: copy.calloutNote,
        action: 'Open the trip planner',
      }}
      fullWidth={(
        <>
          {day.length > 0 && (
            <section>
              <h2>{copy.dayTitle}</h2>
              {copy.dayCopy.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              <AffiliateNote />
              <TourCollection entries={day} variant="horizontal" />
            </section>
          )}
          {copy.extra === 'khao-lak' && (
            <section>
              <h2>Which Cheow Lan Lake day trip should you choose?</h2>
              <div className="decision-grid">
                <article className="decision-card">
                  <h3>Scenic lake and freshwater pools</h3>
                  <p>Combine your lake adventure with a visit to Nam Rad, a freshwater nature attraction surrounded by tropical forest.</p>
                </article>
                <article className="decision-card">
                  <h3>Limestone cliffs and caves</h3>
                  <p>Choose an itinerary focused on exploring Cheow Lan Lake by longtail boat, visiting limestone caves and enjoying lunch at a floating raft house.</p>
                </article>
              </div>
            </section>
          )}
          {overnight.length > 0 && (
            <section>
              <h2>{copy.overnightTitle}</h2>
              {copy.overnightCopy.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              {day.length === 0 && <AffiliateNote />}
              <TourCollection entries={overnight} variant="horizontal" />
            </section>
          )}
          {!listings.length && (
            <section>
              <h2>Reviewed tours from {page.name}</h2>
              <EmptyCatalog title={`No reviewed tours currently start in ${page.name}`} />
            </section>
          )}
          {copy.extra === 'phuket' && (
            <section>
              <h2>Day trip or overnight stay from Phuket?</h2>
              <p>Choose a day trip if you want to return to your Phuket accommodation the same evening. Choose an overnight experience if you want more time on the lake and the opportunity to stay surrounded by nature.</p>
              <p className="inline-links">
                <Link href="/day-trip-vs-overnight">Compare day trips and overnight stays</Link>
                <Link href="/floating-bungalows">Explore floating bungalows</Link>
              </p>
            </section>
          )}
          {copy.extra === 'krabi' && (
            <section>
              <h2>Combine Khao Sok rainforest and Cheow Lan Lake</h2>
              <p>If you have more time, a multi-day tour allows you to experience both the rainforest around Khao Sok village and the spectacular landscapes of Cheow Lan Lake.</p>
              <p>Combine jungle trekking and wildlife watching with longtail boat trips, cave exploration and a night in floating accommodation.</p>
              <p className="inline-links">
                <Link href="/tours/overnight">Explore overnight tours</Link>
                <Link href="/floating-bungalows">Compare floating bungalows</Link>
              </p>
            </section>
          )}
          {copy.extra === 'khao-lak' && (
            <section>
              <h2>Prefer to spend the night on Cheow Lan Lake?</h2>
              <p>For a more immersive experience, consider an overnight floating bungalow package. Some operators may offer onward transfers or additional pickup options from Khao Lak.</p>
              <p>Check transportation arrangements before booking.</p>
              <p className="inline-links">
                <Link href="/tours/overnight">Explore overnight tours</Link>
                <Link href="/floating-bungalows">Compare floating bungalows</Link>
              </p>
            </section>
          )}
          {copy.extra === 'khao-sok' && (
            <>
              <section>
                <h2>Day trip or overnight lake stay?</h2>
                <p>A day trip is ideal if you want to explore the lake while keeping your accommodation in Khao Sok village. An overnight tour lets you experience the quieter evenings and mornings on the water.</p>
                <ul className="check-list">
                  <li><strong>Day trip:</strong> Explore the lake and return to your village accommodation.</li>
                  <li><strong>Overnight tour:</strong> Stay in a floating bungalow and spend more time on the lake.</li>
                  <li><strong>Combined itinerary:</strong> Experience the rainforest around Khao Sok village before continuing to Cheow Lan Lake.</li>
                </ul>
                <p className="inline-links"><Link href="/day-trip-vs-overnight">Compare day trips and overnight stays</Link></p>
              </section>
              <section>
                <h2>Before booking your lake tour</h2>
                <ul className="check-list">
                  <li>Check whether pickup from your Khao Sok accommodation is included.</li>
                  <li>Confirm the exact departure and return locations.</li>
                  <li>Compare floating bungalow facilities and bathroom arrangements.</li>
                  <li>Check whether national park and cave entrance fees are included.</li>
                  <li>Confirm kayaking, meals and other planned activities.</li>
                </ul>
              </section>
            </>
          )}
          <section>
            <h2>{copy.relatedTitle}</h2>
            <ul className="guide-link-list">
              {copy.related.map((item) => (
                <li key={item.href}><Link href={item.href}>{item.label} <ArrowRight size={15} /></Link></li>
              ))}
            </ul>
          </section>
          {copy.officialNote ? (
            <section>
              <h2>Official park information</h2>
              <p>{copy.officialNote}</p>
              <p className="inline-links">
                <a href="https://portal.dnp.go.th/Content/nationalpark?contentId=35043">Khao Sok National Park <ArrowUpRight size={15} /></a>
                <Link href="/entrance-fees">National park entrance fees</Link>
              </p>
            </section>
          ) : null}
        </>
      )}
    >
      <div>
        <h2>{copy.introTitle}</h2>
        {copy.intro.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
      </div>
    </GuideShell>
  );
}
