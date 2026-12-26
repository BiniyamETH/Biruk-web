import { DetailPage } from '@/components/DetailPage';
import { getEntry, getSlugs } from '@/lib/content';
import { pageMetadata } from '@/lib/seo';

interface Props {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export const generateStaticParams = () => getSlugs('websites');

export async function generateMetadata({ params }: Props) {
  const { page, path } = getEntry('websites', (await params).slug);
  return pageMetadata({ title: page.title, description: page.description, path });
}

export default async function Page({ params }: Props) {
  return <DetailPage entry={getEntry('websites', (await params).slug)} />;
}
