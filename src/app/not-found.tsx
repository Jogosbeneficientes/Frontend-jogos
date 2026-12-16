import Link from 'next/link';
import { PageHeading } from '@/presentation/components/ui/PageHeading';

export default function NotFound() {
  return (
    <>
      <PageHeading
        eyebrow="PÁGINA NÃO ENCONTRADA"
        title="Não encontramos esta página"
        description="O endereço pode ter mudado. Volte ao início para continuar."
      />
      <Link className="btn btn-primary" href="/inicio">Voltar ao início</Link>
    </>
  );
}
