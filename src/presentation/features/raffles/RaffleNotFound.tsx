import Link from 'next/link';
import { PageHeading } from '@/presentation/components/ui/PageHeading';

export function RaffleNotFound() {
  return (
    <>
      <PageHeading
        eyebrow="RIFA NÃO ENCONTRADA"
        title="Esta rifa não está disponível"
        description="Confira as rifas disponíveis e escolha uma campanha ativa."
      />
      <Link className="btn btn-primary" href="/rifas">Voltar para rifas</Link>
    </>
  );
}
