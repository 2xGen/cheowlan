import Link from 'next/link';
import type { FaqItem } from '@/components/faq-list';
import { dayTrips, floatingStays, isDayTrip, isFloatingStay, toursFrom, type Departure, type Tour } from '@/lib/catalog';

function minUsd(tours: readonly Tour[]) {
  const amounts = tours.flatMap((tour) => (
    tour.price?.currency === 'USD' && tour.price.unit === 'person' && tour.price.amount > 0
      ? [tour.price.amount]
      : []
  ));
  return amounts.length ? Math.min(...amounts) : null;
}

function aroundUsd(amount: number | null) {
  return amount == null ? null : `$${Math.round(amount)}`;
}

function priceOrListings(amount: number | null) {
  return aroundUsd(amount) ?? 'the starting prices shown on the listings';
}

export const homeFaqs: FaqItem[] = [
  {
    question: 'Where is Cheow Lan Lake?',
    answer: <p>Cheow Lan Lake, also known as Cheow Larn Lake or Khao Sok Lake, is located in Khao Sok National Park in Surat Thani Province, southern Thailand. It is known for its dramatic limestone mountains, rainforest and floating bungalows. See <Link href="/from">how to get to Cheow Lan Lake</Link> from the main departure towns.</p>,
    plain: 'Cheow Lan Lake, also known as Cheow Larn Lake or Khao Sok Lake, is located in Khao Sok National Park in Surat Thani Province, southern Thailand. It is known for its dramatic limestone mountains, rainforest and floating bungalows.',
  },
  {
    question: 'Is Cheow Lan Lake worth visiting?',
    answer: <p>Cheow Lan Lake is especially worth visiting if you enjoy nature, spectacular scenery, boat trips, kayaking and wildlife watching. Staying overnight in a floating bungalow offers a different experience from visiting on a day trip. Compare both options on the <Link href="/day-trip-vs-overnight">day trip vs overnight stay</Link> page.</p>,
    plain: 'Cheow Lan Lake is especially worth visiting if you enjoy nature, spectacular scenery, boat trips, kayaking and wildlife watching. Staying overnight in a floating bungalow offers a different experience from visiting on a day trip.',
  },
  {
    question: 'Is Cheow Lan Lake the same as Khao Sok National Park?',
    answer: <p>Cheow Lan Lake is part of Khao Sok National Park. However, the lake and the national park headquarters near Khao Sok village are in different locations and offer different experiences. Read the <Link href="/khao-sok-vs-cheow-lan-lake">Khao Sok village vs Cheow Lan Lake</Link> comparison before you choose a base.</p>,
    plain: 'Cheow Lan Lake is part of Khao Sok National Park. However, the lake and the national park headquarters near Khao Sok village are in different locations and offer different experiences.',
  },
  {
    question: 'How many days should I spend at Cheow Lan Lake?',
    answer: <p>One day is enough for a boat tour and selected lake activities. A two-day, one-night trip gives you the opportunity to stay in a floating bungalow and experience the lake in the evening and early morning. Compare <Link href="/tours/day-trips">day trips</Link> and <Link href="/tours/overnight">overnight tours</Link> if you are still deciding.</p>,
    plain: 'One day is enough for a boat tour and selected lake activities. A two-day, one-night trip gives you the opportunity to stay in a floating bungalow and experience the lake in the evening and early morning.',
  },
  {
    question: 'Can you visit Cheow Lan Lake without staying overnight?',
    answer: <p>Yes. Day tours are available from Phuket, Krabi, Khao Lak and the Khao Sok area. Depending on the itinerary, they can include longtail boat sightseeing, lunch, kayaking and cave visits. Browse the current <Link href="/tours/day-trips">Cheow Lan Lake day trips</Link>.</p>,
    plain: 'Yes. Day tours are available from Phuket, Krabi, Khao Lak and the Khao Sok area. Depending on the itinerary, they can include longtail boat sightseeing, lunch, kayaking and cave visits.',
  },
];

export const experienceFaqs: FaqItem[] = [
  {
    question: 'What are the best things to do at Cheow Lan Lake?',
    answer: <p>Popular activities include longtail boat tours, kayaking, swimming, cave exploration, wildlife watching, visiting the Three Brothers limestone formations and staying overnight in a floating bungalow. Start with the activity cards on this page, then compare <Link href="/tours">lake tours</Link> that match your plans.</p>,
    plain: 'Popular activities include longtail boat tours, kayaking, swimming, cave exploration, wildlife watching, visiting the Three Brothers limestone formations and staying overnight in a floating bungalow.',
  },
  {
    question: 'Can you swim in Cheow Lan Lake?',
    answer: <p>Swimming is offered on many lake tours and floating bungalow stays. Swim only in designated or operator-approved areas and follow local safety instructions.</p>,
    plain: 'Swimming is offered on many lake tours and floating bungalow stays. Swim only in designated or operator-approved areas and follow local safety instructions.',
  },
  {
    question: 'Can you kayak on Cheow Lan Lake?',
    answer: <p>Yes. Kayaking is included in selected day trips and overnight packages. Some floating resorts also provide kayaks for their guests. The kayaking tours listed above show current options that include time on the water.</p>,
    plain: 'Yes. Kayaking is included in selected day trips and overnight packages. Some floating resorts also provide kayaks for their guests.',
  },
  {
    question: 'What caves can you visit at Cheow Lan Lake?',
    answer: <p>Diamond Cave and Coral Cave are among the cave experiences featured on lake itineraries. The cave visited depends on the tour, route and current access conditions. Check the listing and <Link href="/entrance-fees">entrance fees</Link> before you book.</p>,
    plain: 'Diamond Cave and Coral Cave are among the cave experiences featured on lake itineraries. The cave visited depends on the tour, route and current access conditions.',
  },
  {
    question: 'What animals can you see at Cheow Lan Lake?',
    answer: <p>The surrounding rainforest is home to monkeys, hornbills and other tropical wildlife. Wildlife sightings can occur during boat trips and guided forest walks, but they are never guaranteed.</p>,
    plain: 'The surrounding rainforest is home to monkeys, hornbills and other tropical wildlife. Wildlife sightings can occur during boat trips and guided forest walks, but they are never guaranteed.',
  },
];

export function toursFaqs(): FaqItem[] {
  const dayFrom = priceOrListings(minUsd(dayTrips));
  const floatingFrom = priceOrListings(minUsd(floatingStays));
  return [
    {
      question: 'How much does a Cheow Lan Lake tour cost?',
      answer: <p>Full-day tours currently listed on CheowLanLake.org start at around {dayFrom} per person. Overnight floating bungalow packages start at approximately {floatingFrom} per person, with more comprehensive packages costing several hundred dollars. Prices vary by departure location, accommodation and inclusions. See dated amounts on the <Link href="/cost">trip costs</Link> page.</p>,
      plain: `Full-day tours currently listed on CheowLanLake.org start at around ${dayFrom} per person. Overnight floating bungalow packages start at approximately ${floatingFrom} per person, with more comprehensive packages costing several hundred dollars. Prices vary by departure location, accommodation and inclusions.`,
    },
    {
      question: 'What is included in a Cheow Lan Lake tour?',
      answer: <p>Most lake tours include longtail boat sightseeing and guided activities. Depending on the package, hotel transfers, lunch, kayaking, cave visits, entrance fees and overnight accommodation may also be included. Compare <Link href="/tours/day-trips">day trips</Link> and <Link href="/tours/overnight">overnight tours</Link> for the current listings.</p>,
      plain: 'Most lake tours include longtail boat sightseeing and guided activities. Depending on the package, hotel transfers, lunch, kayaking, cave visits, entrance fees and overnight accommodation may also be included.',
    },
    {
      question: 'What is the best Cheow Lan Lake tour?',
      answer: <p>The best tour depends on where you are staying, how much time you have and what you want to experience. Choose a <Link href="/tours/day-trips">day trip</Link> for sightseeing, an <Link href="/tours/overnight">overnight package</Link> for a floating bungalow stay, or a multi-day adventure for a combination of lake and rainforest activities.</p>,
      plain: 'The best tour depends on where you are staying, how much time you have and what you want to experience. Choose a day trip for sightseeing, an overnight package for a floating bungalow stay, or a multi-day adventure for a combination of lake and rainforest activities.',
    },
    {
      question: 'Are national park entrance fees included in Cheow Lan Lake tours?',
      answer: <p>Some tour operators include national park entrance fees in their advertised prices, while others require visitors to pay separately. Additional cave fees may also apply. Check the inclusions on each tour before booking, and read the <Link href="/entrance-fees">entrance fees</Link> guide.</p>,
      plain: 'Some tour operators include national park entrance fees in their advertised prices, while others require visitors to pay separately. Additional cave fees may also apply. Check the inclusions on each tour before booking.',
    },
    {
      question: 'Do I need to book Cheow Lan Lake tours in advance?',
      answer: <p>Booking in advance is recommended, particularly if you want to stay overnight in a specific floating bungalow or travel during a busy holiday period.</p>,
      plain: 'Booking in advance is recommended, particularly if you want to stay overnight in a specific floating bungalow or travel during a busy holiday period.',
    },
    {
      question: 'Are Cheow Lan Lake tours suitable for families?',
      answer: <p>Many lake excursions can be suitable for families. However, age restrictions, boat access, cave activities and overnight accommodation vary between operators. Check the requirements of your selected tour before booking.</p>,
      plain: 'Many lake excursions can be suitable for families. However, age restrictions, boat access, cave activities and overnight accommodation vary between operators. Check the requirements of your selected tour before booking.',
    },
  ];
}

export function floatingBungalowFaqs(): FaqItem[] {
  const from = priceOrListings(minUsd(floatingStays));
  return [
    {
      question: 'How much does it cost to stay in a floating bungalow at Cheow Lan Lake?',
      answer: <p>Prices vary considerably depending on cabin facilities, transfers, meals and included activities. Budget floating bungalow packages start at around {from} per person among the options listed here, while packages with additional services or longer transfers can cost several hundred dollars. Compare dated amounts on the <Link href="/cost">trip costs</Link> page.</p>,
      plain: `Prices vary considerably depending on cabin facilities, transfers, meals and included activities. Budget floating bungalow packages start at around ${from} per person among the options listed here, while packages with additional services or longer transfers can cost several hundred dollars.`,
    },
    {
      question: 'Do Cheow Lan Lake floating bungalows have private bathrooms?',
      answer: <p>Some floating bungalows have private bathrooms, while more basic raft houses use shared facilities. Check the specific accommodation included in your package before booking.</p>,
      plain: 'Some floating bungalows have private bathrooms, while more basic raft houses use shared facilities. Check the specific accommodation included in your package before booking.',
    },
    {
      question: 'Do floating bungalows have air conditioning?',
      answer: <p>Selected floating bungalows offer air conditioning, while simpler accommodation may only provide fans. Electricity and air conditioning may operate during limited hours.</p>,
      plain: 'Selected floating bungalows offer air conditioning, while simpler accommodation may only provide fans. Electricity and air conditioning may operate during limited hours.',
    },
    {
      question: 'Are meals included in floating bungalow packages?',
      answer: <p>Many guided overnight packages include meals during the lake stay. The number of meals and included drinks varies by operator and package. Compare the full itinerary on the <Link href="/tours/overnight">overnight tours</Link> page.</p>,
      plain: 'Many guided overnight packages include meals during the lake stay. The number of meals and included drinks varies by operator and package.',
    },
    {
      question: 'Can you book a floating bungalow without booking a tour?',
      answer: <p>Some floating resorts offer accommodation directly, while others are commonly booked as part of guided packages. If you book accommodation separately, check boat transfers, park entrance fees and activity costs. Most options featured on this site are overnight packages rather than room-only bookings.</p>,
      plain: 'Some floating resorts offer accommodation directly, while others are commonly booked as part of guided packages. If you book accommodation separately, check boat transfers, park entrance fees and activity costs.',
    },
  ];
}

export const fromFaqs: FaqItem[] = [
  {
    question: 'How do you get to Cheow Lan Lake?',
    answer: <p>Most visitors travel by road to the Ratchaprapha Dam area and continue onto the lake by boat. Organized tours can include road transfers from popular destinations in southern Thailand. Choose a departure town above, or start with <Link href="/from/phuket">Phuket</Link>, <Link href="/from/krabi">Krabi</Link>, <Link href="/from/khao-lak">Khao Lak</Link> or <Link href="/from/khao-sok">Khao Sok village</Link>.</p>,
    plain: 'Most visitors travel by road to the Ratchaprapha Dam area and continue onto the lake by boat. Organized tours can include road transfers from popular destinations in southern Thailand.',
  },
  {
    question: 'Where is the main pier for Cheow Lan Lake?',
    answer: <p>The main departure area is near Ratchaprapha Dam in Ban Ta Khun, Surat Thani Province. Some operators require visitors to meet at a separate office before continuing to the pier. See <Link href="/tours?departure=pier">tours starting near the lake</Link> if you are arranging your own road transport.</p>,
    plain: 'The main departure area is near Ratchaprapha Dam in Ban Ta Khun, Surat Thani Province. Some operators require visitors to meet at a separate office before continuing to the pier.',
  },
  {
    question: 'What is the best place to stay before visiting Cheow Lan Lake?',
    answer: <p>Khao Sok village is a convenient base for combining rainforest activities with a lake visit. Khao Lak, Phuket and Krabi are also popular departure destinations for organized tours. Compare <Link href="/khao-sok-vs-cheow-lan-lake">Khao Sok village and Cheow Lan Lake</Link> if you are choosing where to sleep.</p>,
    plain: 'Khao Sok village is a convenient base for combining rainforest activities with a lake visit. Khao Lak, Phuket and Krabi are also popular departure destinations for organized tours.',
  },
  {
    question: 'Can you drive to Cheow Lan Lake yourself?',
    answer: <p>Yes, you can arrange your own road transport to the Ratchaprapha Dam area. You will still need to arrange a boat to explore the lake or reach floating accommodation.</p>,
    plain: 'Yes, you can arrange your own road transport to the Ratchaprapha Dam area. You will still need to arrange a boat to explore the lake or reach floating accommodation.',
  },
  {
    question: 'Do Cheow Lan Lake tours include hotel pickup?',
    answer: <p>Many tours departing from Phuket, Krabi and Khao Lak include hotel pickup within specified areas. Other tours require you to meet at an operator office or designated departure point. Check the pickup notes on each listing before you book.</p>,
    plain: 'Many tours departing from Phuket, Krabi and Khao Lak include hotel pickup within specified areas. Other tours require you to meet at an operator office or designated departure point.',
  },
];

export function townFaqs(slug: Departure): FaqItem[] {
  const listings = toursFrom(slug);
  const dayFrom = priceOrListings(minUsd(listings.filter(isDayTrip)));
  const overnightFrom = priceOrListings(minUsd(listings.filter((tour) => !isDayTrip(tour))));
  const floatingFrom = priceOrListings(minUsd(listings.filter(isFloatingStay)));

  if (slug === 'phuket') {
    return [
      {
        question: 'Can you visit Cheow Lan Lake on a day trip from Phuket?',
        answer: <p>Yes. Full-day tours from Phuket combine a road transfer with a longtail boat trip on the lake. Selected itineraries also include kayaking, caves, lunch and additional sightseeing. The day trips listed on this page are the current Phuket options.</p>,
        plain: 'Yes. Full-day tours from Phuket combine a road transfer with a longtail boat trip on the lake. Selected itineraries also include kayaking, caves, lunch and additional sightseeing.',
      },
      {
        question: 'Is Cheow Lan Lake worth the journey from Phuket?',
        answer: <p>Cheow Lan Lake offers a completely different landscape from Phuket’s beaches. It is a worthwhile excursion for travelers interested in rainforest scenery, limestone mountains and outdoor activities, although the transfer makes it a long day. An <Link href="/tours/overnight">overnight tour</Link> is the more relaxed option if you have the time.</p>,
        plain: 'Cheow Lan Lake offers a completely different landscape from Phuket\'s beaches. It is a worthwhile excursion for travelers interested in rainforest scenery, limestone mountains and outdoor activities, although the transfer makes it a long day.',
      },
      {
        question: 'How much is a Cheow Lan Lake tour from Phuket?',
        answer: <p>The day trips listed here start at approximately {dayFrom} per person. Overnight packages including floating accommodation start at around {floatingFrom} per person. Prices vary by date and package. See all dated amounts on the <Link href="/cost">trip costs</Link> page.</p>,
        plain: `The day trips listed here start at approximately ${dayFrom} per person. Overnight packages including floating accommodation start at around ${floatingFrom} per person. Prices vary by date and package.`,
      },
      {
        question: 'Can you stay overnight at Cheow Lan Lake when traveling from Phuket?',
        answer: <p>Yes. Two-day packages are available from Phuket, including options with floating bungalow accommodation, meals and lake activities. Check the actual accommodation, as some overnight packages use land-based lodges or tented camps instead. Compare room types on the <Link href="/floating-bungalows">floating bungalows</Link> page.</p>,
        plain: 'Yes. Two-day packages are available from Phuket, including options with floating bungalow accommodation, meals and lake activities. Check the actual accommodation, as some overnight packages use land-based lodges or tented camps instead.',
      },
      {
        question: 'Do Phuket lake tours include hotel transfers?',
        answer: <p>Some packages include hotel pickup, while others depart from a designated meeting point. Check whether your accommodation is within the operator’s pickup area.</p>,
        plain: 'Some packages include hotel pickup, while others depart from a designated meeting point. Check whether your accommodation is within the operator\'s pickup area.',
      },
    ];
  }

  if (slug === 'krabi') {
    return [
      {
        question: 'Can you visit Cheow Lan Lake from Krabi or Ao Nang?',
        answer: <p>Yes. Organized tours operate from Krabi and Ao Nang, offering full-day lake excursions and multi-day packages with floating accommodation. The listings on this page start from the Krabi area.</p>,
        plain: 'Yes. Organized tours operate from Krabi and Ao Nang, offering full-day lake excursions and multi-day packages with floating accommodation.',
      },
      {
        question: 'How much does a Cheow Lan Lake tour from Krabi cost?',
        answer: <p>The day trips listed here start at around {dayFrom} per person. Two-day and three-day packages with floating accommodation start at approximately {floatingFrom} per person. Compare dated prices on the <Link href="/cost">trip costs</Link> page.</p>,
        plain: `The day trips listed here start at around ${dayFrom} per person. Two-day and three-day packages with floating accommodation start at approximately ${floatingFrom} per person.`,
      },
      {
        question: 'Can you visit Cheow Lan Lake and return to Ao Nang on the same day?',
        answer: <p>Yes. Full-day tours are available with road transfers, lake sightseeing and a return to the Krabi area on the same day. See the <Link href="/day-trip-vs-overnight">day trip vs overnight stay</Link> comparison if you are deciding whether to sleep on the lake.</p>,
        plain: 'Yes. Full-day tours are available with road transfers, lake sightseeing and a return to the Krabi area on the same day.',
      },
      {
        question: 'Are there floating bungalow tours from Krabi?',
        answer: <p>Yes. Selected two-day packages include a night in a floating raft house. Longer packages can combine a jungle bungalow stay near Khao Sok with a separate night on Cheow Lan Lake. Check both overnight locations before you book.</p>,
        plain: 'Yes. Selected two-day packages include a night in a floating raft house. Longer packages can combine a jungle bungalow stay near Khao Sok with a separate night on Cheow Lan Lake.',
      },
      {
        question: 'Where do Cheow Lan Lake tours pick up in Krabi?',
        answer: <p>Pickup areas vary by operator. Selected tours offer pickup in Krabi Town, Ao Nang, Klong Muang and Tub Kaek. Confirm that your hotel is inside the listed pickup area.</p>,
        plain: 'Pickup areas vary by operator. Selected tours offer pickup in Krabi Town, Ao Nang, Klong Muang and Tub Kaek.',
      },
    ];
  }

  if (slug === 'khao-lak') {
    return [
      {
        question: 'Can you visit Cheow Lan Lake on a day trip from Khao Lak?',
        answer: <p>Yes. Khao Lak is a practical departure point for a full-day Cheow Lan Lake excursion, with organized tours combining road transfers, longtail boat sightseeing and other activities. The day trips on this page are the current Khao Lak listings.</p>,
        plain: 'Yes. Khao Lak is a practical departure point for a full-day Cheow Lan Lake excursion, with organized tours combining road transfers, longtail boat sightseeing and other activities.',
      },
      {
        question: 'How much does a Cheow Lan Lake tour from Khao Lak cost?',
        answer: <p>The day trips listed here start at approximately {dayFrom} per person. The total price depends on the operator, travel date and included activities. See dated amounts on the <Link href="/cost">trip costs</Link> page.</p>,
        plain: `The day trips listed here start at approximately ${dayFrom} per person. The total price depends on the operator, travel date and included activities.`,
      },
      {
        question: 'Can you combine Cheow Lan Lake with Nam Rad Emerald Pool?',
        answer: <p>Yes. Selected tours from Khao Lak combine a visit to Nam Rad Watershed Creek, often described as the Emerald Pool, with a Cheow Lan Lake boat trip. Check the itinerary on the listing, because not every Khao Lak day trip includes that stop.</p>,
        plain: 'Yes. Selected tours from Khao Lak combine a visit to Nam Rad Watershed Creek, often described as the Emerald Pool, with a Cheow Lan Lake boat trip.',
      },
      {
        question: 'Is Khao Lak or Phuket better for visiting Cheow Lan Lake?',
        answer: <p>Khao Lak is generally closer to Cheow Lan Lake, making it an attractive departure point for a day trip. Phuket also offers day trips and overnight packages. Compare <Link href="/from/phuket">tours from Phuket</Link> if you are staying farther south.</p>,
        plain: 'Khao Lak is generally closer to Cheow Lan Lake, making it an attractive departure point for a day trip. Phuket also offers day trips and overnight packages.',
      },
      {
        question: 'Are overnight lake tours available from Khao Lak?',
        answer: <p>Some overnight packages may offer transfers from Khao Lak, potentially for an additional charge. Confirm the pickup arrangements directly with the operator before booking. Browse <Link href="/tours/overnight">overnight tours</Link> and <Link href="/floating-bungalows">floating bungalows</Link> for current lake stays.</p>,
        plain: 'Some overnight packages may offer transfers from Khao Lak, potentially for an additional charge. Confirm the pickup arrangements directly with the operator before booking.',
      },
    ];
  }

  return [
    {
      question: 'Is Cheow Lan Lake within walking distance of Khao Sok village?',
      answer: <p>No. Khao Sok village is separate from the lake’s main departure area near Ratchaprapha Dam. Visitors generally need a road transfer before boarding a boat. Read <Link href="/khao-sok-vs-cheow-lan-lake">Khao Sok village vs Cheow Lan Lake</Link> for the difference between the two bases.</p>,
      plain: 'No. Khao Sok village is separate from the lake\'s main departure area near Ratchaprapha Dam. Visitors generally need a road transfer before boarding a boat.',
    },
    {
      question: 'Can you book a Cheow Lan Lake tour from Khao Sok village?',
      answer: <p>Yes. Lake excursions and overnight packages are available from the Khao Sok area. Check whether the operator collects passengers in the village or requires them to meet closer to the lake. Pier-start packages are listed separately under <Link href="/tours?departure=pier">tours starting near the lake</Link>.</p>,
      plain: 'Yes. Lake excursions and overnight packages are available from the Khao Sok area. Check whether the operator collects passengers in the village or requires them to meet closer to the lake.',
    },
    {
      question: 'How much does an overnight lake tour from Khao Sok cost?',
      answer: <p>The two-day floating bungalow package currently listed from Khao Sok starts at around {overnightFrom} per person. Park entrance fees and certain activities may be charged separately. Compare other lake stays on the <Link href="/floating-bungalows">floating bungalows</Link> page.</p>,
      plain: `The two-day floating bungalow package currently listed from Khao Sok starts at around ${overnightFrom} per person. Park entrance fees and certain activities may be charged separately.`,
    },
    {
      question: 'Should I stay in Khao Sok village or on Cheow Lan Lake?',
      answer: <p>Choose Khao Sok village for convenient access to rainforest activities and village accommodation. Choose a floating bungalow for limestone scenery, boat trips, kayaking and the experience of sleeping on the water. You can also combine both during a multi-day visit.</p>,
      plain: 'Choose Khao Sok village for convenient access to rainforest activities and village accommodation. Choose a floating bungalow for limestone scenery, boat trips, kayaking and the experience of sleeping on the water. You can also combine both during a multi-day visit.',
    },
    {
      question: 'Do I need to book a separate transfer to Cheow Lan Lake?',
      answer: <p>That depends on your package. Some tours include transport from Khao Sok village, while others start at an operator office near Ban Ta Khun or the lake pier.</p>,
      plain: 'That depends on your package. Some tours include transport from Khao Sok village, while others start at an operator office near Ban Ta Khun or the lake pier.',
    },
  ];
}
