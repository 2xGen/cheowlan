import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { AffiliateNote, TourCollection } from '@/components/tour-card';
import { EmptyCatalog } from '@/components/empty-catalog';
import { GuideShell } from '@/components/guide-shell';
import { floatingStays } from '@/lib/catalog';
import { floatingBungalowFaqs } from '@/lib/faqs';
import { pageMetadata } from '@/lib/site';

const title = 'Cheow Lan Lake Floating Bungalows & Khao Sok Lake Resorts';
const description = 'Compare floating bungalows on Cheow Lan Lake, from basic bamboo raft houses to comfortable lake stays. Find accommodation, facilities and overnight packages that suit your budget.';

export const metadata = { ...pageMetadata(title, description, '/floating-bungalows'), title: { absolute: title } };

export default function FloatingBungalowsPage() {
  const basic = floatingStays.filter((tour) => tour.accommodationType === 'basic');
  const superior = floatingStays.filter((tour) => tour.accommodationType === 'superior');
  const unspecified = floatingStays.filter((tour) => tour.accommodationType === 'unspecified');

  return (
    <GuideShell
      eyebrow="Stay on the water · Khao Sok"
      title="Cheow Lan Lake floating bungalows"
      lead="Wake up surrounded by emerald waters, tropical rainforest and towering limestone mountains. Compare floating bungalows, traditional raft houses and overnight packages on Cheow Lan Lake to find a stay that suits your budget and comfort preferences."
      image="bungalows"
      crumbs={[{ href: '/floating-bungalows', label: 'Floating bungalows' }]}
      facts={[
        { label: 'Accommodation', value: 'Floating bungalows and raft houses' },
        { label: 'Stay duration', value: 'One or more nights on the lake' },
        { label: 'Comfort options', value: 'From basic cabins to air-conditioned accommodation' },
      ]}
      primaryLabel="Find my floating bungalow"
      compareLabel="Compare overnight stays"
      compareHref="/tours/overnight"
      related={[
        { href: '/tours/overnight', label: 'Cheow Lan Lake overnight tours' },
        { href: '/khao-sok-vs-cheow-lan-lake', label: 'Khao Sok village vs floating bungalow' },
        { href: '/cost', label: 'Cheow Lan Lake trip costs' },
        { href: '/entrance-fees', label: 'National park entrance fees' },
      ]}
      showAside={false}
      faq={floatingBungalowFaqs()}
      callout={{
        title: 'Find your perfect stay on Cheow Lan Lake',
        note: 'From rustic bamboo cabins to comfortable floating accommodation, choose a lake experience that matches your travel style and budget.',
        action: 'Open the trip planner',
      }}
      fullWidth={(
        <>
          <section>
            <h2>Basic floating bungalows</h2>
            <p>Enjoy a closer connection to nature in traditional floating accommodation. Basic raft houses are ideal for adventurous travelers who value the lake experience more than hotel-style comforts.</p>
            <p>Facilities vary between properties, so check bathroom arrangements, electricity and ventilation before booking.</p>
            <AffiliateNote note="We may earn a commission when you book through our affiliate links, at no extra cost to you. All experiences are operated by independent providers." />
            {basic.length ? <TourCollection entries={basic} variant="horizontal" /> : <EmptyCatalog title="No basic floating bungalows are listed yet" />}
          </section>
          <section>
            <h2>Superior floating bungalows</h2>
            <p>Looking for a little more comfort without missing out on the floating bungalow experience?</p>
            <p>Compare upgraded accommodation options and overnight packages. Check the specific room category to understand which facilities and amenities are included.</p>
            {superior.length ? <TourCollection entries={superior} variant="horizontal" /> : <EmptyCatalog title="No superior floating bungalows are listed yet" />}
          </section>
          <section>
            <h2>More floating bungalow stays and overnight packages</h2>
            <p>Discover additional ways to spend the night on Cheow Lan Lake, including overnight tours from Phuket, Krabi and Khao Sok, as well as multi-day adventures combining the lake and surrounding rainforest.</p>
            <p>These packages include floating accommodation, but room categories and facilities vary by operator.</p>
            {unspecified.length ? <TourCollection entries={unspecified} variant="horizontal" /> : <EmptyCatalog title="No other floating stays are listed yet" />}
          </section>
          <section>
            <h2>What to check before booking a floating bungalow</h2>
            <ul className="check-list">
              <li><strong>Bathroom:</strong> Private or shared facilities.</li>
              <li><strong>Air conditioning:</strong> Whether it is available and during which hours.</li>
              <li><strong>Electricity:</strong> When power is available in your room.</li>
              <li><strong>Meals:</strong> Which meals and drinks are included.</li>
              <li><strong>Transfers:</strong> Whether hotel pickup and boat transport are included.</li>
              <li><strong>Activities:</strong> Kayaking, wildlife safaris, cave visits or guided walks.</li>
              <li><strong>Additional costs:</strong> National park fees and other charges.</li>
            </ul>
            <p>Compare the complete package price, rather than the accommodation alone.</p>
          </section>
          <section>
            <h2>Explore more overnight options</h2>
            <ul className="guide-link-list">
              <li><Link href="/tours/overnight">Cheow Lan Lake overnight tours <ArrowRight size={15} /></Link></li>
              <li><Link href="/khao-sok-vs-cheow-lan-lake">Khao Sok village vs floating bungalow <ArrowRight size={15} /></Link></li>
              <li><Link href="/cost">Cheow Lan Lake trip costs <ArrowRight size={15} /></Link></li>
              <li><Link href="/entrance-fees">National park entrance fees <ArrowRight size={15} /></Link></li>
            </ul>
          </section>
        </>
      )}
    >
      <div>
        <h2>Find the right floating bungalow for your trip</h2>
        <p>Staying in a floating bungalow is one of the most memorable ways to experience Cheow Lan Lake. Accommodation ranges from simple bamboo cabins to more comfortable rooms with additional facilities.</p>
        <p>Most options featured here are overnight packages that combine accommodation with boat transport, meals and guided activities. Compare the room facilities as well as the complete itinerary before choosing your stay.</p>
      </div>
    </GuideShell>
  );
}
