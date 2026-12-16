import { RaffleDetailsLoader } from '@/presentation/features/raffles/RaffleDetails';

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <RaffleDetailsLoader id={id} />;
}
