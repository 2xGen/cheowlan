import { pageMetadata } from '@/lib/site';

const description = 'How the CheowLanLake.org planner handles your choices and how external booking links work.';
export const metadata = pageMetadata('Privacy', description, '/privacy');

export default function PrivacyPage() {
  return (
    <div className="wrap inner-page">
      <header className="page-intro"><p className="eyebrow">Site information</p><h1>Privacy</h1><p>{description}</p></header>
      <div className="guide-prose narrow">
        <div><h2>Planner choices</h2><p>The planner, tour filters and comparison put choices in the page URL so you can share the same results. We do not ask for your name, contact details, account or payment information.</p></div>
        <div><h2>Visitor analytics</h2><p>We use Vercel Web Analytics to count visitors and page views. Vercel Analytics is designed to work without advertising cookies.</p></div>
        <div><h2>Website requests</h2><p>Our hosting infrastructure can receive standard technical request information such as IP addresses, requested URLs, and browser details to serve and operate the site.</p></div>
        <div><h2>Third-party websites</h2><p>When you follow a booking or official-source link, another website handles your visit under its own privacy and booking rules. Booking links may include affiliate attribution.</p></div>
      </div>
    </div>
  );
}
