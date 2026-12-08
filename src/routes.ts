export type PagePath =
  | '/'
  | '/rooms'
  | '/facilities'
  | '/gallery'
  | '/location'
  | '/book';

export interface RouteMeta {
  path: PagePath;
  label: string;
  titleSuffix: string;
}

export const ROUTES: RouteMeta[] = [
  { path: '/', label: 'Home', titleSuffix: 'Budget Stay in Erragadda, Hyderabad' },
  { path: '/rooms', label: 'Rooms', titleSuffix: 'Rooms & Indicative Rates' },
  { path: '/facilities', label: 'Facilities', titleSuffix: 'Facilities & Guest Services' },
  { path: '/gallery', label: 'Gallery', titleSuffix: 'Photographs & Property Spaces' },
  { path: '/location', label: 'Location', titleSuffix: 'Location, Address & Directions' },
  { path: '/book', label: 'Book Now', titleSuffix: 'WhatsApp Booking Enquiry' },
];

export function normalizePagePath(pathname: string): PagePath {
  const cleaned = pathname.replace(/\/+$/, '') || '/';
  const match = ROUTES.find((r) => r.path === cleaned);
  return match ? match.path : '/';
}
