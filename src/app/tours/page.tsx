import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { AffiliateNote } from '@/components/tour-card';
import { CatalogBrowser } from '@/components/catalog-browser';
import { PlannerCallout } from '@/components/chrome';
import { FaqList } from '@/components/faq-list';
import { reviewedTours } from '@/lib/catalog';
import { catalogSearchParams, filterCatalog, readCatalogFilters } from '@/lib/catalog-filters';
import { toursFaqs } from '@/lib/faqs';
import type { Query } from '@/lib/planner';
import { pageMetadata } from '@/lib/site';

const title = 'Cheow Lan Lake Tours | Compare Day Trips & Overnight Tours';
const description = 'Compare Cheow Lan Lake tours, boat trips and floating bungalow packages from Phuket, Krabi, Khao Lak and Khao Sok. Find prices, reviews and availability.';

type Props = { searchParams: Promise<Query> };

export async function generateMetadata({ searchParams }: Props) {
  return { ...pageMetadata(title, description, '/tours', catalogSearchParams(await searchParams)), title: { absolute: title } };
}

export default async function ToursPage({ searchParams }: Props) {
  const query = await searchParams;
  const filters = readCatalogFilters(query);
  const tours = filterCatalog(reviewedTours, filters);
  const itemList = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Cheow Lan Lake tours',
    numberOfItems: tours.length,
    itemListElement: tours.map((tour, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      url: tour.url,
      name: tour.title,
    })),
  };

  return (
    <div className="wrap inner-page tours-page">
      <header className="page-intro tours-intro">
        <p className="eyebrow">Explore Khao Sok National Park</p>
        <h1>Cheow Lan Lake Tours</h1>
        <p>Explore Thailand’s spectacular limestone mountains, emerald waters and floating bungalows. Compare Cheow Lan Lake boat tours, full-day excursions and overnight adventures from independent tour operators.</p>
        <p>Find the right tour for your departure location, travel style and budget.</p>
        <p className="tours-count">{reviewedTours.length} tour {reviewedTours.length === 1 ? 'option' : 'options'} · Day trips & overnight stays</p>
      </header>
      <AffiliateNote />
      <CatalogBrowser tours={tours} filters={filters} action="/tours" />

      <section className="tours-section" aria-labelledby="tour-fit-heading">
        <h2 id="tour-fit-heading">Which Cheow Lan Lake tour is right for you?</h2>
        <div className="tours-choice-grid">
          <article className="decision-card">
            <h3>Full-day lake tours</h3>
            <p>Explore the limestone formations by longtail boat, enjoy lunch at a floating raft house and discover caves, kayaking or swimming on selected itineraries.</p>
            <p>Ideal for travelers staying in Phuket, Krabi or Khao Lak who want to return to their accommodation the same day.</p>
            <p className="inline-links"><Link href="/tours/day-trips">Explore day trips <ArrowRight size={16} /></Link></p>
          </article>
          <article className="decision-card">
            <h3>Overnight floating bungalow tours</h3>
            <p>Spend a night on Cheow Lan Lake surrounded by rainforest and limestone mountains. Compare packages with basic bamboo bungalows, superior accommodation, meals and guided activities.</p>
            <p>Ideal for travelers who want more time on the lake.</p>
            <p className="inline-links"><Link href="/tours/overnight">Explore overnight tours <ArrowRight size={16} /></Link></p>
          </article>
          <article className="decision-card">
            <h3>Multi-day Khao Sok adventures</h3>
            <p>Combine Cheow Lan Lake with rainforest walks, jungle accommodation and guided activities in the wider Khao Sok National Park.</p>
            <p>Ideal for travelers looking for a more complete nature experience.</p>
            <p className="inline-links"><Link href="/tours?duration=3-plus">Explore multi-day tours <ArrowRight size={16} /></Link></p>
          </article>
        </div>
      </section>

      <section className="tours-section" aria-labelledby="tour-departure-heading">
        <h2 id="tour-departure-heading">Compare Cheow Lan Lake tours by departure location</h2>
        <ul className="tours-departures">
          <li><Link href="/from/phuket">From Phuket</Link>: Full-day excursions and overnight lake packages.</li>
          <li><Link href="/from/krabi">From Krabi and Ao Nang</Link>: Boat tours, floating bungalow stays and jungle adventures.</li>
          <li><Link href="/from/khao-lak">From Khao Lak</Link>: Full-day lake trips and selected combined excursions.</li>
          <li><Link href="/from/khao-sok">From Khao Sok village</Link>: Lake adventures and overnight packages.</li>
          <li><Link href="/tours?departure=pier">From the lake area</Link>: Packages starting near Ban Ta Khun or Ratchaprapha Dam, ideal for travelers arranging their own transport.</li>
        </ul>
      </section>

      <section className="tours-section" aria-labelledby="tour-compare-heading">
        <h2 id="tour-compare-heading">What to compare before booking</h2>
        <ul className="tours-compare-list">
          <li>Departure location and included transfers</li>
          <li>Time spent on Cheow Lan Lake</li>
          <li>Included meals and activities</li>
          <li>National park and cave entrance fees</li>
          <li>Floating bungalow facilities</li>
          <li>Cancellation conditions</li>
          <li>Traveler ratings and reviews</li>
        </ul>
        <p className="inline-links">
          <Link href="/day-trip-vs-overnight">Day trip vs overnight</Link>
          <Link href="/entrance-fees">Entrance fees</Link>
          <Link href="/cost">Tour prices</Link>
          <Link href="/compare">Compare tours</Link>
        </p>
      </section>

      <FaqList items={toursFaqs()} />
      <PlannerCallout
        title="Not sure which tour to choose?"
        note="Tell us where you’re staying, how long you want to explore and what kind of experience you prefer. Find matching Cheow Lan Lake tours with our independent trip planner."
        action="Plan my trip"
      />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(itemList).replace(/</g, '\\u003c') }} />
    </div>
  );
}
