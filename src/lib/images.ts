function stock(slug: string, alt: string) {
  return { src: `/images/${slug}.webp`, alt, credit: 'Stock photo supplied for this site.' };
}

export const images = {
  hero: stock('cheow-lan-lake-hero', 'Limestone karsts rising from the turquoise water of Cheow Lan Lake, Thailand'),
  mountains: stock('cheow-lan-lake-mountains', 'A longtail boat at a wooden pier on Cheow Lan Lake with limestone mountains behind'),
  canoe: stock('cheow-lan-lake-canoe', 'View from a canoe on Cheow Lan Lake toward misty limestone cliffs'),
  bungalows: stock('cheow-lan-floating-bungalows', 'A row of floating bungalows on Cheow Lan Lake below forested limestone cliffs'),
  rafts: stock('cheow-lan-raft-houses', 'Raft houses on Cheow Lan Lake framed by rainforest and limestone cliffs'),
  tourBoat: stock('cheow-lan-tour-boat', 'A tour boat crossing Cheow Lan Lake between steep limestone cliffs'),
  longtail: stock('cheow-lan-longtail-boat', 'A longtail boat leaving a wake on Cheow Lan Lake beside a tall limestone karst'),
  limestone: stock('cheow-lan-limestone-boat', 'View from a longtail boat toward limestone towers on Cheow Lan Lake'),
} as const;

export type ImageKey = keyof typeof images;
