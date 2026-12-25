import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight, MapPin } from 'lucide-react';
import { PlannerCallout } from '@/components/chrome';
import { EmptyCatalog } from '@/components/empty-catalog';
import { FaqList } from '@/components/faq-list';
import { PlannerForm } from '@/components/planner-form';
import { TourCollection } from '@/components/tour-card';
import { featuredTours } from '@/lib/catalog';
import { homeFaqs } from '@/lib/faqs';
import { images } from '@/lib/images';
import { pageMetadata } from '@/lib/site';

const title = 'Cheow Lan Lake, Thailand – Tours, Floating Bungalows & Trip Planner';
const description = 'Plan your Cheow Lan Lake adventure in Thailand. Compare floating bungalows, day trips, overnight tours and excursions from Phuket, Krabi, Khao Lak and Khao Sok.';

export const metadata = {
  ...pageMetadata(title, description, '/'),
  title: { absolute: title },
};

const adventures = [
  { href: '/tours/day-trips', image: images.limestone, kicker: 'Same-day boat trip', title: 'Day trips', text: 'Explore limestone cliffs, hidden coves, caves and floating restaurants before returning to your accommodation.' },
  { href: '/tours/overnight', image: images.tourBoat, kicker: 'Guided lake packages', title: 'Overnight tours', text: 'Spend a night in a floating bungalow and enjoy more time on the lake, with activities such as kayaking, jungle walks and wildlife watching.' },
  { href: '/floating-bungalows', image: images.bungalows, kicker: 'Stay on the water', title: 'Floating bungalows & resorts', text: 'Compare accommodation options, from simple bamboo raft houses to comfortable floating resorts.' },
];

const towns = [
  { href: '/from/phuket', title: 'Phuket', note: 'Day trips and overnight lake adventures.' },
  { href: '/from/krabi', title: 'Krabi & Ao Nang', note: 'Guided lake excursions and floating bungalow packages.' },
  { href: '/from/khao-lak', title: 'Khao Lak', note: 'Scenic lake tours and nature experiences.' },
  { href: '/from/khao-sok', title: 'Khao Sok village', note: 'Combine your rainforest stay with a visit to the lake.' },
];

const discover = [
  { image: images.mountains, title: 'Limestone cliffs', text: 'Cruise between towering limestone formations rising above the emerald lake.' },
  { image: images.canoe, title: 'Kayaking', text: 'Explore quieter corners of the lake and enjoy the scenery at your own pace.' },
  { image: images.rafts, title: 'Floating bungalows', text: 'Experience a different kind of accommodation surrounded by nature.' },
  { image: images.longtail, title: 'Longtail boat trips', text: 'Discover the lake’s scenic waterways, hidden coves and remote raft houses.' },
];

export default function HomePage() {
  const featured = featuredTours;
  return (
    <>
      <section className="hero">
        <Image src={images.hero.src} alt={images.hero.alt} fill priority sizes="100vw" />
        <div className="hero-shade" />
        <div className="wrap hero-inner">
          <div className="hero-copy">
            <p className="hero-location">Southern Thailand · Khao Sok</p>
            <h1>Cheow Lan Lake, Thailand</h1>
            <p className="hero-summary">Discover emerald waters, towering limestone cliffs and floating bungalows in one of southern Thailand’s most spectacular natural settings. Find the perfect lake adventure for your travel style and budget.</p>
            <div className="hero-actions">
              <Link href="/plan" className="button button-sand">Plan my trip <ArrowRight size={17} /></Link>
              <Link href="/tours" className="hero-link">Explore lake tours <ArrowUpRight size={16} /></Link>
            </div>
          </div>
        </div>
        <p className="wrap hero-caption"><span /> Khao Sok National Park · Cheow Lan Lake</p>
      </section>

      <div className="wrap">
        <div className="planning-desk">
          <PlannerForm home />
          <aside className="planning-note">
            <div className="planning-note-photo"><Image src={images.bungalows.src} alt={images.bungalows.alt} fill sizes="(max-width: 760px) 40vw, 280px" /></div>
            <div className="planning-note-body">
              <h2>Spend a day on the lake or wake up on the water</h2>
              <p>Explore Cheow Lan Lake on a day trip or experience its peaceful mornings and evenings with an overnight stay in a floating bungalow.</p>
              <Link href="/day-trip-vs-overnight">Compare day trips and overnight stays <ArrowRight size={15} /></Link>
            </div>
          </aside>
        </div>
      </div>

      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <div>
              <h2>Choose your lake adventure</h2>
              <p>From scenic longtail boat trips to multi-day rainforest adventures, discover the different ways to experience Cheow Lan Lake.</p>
            </div>
          </div>
          <div className="guide-grid">
            {adventures.map((item) => (
              <div className="guide-stack" key={item.href}>
                <Link className="guide-card" href={item.href}>
                  <Image src={item.image.src} alt={item.image.alt} fill sizes="(max-width: 760px) 100vw, 360px" />
                  <div className="guide-card-info"><p>{item.kicker}</p><h3>{item.title}</h3></div>
                  <span className="guide-arrow"><ArrowRight size={18} /></span>
                </Link>
                <p>{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="base-section">
        <div className="wrap base-layout">
          <div>
            <h2>Where are you staying?</h2>
            <p className="section-detail">Cheow Lan Lake can be visited from several popular destinations in southern Thailand. Choose your departure town to compare tours and transportation options.</p>
            <Link className="text-link" href="/from">Explore all departure options <ArrowRight size={16} /></Link>
          </div>
          <div className="departure-list">
            {towns.map((town) => (
              <Link className="departure-link" href={town.href} key={town.href}>
                <span className="departure-icon"><MapPin size={16} /></span>
                <span><strong>{town.title}</strong><small>{town.note}</small></span>
                <ArrowRight size={16} />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <div>
              <h2>Popular Cheow Lan Lake tours</h2>
              <p>Compare guided boat tours, overnight adventures and multi-day experiences from independent tour operators.</p>
            </div>
            <Link className="text-link section-link" href="/tours">Explore all tours <ArrowRight size={16} /></Link>
          </div>
          {featured.length ? <TourCollection entries={featured} /> : <EmptyCatalog title="Tour listings are being prepared" />}
        </div>
      </section>

      <section className="section">
        <div className="wrap home-split">
          <div>
            <p className="eyebrow">Day trip vs overnight stay</p>
            <h2>Cheow Lan Lake day trip vs overnight stay</h2>
            <p className="section-detail">Not sure how much time to spend at Cheow Lan Lake? Choose the experience that fits your itinerary.</p>
            <div className="decision-grid">
              <article className="decision-card">
                <h3>Day trip</h3>
                <ul>
                  <li>Discover the lake by longtail boat.</li>
                  <li>Enjoy included activities such as kayaking, cave visits or swimming.</li>
                  <li>Return to your accommodation the same day.</li>
                </ul>
              </article>
              <article className="decision-card">
                <h3>Overnight tour</h3>
                <ul>
                  <li>Sleep in a floating bungalow on the lake.</li>
                  <li>Enjoy additional time surrounded by rainforest and limestone mountains.</li>
                  <li>Compare room facilities, meals and included activities before booking.</li>
                </ul>
              </article>
            </div>
            <p className="inline-links"><Link href="/day-trip-vs-overnight">Compare day trips and overnight tours</Link><Link href="/khao-sok-vs-cheow-lan-lake">Khao Sok village vs Cheow Lan Lake</Link></p>
          </div>
          <div className="compare-split-photo home-split-photo">
            <Image src={images.mountains.src} alt={images.mountains.alt} fill sizes="(max-width: 760px) 100vw, 520px" />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <div>
              <p className="eyebrow">Discover the lake</p>
              <h2>Discover what makes Cheow Lan Lake special</h2>
              <p>Also known as Khao Sok Lake, Cheow Lan Lake offers dramatic limestone scenery, rainforest adventures and unforgettable experiences on the water.</p>
            </div>
            <Link className="text-link section-link" href="/experiences">Discover all things to do <ArrowRight size={16} /></Link>
          </div>
          <ul className="experience-grid">
            {discover.map((item) => (
              <li className="experience-card" key={item.title}>
                <div className="experience-photo"><Image src={item.image.src} alt={item.image.alt} fill sizes="(max-width: 760px) 100vw, 260px" /></div>
                <div className="experience-copy"><h3>{item.title}</h3><p>{item.text}</p></div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <FaqList items={homeFaqs} />
        </div>
      </section>

      <section className="section closing-section">
        <div className="wrap">
          <PlannerCallout
            title="Your Cheow Lan Lake adventure starts here"
            note="Whether you’re looking for a scenic day trip, an overnight adventure or a relaxing floating resort stay, find the experience that suits you."
            action="Plan my trip"
          />
        </div>
      </section>
    </>
  );
}
