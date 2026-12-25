import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { AffiliateNote, TourCollection } from '@/components/tour-card';
import { GuideShell } from '@/components/guide-shell';
import { kayakingTours } from '@/lib/catalog';
import { experienceFaqs } from '@/lib/faqs';
import { images } from '@/lib/images';
import { pageMetadata } from '@/lib/site';

const title = 'Things to Do at Cheow Lan Lake – Boat Tours, Caves & Kayaking';
const description = 'Discover the best things to do at Cheow Lan Lake, from scenic longtail boat trips and kayaking to cave exploration, floating bungalows and wildlife watching.';

export const metadata = { ...pageMetadata(title, description, '/experiences'), title: { absolute: title } };

const items = [
  { image: images.longtail, title: 'Longtail boat trips', text: 'Cruise through emerald waters surrounded by limestone mountains, including the famous Three Brothers rock formations featured in many lake tours.' },
  { image: images.canoe, title: 'Kayaking', text: 'Paddle along the shoreline, explore sheltered areas and enjoy the peaceful surroundings. Many day trips and overnight packages offer kayaking.' },
  { image: images.limestone, title: 'Cave exploration', text: 'Discover another side of Cheow Lan Lake with guided visits to attractions such as Diamond Cave or Coral Cave. Cave access and additional fees depend on your itinerary.' },
  { image: images.bungalows, title: 'Floating bungalow stays', text: 'Wake up surrounded by rainforest and limestone cliffs. An overnight stay gives you more time to enjoy the lake beyond a traditional day trip.' },
  { image: images.rafts, title: 'Wildlife watching', text: 'Explore a landscape rich in rainforest wildlife. Boat safaris and guided nature walks offer opportunities to look for birds, monkeys and other animals in their natural surroundings.' },
];

export default function ExperiencesPage() {
  return (
    <GuideShell
      eyebrow="Explore Khao Sok Lake"
      title="Things to do at Cheow Lan Lake"
      lead="Cruise between dramatic limestone cliffs, explore rainforest caves, paddle across emerald waters or spend the night in a floating bungalow. Discover the experiences that make Cheow Lan Lake such a special destination in southern Thailand."
      image="limestone"
      crumbs={[{ href: '/experiences', label: 'Things to do' }]}
      compareLabel="Compare lake tours"
      related={[
        { href: '/tours/day-trips', label: 'Day trips to Cheow Lan Lake' },
        { href: '/tours/overnight', label: 'Overnight tours and floating bungalow stays' },
        { href: '/day-trip-vs-overnight', label: 'Compare day trips and overnight experiences' },
        { href: '/from', label: 'Find tours from your departure town' },
      ]}
      showAside={false}
      faq={experienceFaqs}
      callout={{
        title: 'Find the Cheow Lan Lake experience that suits you',
        note: 'From relaxing boat trips to active overnight adventures, discover the best options for your travel plans.',
        action: 'Open the trip planner',
      }}
      fullWidth={(
        <>
          <section>
            <h2>Choose your Cheow Lan Lake activities</h2>
            <ul className="experience-grid experience-grid-five" style={{ marginTop: 16 }}>
              {items.map((item) => (
                <li className="experience-card" key={item.title}>
                  <div className="experience-photo"><Image src={item.image.src} alt={item.image.alt} fill sizes="(max-width: 760px) 100vw, 280px" /></div>
                  <div className="experience-copy"><h3>{item.title}</h3><p>{item.text}</p></div>
                </li>
              ))}
            </ul>
            <p className="small-note" style={{ marginTop: 12 }}>Wildlife sightings are never guaranteed.</p>
          </section>
          <section>
            <h2>Cheow Lan Lake tours with kayaking</h2>
            <p>Combine a scenic boat cruise with time on the water in a kayak. Compare day trips and overnight experiences that include kayaking in their itinerary.</p>
            <p>Choose your departure town, preferred trip duration and budget to find a suitable experience.</p>
            <AffiliateNote />
            <TourCollection entries={kayakingTours} variant="horizontal" />
            <p className="inline-links"><Link href="/tours/day-trips">Explore all day trips</Link><Link href="/tours">Compare all lake tours</Link></p>
          </section>
          <section>
            <h2>Plan more of your lake adventure</h2>
            <ul className="guide-link-list">
              <li><Link href="/tours/day-trips">Day trips to Cheow Lan Lake <ArrowRight size={15} /></Link></li>
              <li><Link href="/tours/overnight">Overnight tours and floating bungalow stays <ArrowRight size={15} /></Link></li>
              <li><Link href="/day-trip-vs-overnight">Compare day trips and overnight experiences <ArrowRight size={15} /></Link></li>
              <li><Link href="/from">Find tours from your departure town <ArrowRight size={15} /></Link></li>
            </ul>
          </section>
          <section>
            <h2>Park information and entrance fees</h2>
            <p>Cheow Lan Lake experiences may include different park permits, entrance fees and activity charges. Check what is included in your tour before booking.</p>
            <p className="inline-links">
              <Link href="/entrance-fees">Cheow Lan Lake entrance fees</Link>
              <a href="https://portal.dnp.go.th/Content/nationalpark?contentId=35043">Official Khao Sok National Park information <ArrowUpRight size={15} /></a>
            </p>
          </section>
        </>
      )}
    >
      <div>
        <h2>Discover Cheow Lan Lake by boat</h2>
        <p>A longtail boat trip is at the heart of most Cheow Lan Lake experiences. Explore the reservoir’s limestone formations, rainforest-covered shores and floating raft houses, with additional activities depending on your chosen itinerary.</p>
        <p>Whether you have a few hours or several days, there are different ways to experience the lake.</p>
      </div>
    </GuideShell>
  );
}
