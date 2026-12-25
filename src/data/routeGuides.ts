import siteContent from './siteContent.json';

export interface RouteGuide {
  slug: string;
  originId: string;
  destId: string;
  originName: string;
  destName: string;
  category: 'domestic' | 'international';
  title: string;
  metaDescription: string;
  roadKm: number;
  directKm: number;
  estimatedDrive: string;
  estimatedBus: string;
  estimatedFlight: string;
  highways: string[];
  borderGate?: string;
  tollInfo: string;
  summary: string;
  paragraphs: string[];
  restStops: { name: string; kmMark: string; note: string }[];
  drivingTips: string[];
  bestSeason: string;
  alternativeRoute: string;
}

export interface BorderGate {
  name: string;
  country: string;
  city: string;
  usage: string;
}

export interface RegionalGuide {
  name: string;
  emoji: string;
  summary: string;
  examples: string[];
}

export interface SiteFaq {
  q: string;
  a: string;
}

export const ROUTE_GUIDES: RouteGuide[] = siteContent.ROUTE_GUIDES as RouteGuide[];
export const BORDER_GATES: BorderGate[] = siteContent.BORDER_GATES as BorderGate[];
export const REGIONAL_GUIDES: RegionalGuide[] = siteContent.REGIONAL_GUIDES as RegionalGuide[];
export const SITE_FAQS: SiteFaq[] = siteContent.SITE_FAQS as SiteFaq[];
