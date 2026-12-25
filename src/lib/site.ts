import type { Metadata } from 'next';

export const name = 'CheowLanLake.org';
export const origin = 'https://cheowlanlake.org';
export const description = 'Plan your Cheow Lan Lake adventure in Thailand. Compare floating bungalows, day trips, overnight tours and excursions from Phuket, Krabi, Khao Lak and Khao Sok.';
export const socialImage = { url: '/images/social.jpg', width: 1200, height: 630, alt: 'Limestone karsts rising from Cheow Lan Lake in Khao Sok National Park, Thailand' };

export function pageMetadata(title: string, pageDescription: string, path: string, noindex = false): Metadata {
  const url = new URL(path, origin).href;
  return {
    title,
    description: pageDescription,
    alternates: { canonical: url },
    ...(noindex ? { robots: { index: false, follow: true } } : {}),
    openGraph: { type: 'website', siteName: name, locale: 'en_US', title, description: pageDescription, url, images: [socialImage] },
    twitter: { card: 'summary_large_image', title, description: pageDescription, images: [socialImage] },
  };
}

export function notFoundMetadata(title: string, pageDescription: string): Metadata {
  return {
    title,
    description: pageDescription,
    robots: { index: false, follow: true },
    openGraph: { type: 'website', siteName: name, locale: 'en_US', title, description: pageDescription, images: [socialImage] },
    twitter: { card: 'summary_large_image', title, description: pageDescription, images: [socialImage] },
  };
}
