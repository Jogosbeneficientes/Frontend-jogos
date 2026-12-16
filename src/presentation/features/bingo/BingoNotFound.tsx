import Link from 'next/link';
import { PageHeading } from '@/presentation/components/ui/PageHeading';

export function BingoNotFound() {
  return (
    <>
      <PageHeading
        eyebrow="BINGO NÃO ENCONTRADO"
        title="Esta sessão não está disponível"
        description="Confira as sessões de bingo disponíveis."
      />
      <Link className="btn btn-primary" href="/bingo">Voltar para bingo</Link>
    </>
  );
}
