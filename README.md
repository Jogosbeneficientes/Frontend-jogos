# Casa São Domingos Sávio — Jogos Beneficentes (Next.js)

Front-end em **Next.js (App Router) + TypeScript**, organizado em camadas seguindo os princípios **SOLID**. O catálogo público e o checkout usam a API do backend; campanhas compráveis, reservas e cobranças são controladas pelo backend.

## Executar
```bash
npm install
npm run dev
npm test
npm run typecheck
npm run build && npm start
```
Requer Node.js 18.18+ (recomendado 20+).

O backend usa a porta `3000`; o frontend inicia por padrão na `3001`. Não inicie o Next.js na porta `3000`, pois `NEXT_PUBLIC_API_URL` aponta para a API nessa porta.

`npm test` executa testes automatizados de renderização da interface da página inicial, incluindo dados da API e indisponibilidade do backend.

## Arquitetura

```
src/
├─ app/            Roteamento do Next.js. Páginas finas: chamam um caso de uso e renderizam uma View.
├─ presentation/   UI: components/, features/<área>/, hooks/, styles/
├─ application/    Casos de uso (1 classe = 1 ação) e serviços de aplicação
├─ domain/         Entidades, regras puras, validadores e CONTRATOS (interfaces)
├─ infrastructure/ Implementações concretas (repositórios) + container.ts (injeção de dependência)
└─ shared/lib/     Utilitários sem regra de negócio
```

Regra de dependência: `app → presentation → application → domain` e `infrastructure → domain`.
O `domain` não importa nada de React, Next ou storage.

## Onde cada princípio aparece

| Princípio | Aplicação no projeto |
|---|---|
| **S** — Responsabilidade única | Um caso de uso por ação (`submit-donation`, `list-raffles`…); hooks separados por assunto (`use-number-selection`, `use-participant-form`, `use-checkout`); componentes de tela só montam UI. |
| **O** — Aberto/fechado | Novo item de menu em `nav-items.ts`; novo tipo de participação em `participationTypeLabel` + um novo caso de uso, sem alterar os existentes; cards da Home vêm de listas de dados. |
| **L** — Substituição de Liskov | `InMemoryRaffleRepository` pode ser trocado por um `HttpRaffleRepository` sem alterar casos de uso ou telas (ambos cumprem `RaffleRepository`, retornando `Promise`). |
| **I** — Segregação de interfaces | `ParticipationWriter` e `ParticipationReader` são separadas: quem só grava não depende da leitura. Repositórios de rifa e bingo são contratos distintos. |
| **D** — Inversão de dependência | Casos de uso recebem interfaces no construtor; somente `infrastructure/container.ts` conhece as classes concretas. |

## Server × Client Components
- Server: `app/*/page.tsx`, `HomeView`, `RafflesView`, `RaffleCard`, `BingoView`, `Footer`.
- Client (`'use client'`): telas com estado/interação — `RaffleDetails`, `BingoDetails`, `FundraisingView`, `PaymentView`, `Header`.

## API e ambiente
Configure `NEXT_PUBLIC_API_URL` no `.env.local` com a URL base do backend, por exemplo `http://localhost:3000/api/v1`. Para acesso via ngrok, use a URL HTTPS atual do túnel terminando em `/api/v1`. Essa variável é somente o endereço público da API, não uma credencial.

A página inicial consulta `GET /resumo` no backend e apresenta arrecadação total, quantidade de campanhas ativas e a vaquinha em destaque. Se a API falhar, a interface informa que os indicadores estão indisponíveis em vez de mostrar valores de demonstração.


## Rifas e vaquinhas (cadastro, listagem e contribuição)

| Rota | O que faz |
|---|---|
| `/rifas` | Lista as rifas ativas do backend |
| `/rifas/[id]` | Detalhes e escolha de números |
| `/vaquinha` | Lista as vaquinhas ativas do backend |
| `/vaquinha/[id]` | Detalhes e contribuição da vaquinha escolhida |
| `/bingo` | Lista bingos com vendas abertas no backend |
| `/bingo/[id]` | Consulta cartelas disponíveis e seleciona as desejadas |
| `/pagamento` | Cria o pedido no backend e exibe o QR Code Pix dinâmico |
| `/` | Exibe os indicadores públicos retornados por `GET /resumo` |

- As telas públicas leem campanhas e disponibilidade do backend. Campanhas demonstrativas salvas localmente ou no antigo módulo Supabase não podem ser compradas pelo checkout integrado.
- A criação/gestão de campanhas usa as rotas administrativas protegidas do backend. Os antigos formulários locais e repositórios com seeds foram removidos; as APIs Next antigas de bingo permanecem como respostas HTTP 410 para compatibilidade, sem consultar Supabase.
- A cobrança Pix e os dados da participação ficam salvos na sessão atual do navegador para permitir retomar a consulta após recarregar a página. O CPF é solicitado na tela de pagamento e permanece somente em memória durante o envio; não é gravado na sessão. O armazenamento de sessão não substitui a consulta de status ao backend.

## Pagamento Pix
O checkout chama o backend (`POST /api/v1/pedidos`), que reserva os itens, cria a cobrança no provedor configurado e devolve o QR Code Pix. Com Asaas, o total do pedido precisa ser de pelo menos R$ 5,00; o backend rejeita valores menores antes de persistir o pedido. Enquanto o pedido estiver pendente, a interface consulta periodicamente seu status usando o token de consulta do próprio pedido. A confirmação e a liberação de reservas são responsabilidade do webhook e dos serviços do backend.

Configure `NEXT_PUBLIC_API_URL` com a URL base do backend, por exemplo `http://localhost:3000/api/v1`. Para acesso através de um túnel, use a URL HTTPS pública do backend e mantenha `/api/v1` no final.

As credenciais do provedor **não pertencem ao frontend**. No `.env` do backend, configure:

- `PIX_PROVIDER=asaas`
- `ASAAS_API_URL=https://api-sandbox.asaas.com/v3` para sandbox, ou a URL de produção
- `ASAAS_API_KEY` com a chave privada da conta Asaas
- `ASAAS_WEBHOOK_TOKEN` com o token configurado no webhook Asaas

Não configure `PAYMENT_API_KEY`, `ASAAS_API_KEY` ou qualquer chave privada com prefixo `NEXT_PUBLIC_`. O frontend usa somente a URL pública da API.

O endpoint público `GET /api/v1/pagamentos/configuracao` informa qual provedor está selecionado, sem revelar chaves. Quando Asaas está selecionado, o estado da conta vem como `nao_verificada`: a API não testa previamente a existência de chave Pix; um erro de configuração do Asaas é informado no checkout.


## Responsabilidades e segurança
- A chave Asaas e o token de webhook ficam somente no `.env` do backend (`ASAAS_API_KEY`, `ASAAS_WEBHOOK_TOKEN`); nunca use prefixo `NEXT_PUBLIC_` para segredos.
- `PIX_PROVIDER=asaas` habilita cobrança real no backend. `PIX_PROVIDER=mock` serve apenas para desenvolvimento e o frontend não o apresenta como Pix pagável.
- O backend cria pedidos, reserva números/cartelas, valida o webhook e atualiza pagamentos. O navegador recebe somente QR Code/copia-e-cola, valor e token de consulta do pedido.
- O CPF é solicitado no checkout, validado no frontend e novamente no backend, e enviado junto à criação do pedido para o Asaas.
- O frontend não mantém autenticação administrativa. Use as rotas `/api/v1/admin/*` com um token admin válido para cadastrar campanhas reais.
- O frontend envia somente para a API HTTPS configurada em `NEXT_PUBLIC_API_URL`; publique-o com TLS e aplique HSTS na camada que termina HTTPS. O Next adiciona `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy` e `Permissions-Policy`.
- O backend aplica limites de requisição por IP e retorna HTTP 429 quando excedidos; configure `TRUST_PROXY_HOPS` no backend conforme o número de proxies que encaminham a requisição.
