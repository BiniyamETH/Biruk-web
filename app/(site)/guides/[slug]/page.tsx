import { DetailPage } from '@/components/DetailPage';
import { getEntry, getSlugs } from '@/lib/content';
import { pageMetadata } from '@/lib/seo';

interface Props {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export const generateStaticParams = () => getSlugs('guides');

export async function generateMetadata({ params }: Props) {
  const { page, path } = getEntry('guides', (await params).slug);
  return pageMetadata({ title: page.title, description: page.description, path, type: 'article' });
}

export default async function Page({ params }: Props) {
  return <DetailPage entry={getEntry('guides', (await params).slug)} />;
}
