import { BingoDetails } from '@/presentation/features/bingo/BingoDetails';
export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <BingoDetails id={id} />;
}
