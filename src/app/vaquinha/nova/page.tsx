import { AdminCampaignNotice } from '@/presentation/components/ui/AdminCampaignNotice';

export const metadata = { title: 'Criar vaquinha | Casa São Domingos Sávio' };

export default function Page() {
  return <AdminCampaignNotice campaign="vaquinha" returnTo="/vaquinha" />;
}
