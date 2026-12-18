import { AdminCampaignNotice } from '@/presentation/components/ui/AdminCampaignNotice';

export const metadata = { title: 'Gestão de bingo | Casa São Domingos Sávio' };

export default function Page() {
  return <AdminCampaignNotice campaign="bingo" returnTo="/bingo" />;
}
