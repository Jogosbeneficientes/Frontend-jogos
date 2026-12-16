# Checklist de validação do Front-end

Use esta lista para os cartões da coluna **Revisão** no Trello. Marque cada item somente depois de executar o teste no navegador.

## Login e navegação
- [ ] E-mail inválido apresenta validação.
- [ ] E-mail válido e senha preenchida permitem entrar no modo demonstração.
- [ ] Menu leva para Início, Rifas, Vaquinha e Bingo.
- [ ] Sair encerra a sessão local e volta ao login.
- [ ] Acesso direto às rotas internas sem sessão redireciona ao login.

## Página inicial
- [ ] Imagens e textos carregam.
- [ ] Links de Rifas, Vaquinha e Bingo abrem as páginas corretas.
- [ ] Layout funciona em celular e desktop.

## Rifas
- [ ] As três rifas são exibidas com imagem, descrição e valor.
- [ ] Cada botão abre os detalhes da rifa correspondente.
- [ ] Uma URL de rifa inexistente mostra aviso e permite voltar.
- [ ] Números demonstrativos indisponíveis aparecem desabilitados.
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
- [ ] Resumo apresenta a cartela e o total demonstrativo.

## Pagamento demonstrativo
- [ ] Resumo mostra tipo, campanha, participante e e-mail.
- [ ] Números selecionados aparecem quando houver.
- [ ] Valor total corresponde à seleção.
- [ ] A tela informa claramente que QR Code não é real e não recebe pagamento.
- [ ] Voltar ao início funciona.

## Importante
- [ ] Não marcar integração Pix real, banco de dados ou autenticação real como concluídos: esses itens exigem backend e credenciais/serviços externos.


## Rifas — cadastro e listagem
- [ ] Botão "Criar nova rifa" aparece no canto superior direito de /rifas e abre /rifas/nova.
- [ ] Salvar com campos vazios mostra erros por campo e não cria a rifa.
- [ ] Salvar com dados válidos mostra aviso de sucesso e a rifa aparece no topo da listagem.
- [ ] Recarregar a página mantém a rifa criada.
- [ ] Card mostra imagem, título, descrição resumida, valor, nº de números e data de encerramento.
- [ ] Abrir a rifa criada mostra os dados dela (prêmio, detalhes, encerramento).

## Vaquinhas — cadastro, listagem e contribuição
- [ ] /vaquinha lista as vaquinhas com imagem, meta, arrecadado e barra de progresso.
- [ ] Botão "Criar vaquinha" abre /vaquinha/nova; cadastro válido aparece na listagem.
- [ ] "Contribuir" abre a vaquinha clicada (título, imagem, finalidade, meta e arrecadado corretos).
- [ ] Resumo da contribuição acompanha o valor escolhido/digitado.
- [ ] Em /pagamento aparece a campanha escolhida; "Gerar pagamento Pix" informa que o provedor não está configurado.
- [ ] Vaquinha/rifa com data de encerramento passada bloqueia a participação.
- [ ] Layout correto em celular, tablet e desktop.
