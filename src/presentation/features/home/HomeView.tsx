import React from 'react';
import Link from 'next/link';
import { ChevronRight, Grid3X3, HandHeart, Ticket } from 'lucide-react';
import { container } from '@/infrastructure/container';
import { HomeIndicators } from './HomeIndicators';

const ACTIONS = [
  { href: '/rifas', icon: Ticket, tone: 'blue-bg', title: 'Rifas', text: 'Escolha seus números e concorra aos prêmios disponíveis.', cta: 'Conhecer rifas' },
  { href: '/vaquinha', icon: HandHeart, tone: 'green-bg', title: 'Vaquinha solidária', text: 'Faça uma contribuição e ajude a manter nossas ações.', cta: 'Contribuir' },
  { href: '/bingo', icon: Grid3X3, tone: 'orange-bg', title: 'Bingo', text: 'Participe do bingo beneficente e acompanhe sua cartela.', cta: 'Ver bingo' },
];

export async function HomeView() {
  let summary = null;
  try {
    summary = await container.getPlatformSummary.execute();
  } catch (error) {
    console.error('Falha ao carregar os indicadores da página inicial:', error);
  }

  return (
    <div className="home-page">
      <section className="home-hero home-hero-photo">
        <img className="home-hero-image" src="/images/home-hero.png" alt="Representação de São Domingos Sávio diante de uma igreja" />
        <div className="home-hero-shade" />
        <div className="hero-copy">
          <span className="eyebrow light">JUNTOS PODEMOS FAZER A DIFERENÇA</span>
          <h1>Participe dos nossos <em>jogos beneficentes</em></h1>
          <p>Com sua participação, você ajuda a Casa São Domingos Sávio a continuar realizando um trabalho de cuidado, acolhimento e transformação.</p>
          <div className="hero-actions">
            <Link className="btn btn-green" href="/rifas">Ver rifas disponíveis <ChevronRight size={17} /></Link>
            <Link className="btn btn-outline-light" href="/vaquinha">Apoiar a instituição</Link>
          </div>
        </div>
      </section>

      <HomeIndicators summary={summary} />

      <section className="section-block">
        <div className="section-heading">
          <div>
            <span className="eyebrow">ESCOLHA COMO PARTICIPAR</span>
            <h2>Nossas ações beneficentes</h2>
            <p>Encontre uma forma de contribuir e fazer parte desta iniciativa.</p>
          </div>
        </div>
        <div className="action-grid">
          {ACTIONS.map(({ href, icon: Icon, tone, title, text, cta }) => (
            <Link key={href} href={href} className="action-card">
              <div className={`action-icon ${tone}`}><Icon /></div>
              <div>
                <h3>{title}</h3>
                <p>{text}</p>
                <b>{cta} <ChevronRight size={15} /></b>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="institution-band">
        <img src="/images/casa-sao-domingos-fachada.png" alt="Fachada da Casa São Domingos Sávio" />
        <div>
          <span className="eyebrow light">NOSSA INSTITUIÇÃO</span>
          <h2>Solidariedade que aproxima pessoas.</h2>
          <p>Cada participação ajuda a fortalecer a missão da Casa São Domingos Sávio. Obrigado por fazer parte dessa corrente do bem.</p>
        </div>
      </section>
    </div>
  );
}
