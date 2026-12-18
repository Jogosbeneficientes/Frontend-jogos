import { CheckCircle2, ShieldCheck } from 'lucide-react';

const TRUST_POINTS = ['Pagamento processado pelo servidor', 'Confirmação via provedor Pix', 'Solidariedade que transforma'];

export function TrustCard() {
  return (
    <aside className="trust-card">
      <ShieldCheck size={30} />
      <h3>Contribua com confiança</h3>
      <p>Sua contribuição apoia a continuidade das ações da Casa São Domingos Sávio.</p>
      {TRUST_POINTS.map((point) => (
        <div key={point}><CheckCircle2 /> {point}</div>
      ))}
      <img src="/images/casa-sao-domingos-savio.png" alt="Casa São Domingos Sávio" />
    </aside>
  );
}
