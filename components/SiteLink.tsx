import Link from 'next/link';
import type { ComponentProps } from 'react';

/**
 * Internal link with prefetching off: pages carry dozens of links, and prefetching
 * them all would cost visitors on slow phones and 3G.
 */
export function SiteLink(props: ComponentProps<typeof Link>) {
  return <Link prefetch={false} {...props} />;
}
