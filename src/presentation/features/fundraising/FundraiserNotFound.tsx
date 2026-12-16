import Link from 'next/link';
import { PageHeading } from '@/presentation/components/ui/PageHeading';

export function FundraiserNotFound() {
  return (
    <>
      <PageHeading
        eyebrow="VAQUINHA NÃO ENCONTRADA"
        title="Esta vaquinha não está disponível"
        description="Confira as vaquinhas disponíveis e escolha uma campanha ativa."
      />
      <Link className="btn btn-primary" href="/vaquinha">Voltar para vaquinhas</Link>
    </>
  );
}
