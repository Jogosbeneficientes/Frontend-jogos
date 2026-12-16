import { FundraiserContributionLoader } from '@/presentation/features/fundraising/FundraiserContribution';

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <FundraiserContributionLoader id={id} />;
}
