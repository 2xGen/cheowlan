import Image from 'next/image';
import Link from 'next/link';
import { GuideShell } from '@/components/guide-shell';
import { images } from '@/lib/images';
import { pageMetadata } from '@/lib/site';

const title = 'Khao Sok vs Cheow Lan Lake';
const description = 'Khao Sok village or a Cheow Lan Lake floating bungalow? Compare the park headquarters area with a night on the lake.';

export const metadata = { ...pageMetadata(title, description, '/khao-sok-vs-cheow-lan-lake'), title: { absolute: title } };

export default function VillageVsLakePage() {
  return (
    <GuideShell
      eyebrow="Where to stay"
      title="Khao Sok vs Cheow Lan Lake"
      lead={description}
      image="rafts"
      crumbs={[{ href: '/khao-sok-vs-cheow-lan-lake', label: 'Khao Sok vs Cheow Lan Lake' }]}
      related={[
        { href: '/from/khao-sok', label: 'Tours from Khao Sok' },
        { href: '/floating-bungalows', label: 'Floating bungalows' },
        { href: '/tours/overnight', label: 'Overnight tours' },
      ]}
    >
      <div>
        <h2>The village and the lake are different places</h2>
        <p>Khao Sok village sits by the national park headquarters and is used for rainforest walks and land-based hotels. Cheow Lan Lake is the reservoir behind Ratchaprapha Dam, reached by a separate road transfer and then a boat. Staying in the village does not put you on the water overnight.</p>
        <div className="compare-split" style={{ marginTop: 16 }}>
          <figure>
            <div className="compare-split-photo"><Image src={images.mountains.src} alt={images.mountains.alt} fill sizes="(max-width: 760px) 100vw, 360px" /></div>
            <figcaption><strong>Khao Sok village</strong>Land base near the park headquarters. Lake trips still need a pier transfer.</figcaption>
          </figure>
          <figure>
            <div className="compare-split-photo"><Image src={images.bungalows.src} alt={images.bungalows.alt} fill sizes="(max-width: 760px) 100vw, 360px" /></div>
            <figcaption><strong>Cheow Lan Lake</strong>Boat access and floating bungalows on the reservoir.</figcaption>
          </figure>
        </div>
        <p className="inline-links"><Link href="/from/khao-sok">Tours from Khao Sok village</Link><Link href="/floating-bungalows">Compare floating bungalows</Link></p>
      </div>
    </GuideShell>
  );
}
