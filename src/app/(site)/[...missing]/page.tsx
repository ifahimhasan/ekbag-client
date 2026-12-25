import { notFound } from 'next/navigation';

/** Any unknown address shows the 404 page together with the normal header. */
export default function MissingPage() {
  notFound();
}
