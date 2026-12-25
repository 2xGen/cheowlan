import { images } from '@/lib/images';
import { pageMetadata } from '@/lib/site';

const description = 'About the stock photos displayed on CheowLanLake.org.';
export const metadata = pageMetadata('Photo credits', description, '/photo-credits');

export default function CreditsPage() {
  return (
    <div className="wrap inner-page">
      <header className="page-intro"><p className="eyebrow">Sources & licensing</p><h1>Photo credits</h1><p>{description}</p></header>
      <ul className="credit-list">
        {Object.values(images).map((image) => (
          <li key={image.src}><strong>{image.alt}</strong><p>{image.credit}</p></li>
        ))}
      </ul>
      <p className="section-detail">The social preview uses a crop of the homepage hero. Tour cards display operator listing photos via the Viator Partner API. Those cards are labeled “Tour photo via Viator”.</p>
    </div>
  );
}
