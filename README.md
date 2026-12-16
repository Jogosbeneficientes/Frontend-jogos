Casa São Domingos Sávio — Jogos Beneficentes
Front-end de uma plataforma de jogos e campanhas beneficentes da Casa São Domingos Sávio. O projeto reúne páginas para rifas, bingos, vaquinhas e uma área de pagamento demonstrativa.
Estado do projeto: aplicação front-end em Next.js 15, React 19 e TypeScript. O módulo de Bingo possui API própria e pode usar Supabase para compartilhar sessões e reservas. Sem Supabase configurado, a sessão de demonstração funciona temporariamente em memória. O fluxo de pagamento ainda não realiza cobrança Pix real.

1. Tecnologias utilizadas
Tecnologia	Uso
Next.js 15 (App Router)	Estrutura da aplicação, páginas e rotas de API
React 19	Componentes e interface interativa
TypeScript 5	Tipagem estática
CSS	Estilos globais, componentes e módulos
Lucide React	Ícones da interface
Supabase (opcional para Bingo)	PostgreSQL e persistência compartilhada das sessões e reservas
LocalStorage	Persistência local de rifas e vaquinhas criadas no navegador
SessionStorage / LocalStorage	Identificação e estado local de participação
O projeto utiliza a fonte DM Sans, carregada pelo Next.js.
2. Requisitos para executar
- Node.js 18.18 ou superior (recomendado: Node.js 20 ou superior).
- npm.
- Editor de código, como Visual Studio Code.
Confira as versões instaladas:
node -v
npm -v
3. Instalação e execução
1. Extraia o arquivo ZIP.
2. Abra a pasta casa-sao-domingos-nextjs no VS Code.
3. Abra o terminal dentro da pasta do projeto.
4. Instale as dependências:
npm install
5. Inicie o servidor de desenvolvimento:
npm run dev
6. Abra no navegador:
http://localhost:3000
Para encerrar o servidor, pressione Ctrl + C no terminal.
Outros comandos
# Verificar os tipos TypeScript
npm run typecheck

# Gerar a versão de produção
npm run build

# Iniciar a versão de produção (após o build)
npm start
4. Organização das pastas
A aplicação está organizada por responsabilidades. A maior parte do código fica dentro de src/.
casa-sao-domingos-nextjs/
├── public/
│   └── images/                 # Imagens utilizadas nas páginas
├── supabase/
│   └── bingo-schema.sql        # Estrutura SQL do módulo Bingo
├── src/
│   ├── app/                    # Rotas e páginas do Next.js
│   │   ├── api/                # Endpoints da aplicação
│   │   ├── bingo/              # Listagem, cadastro e detalhes do Bingo
│   │   ├── inicio/             # Página inicial alternativa
│   │   ├── pagamento/          # Página de pagamento
│   │   ├── rifas/              # Listagem, cadastro e detalhes das rifas
│   │   └── vaquinha/           # Listagem, cadastro e detalhes das vaquinhas
│   ├── application/
│   │   ├── services/           # Serviços de aplicação
│   │   └── use-cases/          # Ações e operações do sistema
│   ├── domain/
│   │   ├── entities/           # Entidades e modelos de negócio
│   │   ├── repositories/       # Contratos/interfaces dos repositórios
│   │   ├── validators/         # Regras de validação
│   │   └── errors.ts           # Erros de domínio
│   ├── infrastructure/
│   │   ├── gateways/           # Integrações externas
│   │   ├── repositories/       # Implementações de armazenamento
│   │   ├── seeds/              # Dados iniciais de demonstração
│   │   ├── storage/            # Utilitários de armazenamento
│   │   └── container.ts        # Composição/injeção das dependências
│   ├── presentation/
│   │   ├── components/         # Componentes reutilizáveis da interface
│   │   ├── features/           # Telas e componentes por funcionalidade
│   │   ├── hooks/              # Hooks React
│   │   ├── providers/          # Provedores globais, como notificações
│   │   └── styles/             # Arquivos CSS
│   └── shared/
│       └── lib/                # Funções auxiliares compartilhadas
├── .env.example                # Modelo de variáveis de ambiente
├── package.json
├── tsconfig.json
└── README.md
Responsabilidade de cada camada
- app: define os endereços (rotas) e conecta cada página à funcionalidade correspondente.
- presentation: contém tudo que o usuário vê e utiliza: telas, formulários, cartões, botões, hooks e estilos.
- application: executa os casos de uso, como criar uma rifa, listar bingos ou registrar uma contribuição.
- domain: concentra entidades, contratos e regras centrais, sem depender de React ou Next.js.
- infrastructure: implementa os contratos usando armazenamento local, memória ou serviços externos.
- shared: reúne funções utilitárias usadas em diferentes partes do projeto.
O fluxo de dependência pretendido é:
app → presentation → application → domain
                         infrastructure → domain
5. Páginas e rotas disponíveis
Endereço	Funcionalidade
/	Página inicial da plataforma
/inicio	Página inicial alternativa
/rifas	Lista as rifas disponíveis
/rifas/nova	Formulário para cadastrar uma rifa
/rifas/[id]	Detalhes da rifa e seleção de números
/vaquinha	Lista as campanhas de arrecadação
/vaquinha/nova	Formulário para criar uma vaquinha
/vaquinha/[id]	Detalhes e contribuição para uma campanha
/bingo	Catálogo de sessões de bingo
/bingo/novo	Formulário para cadastrar uma sessão
/bingo/[id]	Detalhes, grade de cartões e reserva
/pagamento	Resumo da participação e tentativa de iniciar pagamento
[id] representa o identificador da rifa, vaquinha ou sessão de bingo selecionada.
6. Identidade visual e componentes compartilhados
O layout principal é definido em src/app/layout.tsx. Ele reúne:
- Cabeçalho e navegação (Header).
- Área principal que recebe o conteúdo da rota.
- Rodapé (Footer).
- Provedor de notificações (ToastProvider).
- Fonte DM Sans e folhas de estilo globais.
Componentes reutilizáveis ficam em src/presentation/components/:
- Header.tsx: cabeçalho e navegação.
- Footer.tsx: rodapé.
- nav-items.ts: itens do menu.
- PageHeading.tsx: título e apresentação de páginas.
- ParticipantFields.tsx: campos de dados do participante.
- ProgressBar.tsx: barra de progresso.
- ImageField.tsx: campo para imagem.
- StateViews.tsx: estados de carregamento, vazio ou erro.
- form-fields.tsx: elementos auxiliares de formulários.
Estilos principais:
- globals.css: estilos gerais e estrutura visual.
- campaign.css: estilos relacionados às campanhas.
- modules.css: estilos dos módulos e funcionalidades.
As imagens estáticas ficam em public/images/. Para utilizar uma imagem local em uma página, informe seu caminho a partir da pasta public, por exemplo: /images/home-hero.png.
7. Módulo de Rifas
Funcionalidades da interface
- Visualização das rifas cadastradas.
- Acesso ao formulário de criação.
- Cadastro de título, imagem, descrição, prêmio, valor, quantidade de números, datas e contato.
- Visualização dos detalhes de uma rifa.
- Seleção de números disponíveis.
- Resumo da participação.
Armazenamento atual
As rifas criadas pelo usuário são armazenadas no localStorage do navegador por meio de LocalStorageRaffleRepository.

Chave utilizada:
jb:raffles:v1
Isso significa que os dados ficam no navegador em que foram cadastrados. Não existe sincronização automática entre dispositivos ou entre diferentes usuários.
8. Módulo de Vaquinhas
Funcionalidades da interface
- Listagem das campanhas.
- Criação de uma nova vaquinha.
- Cadastro de nome, imagem, descrição, finalidade, meta e data de encerramento.
- Página individual da campanha.
- Exibição do progresso e formulário de contribuição.
Armazenamento atual
As vaquinhas criadas pelo usuário são armazenadas no localStorage por meio de LocalStorageFundraiserRepository.

Chave utilizada:
jb:fundraisers:v1
Assim como nas rifas, os dados são locais ao navegador. A atualização de arrecadação entre diferentes participantes depende de um backend que ainda precisa ser integrado.
9. Módulo de Bingo
O Bingo possui três páginas principais:
Listagem — /bingo
- Apresenta as sessões cadastradas.
- Exibe nome, descrição, imagem, data, horário, valor e disponibilidade.
- Atualiza a listagem periodicamente.
- Possui o botão Criar novo bingo.
- Cada sessão possui acesso à sua página de participação.
Cadastro — /bingo/novo
O formulário permite informar:
- Nome do bingo.
- URL da imagem de divulgação.
- Descrição.
- Prêmios.
- Regras.
- Valor por cartão.
- Quantidade de cartões.
- Data e horário do sorteio.
O cadastro de novas sessões pela API depende da configuração do Supabase. Sem as variáveis do Supabase, o catálogo de demonstração continua disponível, mas a criação de novas sessões não é persistida.
Detalhes e participação — /bingo/[id]
- Exibe os dados da sessão.
- Apresenta os cartões numerados.
- Permite selecionar cartões livres.
- Impede a seleção de cartões ocupados.
- Mostra cartões selecionados e o valor total.
- Solicita nome e e-mail do participante.
- Permite confirmar a reserva.
- Atualiza a disponibilidade periodicamente.
A grade atualiza os dados aproximadamente a cada 3 segundos na tela de detalhes e a listagem a cada 5 segundos.
Bingo de demonstração incluído
O projeto contém uma sessão de teste:
- Nome: Bingo da Solidariedade – Casa São Domingos.
- Identificador: bingo-demo-casa-sao-domingos.
- Valor por cartão: R$ 5,00.
- Quantidade: 50 cartões.
- Data demonstrativa: 15/01/2027.
- Horário demonstrativo: 19h.
- Cartões inicialmente ocupados: 3, 8 e 17.
A sessão está definida em:
src/shared/lib/bingo-demo-store.ts
Sem Supabase configurado, as reservas dessa sessão são mantidas em memória no processo do servidor. Portanto:
- Servem para testar a navegação, seleção e confirmação.
- Podem ser compartilhadas entre abas que acessam o mesmo processo do servidor.
- Não são armazenamento permanente.
- Podem desaparecer quando o servidor reiniciar ou o processo for substituído.
- Não devem ser utilizadas como reservas reais.
Bingo compartilhado com Supabase
Para que sessões e reservas sejam armazenadas em banco e compartilhadas entre usuários, configure o Supabase:
1. Crie um projeto no Supabase.
2. Abra o SQL Editor.
3. Execute o arquivo supabase/bingo-schema.sql.
4. Copie a URL do projeto.
5. Copie a chave service_role do projeto.
6. Configure as variáveis no arquivo .env.local, conforme a seção de ambiente.
7. Reinicie o servidor Next.js.
O schema cria as estruturas necessárias para sessões e cartões e a função transacional de reserva. A restrição de unicidade para o par de sessão e número do cartão evita que o mesmo cartão seja reservado duas vezes no banco.

Segurança: a chave service_role deve permanecer somente no servidor. Nunca utilize o prefixo NEXT_PUBLIC_ nela e nunca a envie ao GitHub.
Estados de cartões
Estado visual	Significado
Disponível	Pode ser selecionado
Selecionado	Está na seleção local do participante
Ocupado	Já está reservado por outra participação
Reservado por você	Está associado ao identificador local do participante
A confirmação da reserva não significa que o pagamento foi realizado. A integração de pagamento e a confirmação automática de cartões pagos ainda precisam ser implementadas.
10. Pagamento
A interface de pagamento apresenta o resumo da participação e utiliza a abstração PaymentGateway.

Arquivos relacionados:
- src/presentation/features/payment/: telas e componentes de pagamento.
- src/presentation/hooks/use-checkout.ts: lógica de checkout.
- src/application/use-cases/start-payment.ts: caso de uso para iniciar pagamento.
- src/infrastructure/gateways/http-payment-gateway.ts: comunicação HTTP.
- src/app/api/payments/route.ts: endpoint da API.
Limitação atual: o projeto não possui cobrança Pix real configurada. Para ativar pagamentos será necessário escolher um provedor, implementar a comunicação com suas APIs, proteger as credenciais no servidor e criar um webhook para receber a confirmação do pagamento.

Não considere uma reserva ou uma mensagem de sucesso da interface como comprovante de pagamento.
11. Rotas de API
As rotas de API estão em src/app/api/.
Método	Rota	Finalidade
GET	/api/bingo	Lista sessões de bingo
POST	/api/bingo	Cadastra uma sessão de bingo no Supabase
GET	/api/bingo/[id]	Consulta uma sessão e seus cartões
POST	/api/bingo/reserve	Solicita a reserva de cartões
POST	/api/payments	Endpoint de início de pagamento
As rotas do Bingo usam Supabase quando as variáveis necessárias estão configuradas. A listagem e a reserva da sessão de demonstração possuem comportamento alternativo em memória quando o Supabase não está configurado.
12. Variáveis de ambiente
O arquivo .env.example apresenta o modelo das variáveis. Crie um arquivo .env.local na raiz do projeto para configurar valores locais.

Exemplo:
# URL base da API externa, se utilizada
NEXT_PUBLIC_API_URL=

# Pagamento — somente servidor
PAYMENT_PROVIDER=
PAYMENT_API_KEY=

# Supabase — banco compartilhado do Bingo
SUPABASE_URL=
SUPABASE_SERVICE_ROLE_KEY=
Observações:
- Não coloque segredos em variáveis com prefixo NEXT_PUBLIC_.
- Não envie .env.local ao GitHub.
- Não compartilhe a chave SUPABASE_SERVICE_ROLE_KEY.
- Depois de alterar variáveis de ambiente, reinicie o servidor.
13. Hooks e utilitários
Hooks de interface ficam em src/presentation/hooks/. Eles organizam estados e comportamentos reutilizados, como:
- use-checkout.ts: fluxo de checkout.
- use-create-form.ts: lógica de formulários de criação.
- use-fundraisers.ts: acesso às vaquinhas.
- use-number-selection.ts: seleção de números.
- use-participant-form.ts: dados do participante.
- use-query.ts: consulta de dados.
- use-raffles.ts: acesso às rifas.
- use-today.ts: data atual.
Funções auxiliares ficam em src/shared/lib/, como formatação de moeda, datas, identificadores e compressão de imagens.
14. Princípios de organização (SOLID)
A arquitetura procura separar regras de negócio, interface e detalhes de armazenamento.
Princípio	Como é aplicado
S — Responsabilidade única	Casos de uso e componentes são separados por finalidade.
O — Aberto/fechado	Novas implementações podem ser adicionadas por meio dos contratos e pontos de composição.
L — Substituição de Liskov	Implementações diferentes podem cumprir o mesmo contrato de repositório.
I — Segregação de interfaces	Os contratos são separados conforme as responsabilidades necessárias.
D — Inversão de dependência	Os casos de uso dependem de contratos; as implementações concretas são conectadas no container.ts.
O arquivo src/infrastructure/container.ts reúne as implementações concretas utilizadas pelos casos de uso.
15. Como personalizar o front-end
Alterar textos e conteúdo
Procure os componentes da funcionalidade em:
src/presentation/features/
Alterar cores, espaçamentos e estilos
Edite os arquivos:
src/presentation/styles/globals.css
src/presentation/styles/campaign.css
src/presentation/styles/modules.css
Alterar menu e navegação
Edite:
src/presentation/components/layout/nav-items.ts
Substituir imagens
Adicione a imagem em:
public/images/
Depois, utilize o caminho público correspondente, por exemplo:
<img src="/images/minha-imagem.png" alt="Descrição da imagem" />
Alterar dados do bingo demonstrativo
Edite:
src/shared/lib/bingo-demo-store.ts
Lembre-se de que a sessão de demonstração é destinada a testes e não substitui o cadastro persistente no banco.
16. Limitações conhecidas e próximos passos
Antes de publicar a plataforma para uso real, considere:
1. Autenticação e autorização: não há sistema completo de contas e perfis administrativos.
2. Permissões administrativas: criação de bingos e gestão de reservas precisam de proteção no servidor.
3. Pagamentos: integrar um provedor Pix e validar pagamentos por webhook.
4. Rifas e vaquinhas: substituir o armazenamento local por API e banco de dados para compartilhar dados entre participantes.
5. Reservas de Bingo: definir política de expiração e rotina administrativa segura para liberar reservas não pagas.
6. Identidade do participante: o token armazenado no navegador identifica uma sessão local, mas não comprova a identidade de uma pessoa.
7. Testes: criar testes automatizados para validações, casos de uso, APIs e fluxos de participação.
8. Produção: configurar variáveis, domínio, banco, logs, monitoramento e políticas de segurança.
O projeto é uma base de front-end e demonstração funcional. Não deve ser considerado um sistema de arrecadação pronto para operação financeira real sem essas integrações e proteções.
17. Publicação
Para gerar a versão otimizada:
npm run build
Se o build terminar sem erros, inicie a aplicação:
npm start
A hospedagem precisa oferecer suporte à versão do Node.js e ao Next.js utilizados. Configure as variáveis de ambiente diretamente no painel seguro da hospedagem.
18. Resumo
A plataforma Casa São Domingos Sávio — Jogos Beneficentes apresenta uma interface organizada para:
- Exibir campanhas e jogos beneficentes.
- Criar e visualizar rifas.
- Criar e visualizar vaquinhas.
- Listar sessões de bingo.
- Cadastrar bingos quando o Supabase estiver configurado.
- Selecionar cartões e simular reservas no bingo de demonstração.
- Apresentar o resumo de participação e a estrutura inicial do fluxo de pagamento.
Para executar localmente: npm install e depois npm run dev.

Endereço local: http://localhost:3000.