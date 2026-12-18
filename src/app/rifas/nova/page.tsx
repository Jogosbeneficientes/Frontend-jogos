import { AdminCampaignNotice } from '@/presentation/components/ui/AdminCampaignNotice';

export const metadata = { title: 'Criar nova rifa | Casa São Domingos Sávio' };

export default function Page() {
  return <AdminCampaignNotice campaign="rifa" returnTo="/rifas" />;
}
