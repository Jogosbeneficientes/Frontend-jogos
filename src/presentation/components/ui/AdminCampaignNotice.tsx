import Link from 'next/link';
import { PageHeading } from './PageHeading';

interface AdminCampaignNoticeProps {
  campaign: 'rifa' | 'bingo' | 'vaquinha';
  returnTo: string;
}

export function AdminCampaignNotice({ campaign, returnTo }: AdminCampaignNoticeProps) {
  return (
    <>
      <PageHeading
        eyebrow="GESTÃO DE CAMPANHAS"
        title="Cadastro restrito à administração"
        description={`O cadastro de ${campaign} não está disponível na área pública.`}
      />
      <div className="inline-alert alert-info" role="status">
        Para publicar uma campanha, use a API administrativa autenticada do backend. Formulários locais antigos foram desativados e não criavam campanhas compráveis.
      </div>
      <Link href={returnTo} className="btn btn-outline-dark">Voltar</Link>
    </>
  );
}
