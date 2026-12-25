import { GuideShell } from '@/components/guide-shell';
import { pageMetadata } from '@/lib/site';

const title = 'Cheow Lan Lake Entrance Fees & National Park Tickets';
const description = 'Cheow Lan Lake entrance fees and Khao Sok National Park tickets. Check official sources and confirm current cash rates before you travel.';

export const metadata = { ...pageMetadata(title, description, '/entrance-fees'), title: { absolute: title } };

export default function FeesPage() {
  return (
    <GuideShell
      eyebrow="Park tickets"
      title="Cheow Lan Lake entrance fees"
      lead={description}
      image="mountains"
      crumbs={[{ href: '/entrance-fees', label: 'Entrance fees' }]}
      facts={[
        { label: 'Park', value: 'Khao Sok National Park' },
        { label: 'Official table date', value: '2 June 2023' },
        { label: 'Payment', value: 'Confirm cash rules on site' },
      ]}
      related={[
        { href: '/cost', label: 'Tour prices' },
        { href: '/from', label: 'How to get there' },
        { href: '/tours', label: 'Compare tours' },
      ]}
    >
      <div>
        <h2>What the official fee table lists</h2>
        <p>Thailand’s Department of National Parks published a national park entrance-fee table dated 2 June 2023. For Khao Sok, that table lists 200 baht for a foreign adult, 100 baht for a foreign child, 40 baht for a Thai adult and 20 baht for a Thai child. The official Khao Sok park page also tells visitors to keep the receipt for inspection.</p>
        <div className="station-table-wrap">
          <table className="station-table">
            <thead><tr><th>Visitor</th><th>Adult</th><th>Child</th></tr></thead>
            <tbody>
              <tr><th>Foreign visitor</th><td>200 THB</td><td>100 THB</td></tr>
              <tr><th>Thai visitor</th><td>40 THB</td><td>20 THB</td></tr>
            </tbody>
          </table>
        </div>
        <p className="small-note">Source: DNP entrance-fee catalog, table updated 2 June 2023. Confirm the current rate at the ticket window before travel.</p>
      </div>
      <div>
        <h2>Lake visits can involve more than one ticket window</h2>
        <p>The park headquarters near Khao Sok village and the Ratchaprapha Dam lake area are separate visitor zones. Later published reports describe a different lake-side rate, a pier service charge and a Coral Cave fee. Those extra charges are not listed on the June 2023 national table used above, so this site does not treat them as confirmed official prices. Ask the ticket office, or check whether your tour includes park fees, before you go.</p>
        <div className="guide-note"><p>Keep cash in Thai baht unless the ticket window confirms another method. There is no ATM on the lake itself.</p></div>
      </div>
    </GuideShell>
  );
}
