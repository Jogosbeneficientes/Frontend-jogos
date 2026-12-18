# Checklist de validação do Front-end

Use esta lista para os cartões da coluna **Revisão** no Trello. Marque cada item somente depois de executar o teste no navegador.

## Testes automatizados
- [ ] `npm test` passa e valida a renderização dos indicadores com uma resposta válida do backend.
- [ ] O teste de falha confirma que a página informa indisponibilidade sem exibir números fictícios.
- [ ] `npm run typecheck` e `npm run build` passam.

## Navegação
- [ ] Menu leva para Início, Rifas, Vaquinha e Bingo.
- [ ] Acesso direto às páginas públicas funciona sem sessão administrativa.

## Página inicial
- [ ] Imagens e textos carregam.
- [ ] Links de Rifas, Vaquinha e Bingo abrem as páginas corretas.
- [ ] Indicadores correspondem ao `GET /api/v1/resumo` (arrecadação e campanhas ativas).
- [ ] Vaquinha em destaque abre a campanha informada pela API.
- [ ] Se a API estiver indisponível, a página mostra aviso e não apresenta valores de demonstração.
- [ ] Layout funciona em celular e desktop.

## Rifas
- [ ] Rifas ativas do backend são exibidas com descrição, valor e disponibilidade.
- [ ] Cada botão abre os detalhes da rifa correspondente.
- [ ] Uma URL de rifa inexistente mostra aviso e permite voltar.
- [ ] Números reservados ou vendidos pelo backend aparecem desabilitados.
- [ ] É possível selecionar e desmarcar números disponíveis.
- [ ] Total é atualizado de acordo com a quantidade selecionada.
- [ ] Não permite avançar sem número, nome e e-mail válidos.

## Vaquinha
- [ ] Valores predefinidos atualizam a contribuição.
- [ ] Outro valor aceita valor numérico positivo.
- [ ] Não permite avançar com valor inválido, nome vazio ou e-mail inválido.
- [ ] Resumo exibe o valor selecionado.

## Bingo
- [ ] Sessão abre os detalhes.
- [ ] Números podem ser marcados e desmarcados.
- [ ] Nome e e-mail são obrigatórios antes de avançar.
- [ ] Resumo apresenta as cartelas selecionadas e o total calculado pelo backend.

## Pagamento
- [ ] Resumo mostra tipo, campanha, participante e e-mail.
- [ ] CPF é solicitado na tela de pagamento, validado e não é persistido na sessão do navegador.
- [ ] Números selecionados aparecem quando houver.
- [ ] Valor total corresponde à seleção.
- [ ] O pagamento indisponível informa que o provedor não está configurado; em sandbox configurado, o QR Code vem do backend.
- [ ] A API recebe o CPF válido junto ao pedido e o Asaas usa o cadastro correspondente para gerar a cobrança.
- [ ] Recarregar a página restaura o pedido Pix da sessão e continua consultando seu status.
- [ ] Voltar ao início funciona.

## Administração
- [ ] Rotas `/rifas/nova`, `/vaquinha/nova` e `/bingo/novo` informam que cadastro é restrito à administração.
- [ ] APIs Next antigas `/api/bingo*` retornam HTTP 410 e não consultam Supabase.
- [ ] Cadastro e gestão são feitos pelas rotas administrativas autenticadas do backend; não há painel administrativo no frontend.
- [ ] A listagem pública não recupera campanhas antigas de `localStorage` ou de seeds do frontend.


## Vaquinhas — listagem e contribuição
- [ ] /vaquinha lista vaquinhas ativas com meta, arrecadado e barra de progresso.
- [ ] "Contribuir" abre a vaquinha selecionada com meta e arrecadação atuais do backend.
- [ ] Resumo da contribuição acompanha o valor escolhido/digitado.
- [ ] Em /pagamento aparece a campanha escolhida; Pix indisponível informa a configuração necessária.
- [ ] Vaquinha/rifa encerrada no backend bloqueia a participação.
- [ ] Layout correto em celular, tablet e desktop.
