# Decisões — PlanGrad

Uma ou duas linhas por decisão, com data. As mais novas ficam no topo. O detalhe técnico fica no PR ou na issue citada.

## 2026-12-15 — Feedback dos amigos: horário livre na Grade e caixa da importação enxuta

- **Problema (3 dos 8 amigos responderam; todos acharam fluido):** (1) compromisso e "horário que prefiro evitar" só aceitavam horários de aula da UFSC; "Reunião de Área 12:00–13:00" não cabia. (2) Um amigo se assustou com a caixa da importação: "fora do seu currículo" e "1 reprovada" ele já sabia, e não entendeu o aviso das horas nem o que fazer.
- Rascunho: https://claude.ai/artifact/95PoSoRNtoAaFMF9NQACga.
- **Horário livre, escolhas do Gabriel:** seletor de rolagem em 24 h (opção A; o de relógio ficou de fora), minutos de 5 em 5 (com 15 não dá para marcar 08:20 ou 11:50), arrastar com animação. **Qualquer sobreposição bloqueia a turma**, mesmo de poucos minutos. A grade continua uma tabela, mas ganha as linhas 11:50–13:30 e 18:00–18:30, e o compromisso ocupa a célula na proporção do tempo; antes das 07:30 e depois das 22:00, só a ponta com "↑ 06:00" / "↓ 23:00" (ideia do Claude, aceita para testar); tocar no compromisso ou no horário a evitar na grade abre a edição. (A grade toda proporcional ao tempo foi descartada: mudaria demais a grade e arriscaria bugs.)
- Decidido pelo Claude: o seletor abre embaixo dos campos, dentro do formulário (no rascunho flutuava; dentro da folha do celular ele seria cortado); Esc fecha só o seletor; intervalos de 10 e 20 min entre aulas (10:00–10:10, 16:00–16:20) não têm linha: viram um filete no pé da aula de antes. A grade do Relatório continua só com os horários de aula (o Gabriel quer refazer o Relatório).
- **Importação (caminho B):** o que não pede ação fica em "Detalhes da leitura", fechado; o aviso de horas só aparece quando a diferença não tem explicação e diz o que fazer ("passe pelo Histórico…", "Avisar o PlanGrad"). Diferença igual às horas das de "Confira" ((V), (R), (S)) conta como explicada. **Correção do Claude:** a conta de horas do site já soma as matérias fora do currículo; a diferença do amigo não vinha delas.
- **Matéria aprovada fora do currículo entra como optativa de outro curso** (pergunta 3, ideias do Claude aceitas): com a regra da gaveta (não entra onde o currículo proíbe; conta até o limite; onde a regra não é informada, "confirme com a coordenação"). Produção 2023.1 continua dependendo da resposta do coordenador sobre as 108h livres.

## 2026-12-14 — Automação 1991.1 no site (quem entrou até 2023.2)

- O Gabriel conseguiu o PDF do currículo 1991.1 de Automação (impresso pelo CAGR em 04/02/2022). Entra como `automacao_antigo`; a página inicial passa a perguntar "Até 2023.2" / "Em 2024.1 ou depois" (antes: "Antes de 2024.1", sem currículo).
- Optativas: **504h** (432h das profissionalizantes + 72h livres; as fases sugerem 216h + 288h). Uma observação antiga do PDF dispensa 108h de optativas sem dizer de quem; fica 504h, que três trechos confirmam e que fecha com a carga total da capa (as 144h a mais vêm da Matemática nova). Até 72h de outros cursos.
- PDF no formato antigo, sem a coluna "Pré CH": as horas de pré-requisito vêm na coluna do pré-requisito ("300 horas", ou cortadas: "(DAS5501 3000"). O leitor passou a ler esse número solto como horas (nenhum dos outros 20 currículos mudou).
- Matérias que o PDF lista em duas fases (DAS5103, DAS5307, ECV5215, ECZ5102, EMC5425, EEL5193, EEL5354, DAS5401) ficam na primeira, como já era a regra do leitor.
- **Escolhas do Gabriel:** 504h sem aviso no quadro de optativas (opção A); quem tinha escolhido "Antes de 2024.1" fica como está, sem aviso nem troca automática (opção A: a única pessoa no PostHog era o próprio Gabriel). No ar em 14/12.

## 2026-12-14 — Celular: as letras do código voltam à célula da semana

- **Problema (teste do Gabriel):** só o número ("5202") na célula não diz de que departamento é a matéria; as três letras ajudam muito a reconhecer. Medido em 360 px: o código inteiro não cabe nem com letra menor ("EMC5…"); voltar ao modelo antigo traria de volta a rolagem lateral (sexta e sábado escondidos).
- **Regra do Gabriel** (a partir da opção C do Claude): num bloco de aulas seguidas da mesma matéria no mesmo dia, 1 aula = letras e número em duas linhas na mesma célula (a opção D só aí; cabe na mesma altura); 2 = letras, número; 3 = letras, número, vazio; 4 = vazio, letras, número, vazio (no 1º link, 3 = letras/vazio/número e 4 = pares; o Gabriel testou e não gostou). Decidido pelo Claude: 5 ou mais = o código uma vez só, no meio do bloco (no ímpar, uma linha acima); código fora do padrão aparece inteiro; conflito continua só com os números; "seguidas" = linhas vizinhas da tabela (11:00 e 13:30 também). Só no celular.
- Atalho para testar: `?exemplo=aulas` nos links de teste (nunca no site oficial) monta um aluno inventado com os quatro casos.
- Aprovada pelo Gabriel no celular; no ar em 14/12.
- Etapa 4 aprovada pelo Gabriel e no ar em 14/12. Animação das folhas e alcinha que não arrasta: anotadas para depois.

## 2026-12-13 — Celular, etapa 4: instrução recolhida, botão de seguir e "Recomeçar do zero"

- **Escolhas do Gabriel:** a instrução vem aberta só na 1ª visita de cada aba; depois, uma linha + "Como funciona?". Na Grade com conflito, a barra mostra só "Resolver" (o Relatório fica bloqueado); sem conflito, "Relatório →".
- Decidido pelo Claude (o Gabriel pode mudar): a 1ª visita vale para qualquer curso, e "Recomeçar do zero" não a zera; o botão que recolhe diz "Recolher" (o "Entendi" já é o da folha da trancada); a barra do Histórico segue o rascunho ("N matérias marcadas" + "Optativas: Xh de Yh ›", que abre a gaveta, + "Planejar →"); o Relatório também ganhou a linha recolhida; "Recomeçar do zero" só no celular (o PC fica como está e continua com o "Limpar dados" do Relatório).
- **Erro antigo corrigido junto:** o "Limpar dados" do Relatório deixava para trás as optativas de outros cursos postas no plano (`plano_extras`) e os avisos já vistos do curso. Agora usa a mesma limpeza do "Recomeçar do zero" (`src/recomecar.js`).
- Testada e aprovada pelo Gabriel no celular; no ar em 14/12.

## 2026-12-13 — Celular, etapa 3: Histórico, uma fase por vez

- **O que o rascunho não mostrava, escolhas do Gabriel:** (1) abre na primeira fase que ainda tem matéria para marcar; (2) as fases já todas marcadas ficam escondidas no botão "1ª–4ª ✓", como no Planejar; (3) deslizar troca de fase só com gesto bem horizontal e longe da borda da tela (deslizar da borda é o "voltar" do navegador; rolar torto trocaria sem querer), e no fim da fase há "‹ 3ª fase" / "5ª fase ›" (proposta do Claude, aceita).
- Testado e aprovado pelo Gabriel no celular sem ajustes; no ar em 13/12.
- Decidido pelo Claude (o Gabriel pode mudar): a fase não pula sozinha ao ser completada (fica na tela com "todas marcadas ✓" e o "5ª fase ›" em destaque); os botões de fase dizem "3ª 2/7" (completa: "3ª ✓"); ao sair e voltar à aba, abre de novo na primeira com algo a marcar; tudo marcado mostra a última fase.

## 2026-12-13 — Celular, etapa 4: escolhas feitas antes de programar

- "Recomeçar do zero" apaga só o curso atual (histórico, plano, grade, compromissos, favoritas); as preferências de horário ficam, porque valem para qualquer curso (opção A do Gabriel).
- O botão de seguir fixo entra na barra fixa que a aba já tem (no Planejar, o "Grade →" do "Seu plano"; na Grade, junto do aviso de conflito), para não empilhar duas barras (opção A do Gabriel).

## 2026-12-13 — Celular, etapa 2: Planejar

- A rematrícula de 2027.1 abriu antes do esperado: o Gabriel desistiu do relançamento oficial neste semestre (sem todos os cursos e sem imprensa) e seguiu com a revisão do celular.
- **O que o rascunho não mostrava, escolhas do Gabriel:** (1) fases todas feitas ficam escondidas no botão "1ª–4ª ✓" (tocar mostra); (2) a fileira de fases fica só no começo da lista, não fixa (o topo fixo continua fino); (3) a legenda de cores sai no celular (os cartões dizem "✓ no plano" e "trancada"; as cores vão para o "Como funciona?" da etapa 4); (4) tocar numa trancada continua abrindo a explicação de sempre (`ExplicaTrancada`); a folha nova é para as liberadas e as do plano.
- Decidido pelo Claude (o Gabriel pode mudar): "Ela destrava" lista só as que ainda não foram feitas e diz quantas mais dependem delas; "Precisa antes" mostra o caminho de pré-requisitos já cumprido (ou o primeiro) e as horas de curso, se houver; na folha de uma do plano, "Fechar" e "Tirar do plano" (sem confirmação: é o contrário de "Pôr no plano", e um toque desfaz); o rodapé "Seu plano" abre a lista com "Tirar" e "Montar a grade →"; o botão grande "Montar a Grade de Horários →" do fim some no celular (o rodapé faz isso).
- Testado e aprovado pelo Gabriel no celular sem ajustes; no ar em 13/12.

## 2026-12-12 — Celular, etapa 1: Grade

- **Depois do teste do Gabriel no celular:** "Tirar da grade (e do plano)" pede confirmação na própria folha ("Tirar a X da grade e do plano? … [Cancelar] [Sim, tirar]"), porque era fácil demais tocar sem querer; e a matéria cujas turmas o aluno já abriu fica com fundo cinza bem claro (texto na cor normal, para não parecer desativada; o laranja do conflito vale mais), só durante a visita à aba. A rematrícula de 2027.1 abriu antes do esperado, então o Gabriel autorizou o merge direto, sem novo link de teste.

- **O que o rascunho não mostrava, escolhas do Gabriel:** (1) setas de ordem, "usar nas combinações" e × saem da linha e vão para o topo da folha das turmas (a ordem continua: desempata quem sai no conflito); (2) "+ Matéria" abre a busca numa folha, com "Sugerir matérias" dentro (o cartão da grade leve continua na página); (3) a semana mostra sempre os 14 horários; (4) na folha, só "Marcar todas"/"Desmarcar todas" ("Só esta" sai no celular).
- Decidido pelo Claude (o Gabriel pode mudar): na folha a turma que bate diz "Conflito com X (ter 10:10)", o mesmo texto da lista (o "bate com…" foi achado poluído em 06/12), e a seção se chama "Bate com outra matéria", como no rascunho; tocar numa turma marca/desmarca (a grade fica coberta, então a pré-visualização tracejada sai no celular); o "Limpar seleção de TODAS as turmas" virou um link embaixo da grade; no modo conflitos, "Use o × dela" vira "Toque nela e em “Tirar da grade”"; na célula da semana só o número ("5202"), com o código inteiro no title.

## 2026-12-12 — Celular: revisão da navegação (rascunho https://claude.ai/artifact/3C1dAwKPxgUuEvQbhdmKZr)

- **Evidência:** teste do Gabriel no celular (relato aba por aba) + teste do Claude numa tela de 390×844 com um aluno inventado de Mecânica 2025.1. Medido: no Planejar o topo fixo ocupa 42% da tela e a primeira tela não mostra nenhuma matéria liberada; o "simular" (azul) destaca matérias dentro de fases fechadas, a 1 a 2 telas de distância (ninguém vê; e o azul parece "marquei"); na Grade, tocar numa matéria abre as turmas ~1 tela abaixo sem rolar ("toquei e nada aconteceu"), a semana fica cortada (sexta e sábado escondidos) e a aba tem 3,4 telas; o Histórico salteado obriga a abrir e fechar fases o tempo todo; o "Limpar dados" só existe no fim do Relatório e só aparece com plano.
- **Aprovado pelo Gabriel ("tudo que você mandou sem me mostrar opções está perfeito"), só no celular (o PC fica como está):**
  1. **Grade:** lista e semana juntas, semana inteira (seg a sáb) na largura da tela; tocar numa matéria abre as turmas numa folha que sobe de baixo ("Cabe na sua grade" / "Bate com outra matéria", com o choque escrito na turma / "Lotada") e "Pronto"; aviso de conflito com "Resolver" fixo no rodapé.
  2. **Planejar:** topo numa linha ("9 créditos · mín 13 · máx 29" + barrinha + "Sugerir"); fileira de botões de fase para pular (sem sanfona); rodapé fixo "Seu plano: N matérias" (abre a lista) + "Grade →"; tocar numa matéria abre a folha com "Ela destrava" (fase de cada uma e "se ficar para depois, essas atrasam junto"), "Precisa antes" e "Pôr no plano". **O azul (dois toques) sai.**
  3. **Histórico: opção B, uma fase por vez** (botões de fase com "7/8" no topo, deslizar para trocar, "Marcar a fase inteira"). A C (pergunta "até que fase você fez quase tudo?" + ajustes pela busca) ficou como alternativa: o Gabriel achou a B mais simples e vai com ela para o teste.
  4. **Em todas as abas:** instrução numa linha com "Como funciona?" (o texto longo some depois da primeira vez) e o botão de seguir fixo no rodapé.
  5. **Início:** "Recomeçar do zero" no cartão "Continuar", com confirmação que lista o que será apagado ("Não dá para desfazer").
- Relatório no celular: o Gabriel não gosta, mas é estético; fica para o fim, depois dos outros cursos.
- Em paralelo ao teste com colegas, que vai ser **pelo computador** (decisão do Gabriel), para a mudança no celular não atrapalhar.

## 2026-12-12 — Versões da grade viraram combinações favoritas

- Começou por "salvar versões da grade" (rascunho https://claude.ai/artifact/DMgCgNrmAoMhtHy7J3gYBx). Escolheu primeiro só versões (sem compartilhar), depois versões só com turmas (como lembrava do MatrUFSC). Achou que ainda era muita coisa e pediu uma opinião sincera.
- **Decidiu pela opção E:** sem versões. No lugar, (1) a Grade lembra a combinação que o aluno estava vendo (antes voltava para a 1 ao sair e voltar) e (2) "☆ Favoritar combinação" + "Ver só as favoritas (N)" embaixo do "‹ 3 / 12 ›". Motivo: o PlanGrad já tira as lotadas das combinações e ordena pelas preferências, então versões só com turmas entregariam pouco além do navegador; versões com outras matérias mexeriam no plano (fonte única das três abas) a um mês do relançamento.
- Feito direto no link de teste, a pedido dele ("texto pequeno, mas que chame atenção"). Âmbar, para não parecer o laranja do conflito.
- Combinação reconhecida pela assinatura (horário de cada matéria, sem compromissos e sugeridas), não pela posição: a ordem muda com as vagas e as preferências. Favoritas ficam por semestre e campus; a lista de matérias mudou, as antigas deixam de aparecer (guardadas, até 30).
- Testou o link: tudo funcionou. Pediu a estrela só em texto (o botão âmbar ficou forte demais), em azul e negrito, mais forte que "Ver só as favoritas". Junto, pediu "Histórico Síntese" da área de importar como link para a página do histórico no CAGR.
- Depois do teste com colegas: perguntar se sentiram falta de guardar outra grade e se usaram a estrela. Se pedirem plano B com outra matéria, reabrir as versões com matérias (opção A). Compartilhar a grade continua para depois.

## 2026-12-12 — Preferências de horário (seção 6 do rascunho)

- **Textos da linha embaixo de "‹ 1 / 48 combinações ›"** (Gabriel): respeita tudo → "Esta combinação respeita todas as suas preferências."; não respeita → "Esta combinação não respeita sua preferência de evitar aula à noite." (ou "…sua preferência “Academia”" para um horário que ele criou); nenhuma respeita → "Nenhuma combinação respeita todas as suas preferências." + "As primeiras são as que chegam mais perto."; só uma → "Apenas esta combinação respeita todas as suas preferências."; sem preferência → nada. Ele escreveu "Essa" na B; ficou "Esta" em todas, para combinar com a A e a D.
- **"Sugerir matérias" ignora as preferências: opção A** (Gabriel). Anotada como ideia, passível de mudança: a B, usar a preferência como desempate entre matérias igualmente importantes.
- **Aprovado o que o Claude decidiu sozinho:** ordem das combinações (mais preferências respeitadas → menos aulas nos horários evitados → a ordem de antes) e preferências valendo para qualquer curso (uma chave só, `plangrad_pref_horario`).
- Decidido na implementação: "aulas mais juntas" conta como respeitada na combinação com o menor horário vago possível (o almoço e o intervalo das 18:00 não contam); "um dia sem aula" olha de segunda a sexta, e compromisso não conta como aula.

## 2026-12-11 — Conflitos mais simples (teste do Gabriel com uma grade dele)

- Depois de uma semana longe do site, o Gabriel testou como aluno e achou: os dois quadros laranja poluídos; "tire uma das três" errado (uma matéria batia com duas e só tirar ELA resolvia); o grupo trocando de lado ao perder uma matéria (parecia conflito novo); a célula do choque difícil de ler; a troca oferecendo uma optativa de Antropologia sem opção de recusar; e uma optativa de "Dá para cursar" que não cabia na grade.
- **Modo conflitos: opção 1, um conflito por vez** (rascunho https://claude.ai/artifact/FEmJQ6mLEL8oPEaxs5E5Ln, seção 5). A opção 3, uma frase por conflito sem modo separado, era mais curta, mas a 1 ficou "mais estética e menos agressiva" (Gabriel).
- **Troca: obrigatórias primeiro + "Mostrar outra opção"** (opção 3 do Gabriel, as duas juntas).
- **Lista do que entra antes do teste com colegas** (proposta do Claude, aceita): estes conflitos; preferências de horário com as combinações; salvar versões da grade. O resto da Entrega 3 (cores, jargão, fases concluídas…) sai do teste com colegas.
- Decidido pelo Claude (o Gabriel pode mudar): o site sempre diz qual deixar para depois (a mesma regra de quem sai da troca, opção C de 07/12) e tem o botão "Deixar X para depois"; textos novos ("Para caber, a X vai ter que ficar para o próximo semestre."); o botão da barra virou "Resolver os conflitos"; a barra conta por grupo, como o modo (uma que bate com duas é um conflito só; antes a barra dizia 3 e o modo 2); um conflito só mostra "1 conflito de horário" (sem "1 de 1"); no modo, a grade mostra tudo e apaga o que não é do conflito na tela; a optativa que não cabe na grade fica acinzentada na lista toda, sem "Pôr no plano", com o motivo.
- **Aviso de acima do máximo: sim** (Gabriel). "Acima do máximo do seu curso (31 por semestre)" embaixo de "Selecionado" no Planejar e ao lado de "Créditos" na Grade.
- **Depois do 2º teste (11/12):** gostou do visual. Pediu (1) "‹ Opção 1 de N ›" no lugar de "Mostrar outra opção" (feito: até 6 opções, calculadas de uma vez) e (2) no PC, o conflito AO LADO da grade, para não subir e descer (feito, "como teste"; resolvido, a lista volta para cima).
- **12/12, depois do 3º teste:** aprovou o link ("gostei muito"). Achou mais um: matéria de fora do currículo posta pela Grade não somava em "Selecionado" nem aparecia nas optativas do Planejar (o Planejar só sabia nome e créditos das que vinham da gaveta). Corrigido direto, sem link de teste, a pedido dele: a Grade avisa o App, que guarda em `plano_extras`.
- **Quem sai, regra nova do Gabriel (12/12):** preferir a saída que faz o aluno **se formar primeiro**; os outros critérios (peso, quantas, ordem da lista) vêm depois. **Medida escolhida: opção 3** (de três que o Claude propôs): para cada saída possível, semestres que faltam = o maior entre (a) créditos que faltam ÷ ritmo normal do curso (Esp) e (b) a maior cadeia de pré-requisitos que ainda falta; sai a de menos semestres; empate → peso de hoje → menos matérias → mais de baixo na lista. Na tela, algo como "Tirando a X, você continua se formando em uns 4 semestres." Descartadas: só a cadeia (ignora créditos) e só simular pelos créditos (empata quase sempre).
- **Texto de quem sai pela formatura: opção B** (Gabriel): só a diferença entre as saídas, nunca o número solto ("Tirando a X, sua formatura não atrasa. Tirar a Y atrasaria 1 semestre."). O número solto não bateria com a faixa "Falta", que conta também o semestre de agora. Decidido pelo Claude (o Gabriel pode mudar): quando todas as saídas atrasam igual, a tela diz "dá no mesmo" em vez de "atrasa 1 semestre" (quase sempre é só o arredondamento dos créditos, e o aluno compensa até o máximo do curso).
- **Quem escolhe quem sai é só a Grade, no modo conflitos** (Gabriel): o Relatório não escolhe ninguém desde 07/12 (bloqueia ou "Gerar mesmo assim"); o Planejar só sente a consequência (a matéria sai do plano).
- **Fica de fora da conta, para depois** (Gabriel): matéria oferecida só em um semestre do ano (daria para deduzir dos semestres anteriores do MatrUFSC) e o pré-requisito de horas (estágio, TCC).
- **Preferências de horário valem para sempre** (Gabriel, "vamos testar"): ficam fora das preferências de cada semestre, ao contrário dos compromissos.
- **Erro achado no teste dele:** pôr uma optativa (EPS0123) fez o site sugerir tirar DUAS obrigatórias. A EPS0123 formava com as outras um segundo "não cabem juntas" que se cruzava com o primeiro; ela ficava "de fora" do conflito e não podia sair. Agora núcleos que se cruzam viram um grupo só ("não cabem todas juntas"), e quem sai pode ser ela.

## 2026-12-07 — "Trocar de matéria" e Relatório com conflito

- **Relatório com a grade em conflito: bloqueia (ideia do Gabriel), opção B.** A aba abre; no lugar do resumo, um aviso laranja com o conflito, "Resolver na Grade" (abre a Grade já no modo "só os conflitos") e "Gerar mesmo assim". O "O que falta" continua. Substitui a regra de 06/12 (o Relatório tirava a menos importante sem perguntar). Travar a aba inteira (opção A) foi descartado: no celular a aba desativada não explica nada e esconderia o "O que falta".
- **"Gerar mesmo assim":** o CAGR aceita pedir turmas que batem (Gabriel). O resumo sai com as duas matérias, o choque em laranja na grade da página e do PDF, e um aviso; o .txt ganha uma linha.
- **Trocar de matéria, quando uma bate com duas: opção C.** Sai o lado que soma menos importância (X contra Y + Z); empate, o lado com menos matérias; depois, a mais de baixo na lista. Compromisso nunca sai.
- Decidido pelo Claude (o Gabriel pode mudar): uma por uma (nunca entram mais matérias do que saem; a janela diz se os créditos mudam); a troca só aparece quando nenhuma outra turma resolve (como no rascunho); a que entra fica no lugar da que saiu na lista; "Gerar mesmo assim" vale enquanto o conflito for o mesmo; o Relatório bloqueado não mostra a instrução da aba (no celular ela empurrava o aviso para baixo); "Resolver na Grade" rola até os conflitos.
- **Erro achado ao testar no link:** com conflito, a grade escolhia as matérias de fora sem olhar as que estão em conflito e podia pintar um choque falso (uma matéria com outra turma livre "batendo" com uma em conflito). Corrigido; o erro também aparecia na aba Grade, desde 06/12.

## 2026-12-06 — Máximo de créditos de cada curso e aviso de sobrecarga

- No teste da grade cheia, a sugestão levou a grade a 36 créditos. Agora ela **nunca passa do máximo** (pula a matéria que estouraria e tenta uma menor; no máximo, não sugere e diz por quê).
- O máximo **não é 31 para todos** (o Gabriel lembrou): a capa de cada currículo traz "Número de aulas semanais: Mínimo/Máximo" (máximos de 26 a 33). O site passou a ler isso no database e a usar no Mín/Máx do Planejar e na sugestão; antes eram 14 e 31 fixos desde o começo do projeto.
- Texto do aviso, do Gabriel: "No momento, sua grade possui x créditos a mais que o esperado, cuidado para não se sobrecarregar!". Decidido pelo Claude: o x acompanha a grade de agora (muda ao "Manter"); com x = 0, "já possui os créditos esperados".

## 2026-12-06 — "Sugerir matérias": regras mudadas pelo Gabriel depois de testar

- Visual aprovado ("nada a mudar"); duas regras mudaram. **Cartão da grade leve:** só abaixo de 80% do normal do curso (22 de 24 já é bom) e só uma vez por semestre: some ao usar a sugestão ("se ele escolheu menos créditos, cabe a nós aceitar") ou ao dispensar ("Estou ciente" no PC, × no celular). **Grade cheia:** o botão continua funcionando e sugere a mais, com um aviso leve de sobrecarga.
- Decidido pelo Claude: com a grade no normal, a sugestão traz até +8 créditos (umas duas matérias; tocar de novo depois de "Manter" traz as próximas); o "já visto" fica nas preferências do semestre, para não voltar a cada visita. Vale também para o Planejar (motor único).

## 2026-12-06 — Etapa 2 da Grade: "Sugerir matérias" com o motor único

- **O Planejar passa a usar o mesmo motor da Grade** (opção A do Gabriel): confere a grade inteira (não só pares), só turmas com vaga, respeita os compromissos e as turmas desmarcadas na Grade. Assim as duas abas nunca discordam. Antes de mudar, um teste de caracterização provou que o motor novo sugere o mesmo que o antigo sempre que a sugestão antiga cabia junta.
- **As sugeridas da Grade ficam até ele decidir** (opção A): "Manter", ×, "Tirar as sugestões" ou trocar de semestre. Sobrevivem à troca de aba, mas não ficam salvas: ao fechar o site, somem.
- Decidido pelo Claude, sem perguntar (o Gabriel pode mudar): optativa e matéria de outro curso contam como menos importantes que obrigatória (é a pontuação da sugestão); a sugestão da Grade completa até o Esp, como a do Planejar; com o cartão da grade leve na tela, o botão discreto some (dois botões iguais confundiam); grade com conflito: a sugestão parte do que cabe junto; sugerida que deixa de caber fica cinza em vez de sumir; "Ficou de fora" mostra até 3, e "sem turma" só das obrigatórias.

## 2026-12-06 — Compromissos: respostas do Gabriel ao rascunho

- O compromisso **vale só para o semestre** em que foi criado e **aparece na grade do Relatório**. Gostou da aparência dos compromissos e das preferências.
- **Preferência personalizada:** ideia do Gabriel, aceita. Uma linha "+ Outro horário que prefiro evitar" dentro de "Preferências de horário", que abre um formulário igual ao do compromisso, mas com o título "Horário que prefiro evitar" e contorno tracejado leve na grade (e não listrado), para não confundir regra com gosto. Entra com as preferências, depois do "Sugerir matérias".

## 2026-12-06 — Grade: compromissos fixos e preferências de horário (#74)

- **Ideia de um amigo do Gabriel**, que ele também quis ao testar a Grade: bloquear horários (trabalho, estágio) e preferir horários (sem aula cedo, sem aula à noite). Ele temia "muita coisa"; concordamos que o risco é a tela, não a lógica, então tudo fica atrás de botões acima da grade.
- **Compromisso é regra** (turma que bate fica fora, como conflito); **preferência é gosto** (nunca tira turma, só põe primeiro as combinações que respeitam), senão quem marca "sem aula cedo" podia ficar sem nenhuma combinação.
- **Ordem:** compromissos (opção A) agora, **antes** do "Sugerir matérias" (para a sugestão já nascer respeitando); preferências (opção C) depois, junto com os filtros nas combinações (#15).
- O botão fica acima da grade (ideia do Gabriel), na largura toda: do tamanho de uma coluna de dia não cabia no celular. Rascunho: seção 4 de https://claude.ai/artifact/FEmJQ6mLEL8oPEaxs5E5Ln.
- **Etapa 1 da Grade e a correção do plano publicadas** depois do teste do Gabriel ("testei todas as funcionalidades, muito bom"). Achado no teste: matéria marcada como feita no Histórico ficava na Grade (só saía do plano ao desmarcar); corrigido para sair do plano venha de onde vier.

## 2026-12-06 — Entrega 3: Grade (conflitos, turmas que não cabem, vagas e "Sugerir matérias")

Rascunho: https://claude.ai/artifact/FEmJQ6mLEL8oPEaxs5E5Ln. Escopo do rascunho: as três ideias de 05/12 + vagas (opção B). Em duas etapas: 1ª conflitos, turmas que não cabem e vagas; 2ª "Sugerir matérias" e trocar de matéria (mesmo motor).

- **Três ou mais que cabem duas a duas mas não juntas: opção A**, um grupo só ("não cabem as três juntas"), em vez de culpar uma delas.
- **Lotada: opção B.** Sai das combinações, desmarcada, com o motivo; o aluno pode marcar mesmo assim (`turmasForcadas`). Turma com 0 vagas oferecidas também ("Sem vagas oferecidas"). Dado de 05/12: em 2027.1 ninguém estava matriculado ainda e as 461 turmas "sem vaga" eram de 0 vagas oferecidas; em 2026.2, depois da matrícula, ~20% estavam lotadas.
- **Texto do conflito:** "Conflito com EMC5407 (ter 10:10)", sem pílula, em laranja escuro (o Gabriel achou o "não cabe: bate com…" poluído).
- **Cor do conflito: laranja**, não vermelho: o vermelho ficava parecido com o rosa das sugestões, que é a cor já usada no site (ideia do Gabriel; concordamos). A paleta das matérias perdeu o laranja e o vermelho (8 cores) para nenhuma matéria parecer um choque.
- **"Sugerir matérias" (2ª etapa): opção C** (sempre ao lado da busca; com a grade leve, ganha um cartão) e **opção A** (as sugeridas aparecem tracejadas na grade antes de "Manter").
- **Trocar de matéria (2ª etapa):** sai a menos importante pelo critério da sugestão do Planejar; **empate: sai a que está mais abaixo na lista** (regra do Gabriel). A mesma regra decide quem fica de fora no Relatório quando há conflito.
- Aceitos sem mudança: botão "← Voltar para a lista toda"; vagas como "12 livres" (antes da matrícula, "40 vagas"); sugeridas em rosa tracejado; linha "Ficou de fora: … (motivo)"; com conflito, a turma é comparada matéria por matéria (senão tudo fica cinza).

## 2026-12-06 — Entrega 2 fechada

- **O Gabriel fechou a Entrega 2** depois de testar cada parte no link de teste ("ficaram excelentes"). O teste com 2 ou 3 colegas de cursos diferentes fica para depois (era de madrugada). A próxima conversa começa a Entrega 3 pela Grade (conflitos, "Sugerir matérias" e turmas que não cabem), com o rascunho primeiro.

## 2026-12-06 — Fim da Entrega 2: horas, optativas no Planejar e atividades

Rascunho: https://claude.ai/artifact/P7AniE7vgUKvt9XBWvoHuH.

- **Pré-requisito de horas: mistura do Gabriel das opções do rascunho.** Selo com barrinha (C), mas o texto diz só quanto falta ("Faltam 146h de curso"), e tocar/clicar na trancada explica (B): folha no celular, janelinha ao lado do cartão no PC. A explicação vale para qualquer trancada: horas (pede, tem, falta e "com o seu plano libera no semestre seguinte") e/ou "Falta fazer antes" (o caminho de pré-requisitos com menos matérias faltando, marcando as que já estão no plano).
- **O selo some do Histórico** (lá o aluno só marca o que fez) e o cartão trancado do Planejar deixa de ficar 40% transparente: texto cinza, para o selo dar para ler.
- **Erro achado em 06/12:** as optativas de outros cursos não somavam nas horas de curso. Agora somam, até o limite que conta como optativa.
- **Optativas no Planejar: opção A.** Quadro no topo + a mesma gaveta do Histórico, com "Pôr no plano". O Gabriel aceita perder o "o que destrava" do mouse: optativa raramente destrava matéria, e quem está tão adiantado precisa de menos apoio. As que o aluno pode fazer vêm na frente; as trancadas ficam **acinzentadas**, com o motivo escrito (desempate deixado para o Claude: o apagado já quer dizer "não dá" no Planejar e na Grade, e o verde em toda linha de uma lista viraria ruído).
- **Atividades que contam como optativa entram agora** (Civil, Mecânica 2025.1, Elétrica e Automação).

## 2026-12-05 — Ajustes depois do teste do Gabriel

- **Grade, palavra "equivalente":** a caixa diz "A INE5421 · … é equivalente. Gostaria de trocar para ela?" e o botão "Trocar para a INE5421" ("equivalente" é a palavra que o aluno da UFSC já usa; o botão responde à pergunta). Pelo mesmo motivo: "A equivalente (INE5421) já está na sua grade" e, no Relatório, "matrícula na INE5421 (equivalente)".
- **Grade, matéria sem turma:** só a matéria fica apagada (caixa, cor, código, nome, créditos); "sem turmas neste semestre/campus" fica em vermelho cheio. O apagado diz que não dá para marcar, o texto diz por quê.
- **Histórico, cumprida pela equivalente:** código e nome em cinza mais claro, para o "Equivalente (X)" em negrito se destacar. Cinza em vez de transparência, porque o cartão já é cinza (concluída) e ficaria ilegível.
- **Grade: conflitos, "Sugerir matérias" e turmas que não cabem** ficam para uma conversa nova, começando pelo rascunho (issues abertas com a análise). Não mover as linhas sozinho (a ordem é do aluno); a área tracejada só no modo "Mostrar só os conflitos", que sai sozinho com "✓ Conflito resolvido"; trocar de matéria só depois de tentar outra turma, e com confirmação; sugeridas entram no plano só quando o aluno mantém.

## 2026-12-04 (noite) — Equivalências, estágio de caminhos e nomes cortados

Rascunho: https://claude.ai/artifact/7t6tonRLCjnxQTHsC7sJdS.

- **Matéria substituída que o PDF lista duas vezes: um cartão só (opção B)**, com o texto do Gabriel, "Equivalente (DAS5332)". A etiqueta aparece normal na oficial que esconde a antiga (nada some em silêncio) e **em negrito** quando a matéria foi cumprida pelo código de fora (importado, escolhido na gaveta ou salvo antes da troca de código). A etiqueta só aparece onde faz diferença: ~640 cartões têm equivalência com código antigo só no PDF e ficariam poluídos.
- **Gêmeas só quando é a mesma vaga:** pelo menos uma obrigatória, mesmos créditos, e cada uma só tem a outra como equivalente 1:1 no currículo. Hoje: Automação (DAS5332, DAS5142), Mecânica 2006.1, Alimentos, Elétrica (EEL7521) e Eletrônica (EEL7013). Pares de optativas (EAS5341 de 2 créditos ≡ DAS5341 de 4; EPS7067 em inglês ≡ EPS7045) seguem como estão.
- **O que fica salvo é o código que o aluno fez**; o "cumprido" é calculado (`src/equivalencias.js`). Vale para a importação e para a gaveta das optativas, que agora também acha matéria de fora equivalente a uma **obrigatória** e marca a obrigatória (sem contar como horas de optativa).
- **Pré-requisito nos dois sentidos** (erro achado em 04/12, sem querer segundo o Gabriel): em Eletrônica, quem fez a EEL7013 não destravava a EEL7093, que pede a EEL7091.
- **Optativa usada para cumprir obrigatória não conta de novo como optativa** (Eletrônica: a EEL7610 vale por qualquer uma de 7 optativas).
- **Estágio "1 longo ou 2 curtos" em Elétrica e Eletrônica** (Eletrônica: confirmado pelo Gabriel), regra lida do texto do PDF. Uma vaga, contada uma vez; o outro caminho aparece tracejado, "Não precisa: fez o Longo". "Marcar a fase inteira" não escolhe o caminho. Em Eletrônica, que lista os estágios na seção de optativas, o estágio sai das atividades e é marcado na gaveta.
- **Contas por vaga:** obrigatórias, "Falta", Esp e previsão contam cada vaga uma vez (Elétrica: 20 créditos a menos; Automação: 8).
- **Nomes cortados** (6 matérias, nome de 3 linhas ou quebrado na virada da página) corrigidos no leitor do PDF, numa melhoria separada.
- **Grade:** matéria sem turma cuja equivalente tem turma: **opção A** (pergunta na linha, o aluno toca "Usar a X"). Sem a linha "confira no CAGR": segundo o Gabriel, dá para se matricular na equivalente. A sugestão do Planejar também passa a usar a equivalente com turma.
- **Grade (05/12, implementação):** o plano continua com a matéria do currículo e a equivalente entra na grade "no lugar dela" (troca guardada por semestre e campus); o Relatório diz em qual código se matricular. Conferido no MatrUFSC 2027.1: 119 matérias dos currículos sem turma com equivalente que tem turma (não só Computação 2027.1: as três Produções de 2007.1, Arquitetura e Mecânica 2025.1 também). A linha da matéria saiu do `Grade.js` para `LinhaMateria.js` (CSS Modules), em duas linhas no celular.

## 2026-12-04 (tarde) — Cabeçalho, faixa "Falta" e optativas em gaveta

- **Cabeçalho mais forte, faixa "Falta" discreta:** na 1ª versão a faixa (caixa azul) chamava mais atenção que o cabeçalho. Agora o cabeçalho tem o ícone do site antes do curso (ideia do Gabriel), título e abas maiores, e no celular as abas viram uma barra de 5 botões; a faixa virou uma linha de texto, com menos espaço em cima e embaixo.
- **Sem o aviso verde depois de importar o histórico:** a conferência já mostra o que vai ser marcado. No PC, instrução e importação lado a lado.
- **Optativas saem do cartão/coluna e vão para uma gaveta.** Primeiro a opção A do rascunho (alça presa na borda da tela): o Gabriel testou e recusou, porque ficou escondida e o texto em pé ficou estranho. Ficou a **opção C**: um quadro "Optativas" no topo do Histórico, ao lado da instrução e da importação (no celular, logo abaixo da instrução), que abre a mesma gaveta. O mapa de fases continua com a largura toda no PC. O evento `optativas_abertas` (origem quadro/faixa) mostra por onde as pessoas chegam.
- **Gaveta enxuta:** ao abrir aparecia informação demais (Gabriel). Agora: horas, busca, "Já fiz", e duas seções fechadas, "Ver a lista do seu currículo" (as áreas num bloco só, ideia dele) e "Outros requisitos" (ideia dele). A legenda de duas cores só aparece quando há matéria de outro curso.
- **Texto apagadinho embaixo da busca de optativas** (Gabriel; o texto ficou a meu critério): "Vale até matéria de outro curso, desde que você já tenha feito.", com o limite ou o "confirme com a coordenação" do currículo. Onde matéria de outro curso não conta (Mecânica 2025.1, Civil 2020.1), o texto diz isso, para não enganar o aluno.
- **Aprovados e no ar em 04/12:** cabeçalho, faixa "Falta", seção do Relatório, topo do Histórico e a gaveta das optativas (o Gabriel aprovou o merge já com o texto novo).
- **Optativas no Planejar ficam para depois** (Gabriel), usando a mesma gaveta com "Planejar" no lugar de "Já fiz".

## 2026-12-04 — Entrega 2: optativas no ar e próximas decisões

- **Optativas no Histórico aprovadas e no ar** (PR #56). Matéria de fora da lista: **opção A** do rascunho (uma busca só, em dois blocos, "Da lista do seu curso" e "De outros cursos", com títulos maiores a pedido do Gabriel; "Informar nome e horas" quando não acha). No PC, coluna fixa mais estreita (300 px).
- **Currículo que não diz se matéria de outro curso conta** (8 currículos): mostrar e contar, com "confirme com a coordenação" (opção A).
- **Automação: 468h de optativas** (432 profissionalizantes + 36 livres, pelas regras do PDF; a capa só traz 432).
- **"O que falta para formar":** o Gabriel achou que, sendo só informação, talvez coubesse no Relatório. Combinado: seção completa no Relatório e no PDF **sempre**; a faixa "Falta:" em todas as abas (opção C do rascunho) vai para o link de teste, e só entra se ele gostar.
- **Estágio de Elétrica 2005.1** (Curto I + Curto II + Longo, os três hoje obrigatórios): vira uma vaga com dois caminhos, "1 longo **ou** 2 curtos", contada uma vez (opção A). Sai junto com as equivalências (#36), que é o mesmo mecanismo.
- **Grade: matéria sem turmas com equivalente que tem turma** oferece usar o equivalente (ex.: Computação 2027.1, INE5820 sem turma em 2027.1 ↔ INE5421 com turma). Também junto com as equivalências.

## 2026-12-04 — Entrega 2: replanejamento

- **Ordem:** primeiro o rascunho visual (optativas + "o que falta para formar"), depois a implementação. Correções de dado que não mudam a tela vão antes, em melhorias pequenas e separadas.
- **Optativas ficam no Histórico, bem visíveis:** para o aluno, é ali que ele marca tudo o que já fez, inclusive optativas (Gabriel). Rascunho: cartão com horas feitas/exigidas, "Já fiz", busca e lista por grupo; no PC, coluna fixa ao lado das fases (hoje ficam escondidas depois da 10ª fase).
- **"O que falta para formar":** obrigatórias e optativas são calculadas; estágio, TCC, extensão e atividades complementares aparecem como itens a cumprir, com as horas exigidas, que o aluno marca (opção B). Os detalhes ainda serão discutidos na implementação. Aba nova só se for melhor para o aluno (três versões no rascunho; escolha pendente).
- **Carga de optativas tirada do texto do PDF** onde a capa não informa ou erra (Materiais, Produção Civil, Elétrica e Mecânica), numa melhoria separada: é a opção com menos chance de criar erro novo. Cada número fica com o trecho do PDF e só vale se o trecho continuar no PDF.
- **Quando o PDF se contradiz e ninguém sabe qual vale:** usar o número mais específico (o que cita fases ou portaria) e avisar o aluno para confirmar com a coordenação. Computação 2007.1 não é contradição, é regra por ano de entrada: fica com a capa até a tabela de regras virar código.
- **Regras de integralização dos 20 currículos levantadas** em `docs/regras_integralizacao.md`. Achados que mudam o desenho: optativa "livre" (qualquer matéria da UFSC) em pelo menos 8 currículos; tetos por grupo; regras por ano de entrada; Produção 2023.1 com 378h e 432h de optativas no mesmo PDF.

## 2026-12-03 — Ícone do site

- **Ícone "P de grade"** (versão B3, escolhida pelo Gabriel no canvas do ícone): um P quadrado feito de blocos de grade, com o miolo rosa, sobre o azul-marinho do site. Substitui o emoji 🎓, que o Safari não mostrava e mudava de cara em cada sistema.
- **Rosa e verde um tom mais claros sobre o azul-marinho** (`#ec4899` no lugar de `#db2777`): os originais ficam com pouco contraste no fundo escuro. Só no ícone; o site não muda.
- **Pacote completo, não só o favicon:** SVG + ICO de reserva + ícone da tela inicial (iPhone e Android) + manifest sem `display` (o site não vira "app instalável", só ganha ícone ao ser salvo na tela inicial).

## 2026-12-03 — Domínio próprio

- **Endereço oficial: www.plangrad.com.br** (Registro.br, DNS do próprio Registro.br). O www é o principal por recomendação da Vercel; `plangrad.com.br` e o antigo `plangrad.vercel.app` redirecionam para ele com 308, então os links já divulgados continuam funcionando.
- **Para o Google trocar o resultado da busca:** redirecionamento permanente + `canonical` no `index.html` + `sitemap.xml`; o Search Console fica como passo opcional, feito pelo Gabriel.
- **O domínio novo precisa estar em `ENDERECOS_OFICIAIS`** (`src/rastreio.js`): na primeira hora no ar, as visitas pelo www saíram como "teste" e o filtro escondeu do PostHog.

## 2026-12-02 — Entrega 1 fechada

- **O Gabriel fechou a Entrega 1** depois de testar cada item no link de teste (o "testar tudo junto" virou teste item por item). Próxima: Entrega 2, começando pelo replanejamento e por um rascunho visual.

## 2026-12-02 — Entrega 1 no ar

- **Desenvolvimento da Entrega 1 concluído** (eventos, SIN, currículos, página inicial, buscas, importar o histórico). A entrega fecha com a Revisão 1 do Gabriel e a decisão do #11, que abrem a próxima sessão.
- **Marcar várias de uma vez = "Marcar a fase inteira"** (decisão do Gabriel, a opção mais leve): um botão discreto por fase no Histórico, que vira "Desmarcar a fase". O "estou na fase X" ficou de fora: a importação pelo PDF já resolve quem quer marcar tudo de uma vez.

## 2026-12-02 — Importar o histórico pelo PDF do CAGR

- **Entrada: área pontilhada compacta marcada "Opcional"** (terceira versão). O quadro grande parecia obrigatório; a linha só de texto ficou escondida demais. Botão de contorno (não preenchido, para não competir com o caminho principal); no PC aceita o PDF arrastado. Na página inicial, escolhe o curso sozinho.
- **pdf.js no navegador, carregado só ao importar** (155 KB a mais só para quem usa). O PDF nunca sai do aparelho. Do cabeçalho só curso e currículo.
- **Importar só acrescenta**; o que não é marcado aparece na conferência. (V), (R) e (S) ficam em "Confira", desmarcadas: ninguém sabia se contam, e marcar errado destrava matérias que o aluno não pode cursar.
- **Conferência pelas horas:** o próprio histórico imprime as horas aprovadas acumuladas; se a soma do site não bater, a tela avisa. Pega mudança de formato do CAGR sem depender de alguém reclamar.
- **Testes só com histórico inventado** (repositório público); o real foi usado para entender o formato e apagado.

## 2026-12-02 — Buscas tolerantes

- **Uma função de busca para o site todo** (`src/busca.js`), sem biblioteca: além de acento, maiúscula e espaço no código, ignora o fim de gênero/número das palavras, porque só tirar o acento não resolvia "logistica" → "Logísticos" (caso da rodada de testes). Busca aproximada com erro de digitação (tipo Fuse.js) ficou de fora: mais peso no site e resultados menos previsíveis; voltar a ela se aparecer reclamação.
- **Busca sem resultado sempre avisa**, e na Grade a matéria que já está na grade diz isso em vez de "sumir".
- **Matérias de mesmo nome: marcar, não juntar** (pergunta do Gabriel sobre as três "Gestão Ambiental"). Não são equivalentes (departamentos e cargas diferentes) e só uma conta para o aluno. Escolhida a opção 1: o que é do currículo vem primeiro e marcado, e o que vale por uma matéria dele também; descartados o nome do departamento (tabela de siglas para manter) e esconder as de outros cursos (some em silêncio). Juntar fica para as equivalências do histórico.

## 2026-12-02 — Página inicial: curso primeiro e ano do currículo

- **Sem curso padrão; o curso é a primeira coisa da tela**, e as abas ficam travadas até a escolha. O site lembra o curso. Os dois avisos ("sou estudante aprendendo…", "versão de testes") viraram um rodapé curto.
- **O currículo vem de "Quando você entrou no curso?", em botões com só as faixas que mudam algo** (ideia do Gabriel, no lugar da lista de semestres do 1º rascunho). Escolhida no lugar de "escolher o currículo direto" porque todo aluno sabe quando entrou, e assim o site consegue avisar quando não tem o currículo dele.
- **Currículo que falta: aviso + "Usar mesmo assim" + e-mail pronto para o Gabriel** adicionar. Produção antes de 2023.1 leva aos três cursos antigos (Civil, Elétrica, Mecânica).
- **Texto do currículo que falta (sugestão do Gabriel):** "Infelizmente…", tom tranquilizador e o e-mail escrito na tela, abrindo já preenchido. Acrescentado "(não é o seu histórico)" para ninguém mandar o histórico com notas.
- **Versões de calouro entram no site** (CCO, Civil e SIN 2027.1). Mecânica vira um curso só, com dois currículos.
- **PostHog: tráfego interno marcado e filtrado** (`ambiente` ≠ teste/local, `interno` não definido), ligado como padrão dos gráficos novos; os existentes ficaram como estavam.

## 2026-12-02 — Currículos atualizados com os PDFs baixados em 02/12

- **Versão do currículo no site = a dos alunos atuais**, porque é quem planeja a matrícula. As versões de calouro (2027.1) ficam guardadas até existir a escolha do ano. Por isso SIN voltou do 2027.1 para o 2011.1.
- **8 cursos atualizados na mesma versão** (o CAGR mudou o conteúdo sem mudar o número): Arquitetura, Automação, Eletrônica, Mecânica, Produção Plena, Produção Civil, Produção Elétrica e Produção Mecânica. Elétrica e Química continuam nas versões antigas (2027.1 ainda incompleto).
- **Comparar antes de cada matrícula** com `scripts/comparar_curriculos.js`, porque o número da versão não avisa que algo mudou.
- **Matéria marcada que mudou de código** (ex.: DAS→EAS em Automação) deixa de aparecer como feita. Fica para uma melhoria separada: converter sozinho quando houver equivalência 1:1.

## 2026-12-02 — Entrega 1: eventos do PostHog e optativas de SIN

- **Eventos próprios no PostHog (PR #34):** os seis da issue #25, mais `aba_aberta` e `txt_baixado`. Só contagens e o curso, nunca códigos de matérias.
- **Tráfego interno: marcar, não bloquear.** Todo evento leva `ambiente` (producao/teste/local), e `?interno=1` marca o navegador. Escolhida no lugar do opt-out para dar para conferir os próprios eventos. Falta ligar o filtro "internal and test users" no PostHog.
- **Histórico, plano e grade:** o evento sai 4 s depois do último clique (ou na hora, se a aba do navegador for escondida), e não ao sair da aba do site, para contar também quem fecha a página direto.
- **Ano do currículo no `curso_escolhido`:** entra junto com o seletor de ano (#4), que vai pôr o ano no database.
- **Parser e "Outras" (PR #33):** os currículos 2027.1 chamam a seção de optativas só de "Outras". O teste do database aceita exceções fiéis ao PDF, desde que listadas com o motivo (Cálculo 4 em Produção Civil, fase 9 vazia em Automação).
- **Para a Entrega 2 (#30):** 5 cursos usam a carga de optativas padrão (288h) porque a capa do PDF não a informa: SIN, Produção Plena, Produção Civil, Produção Elétrica e Materiais. Automação pula da 8ª para a 10ª fase.

## 2026-12-02 — Prioridade 2: o que entra na v2.0

- **Prazo:** v2.0 no ar até meados de janeiro de 2027, antes da matrícula de 2027.1. Ajustar quando o calendário de 2027 sair. Sem prazo por semana: objetivos, tarefas e uma revisão ao fim de cada entrega (plano na issue #31).
- **Mais cursos antes do SisACAD:** o relançamento oficial atinge a UFSC inteira, e hoje só o CTC funciona. O SisACAD fica para depois do relançamento.
- **Ideias novas aprovadas:**
  - importar o histórico (#27);
  - compartilhar a grade (#17, começando pelo link e pela imagem);
  - exportar para o Google Agenda (#28);
  - vagas e turma lotada (#29), considerada imprescindível.
- **Importar o histórico pelo PDF, não colando o texto:** o texto copiado do "Histórico Síntese" sai em blocos de coluna e muda de ordem entre os semestres. Ler pelas posições no PDF é robusto. A leitura é no navegador e nada sai dele.
- **"O que falta para eu me formar" (#30):** visão do Gabriel. O guia cobre obrigatórias, optativas por grupo, vagas de "Optativa I…VII" nas fases, extensão, AACC, estágio e TCC. É a base das optativas (Entrega 2). Claude decide quando trazer cada ponto para o Gabriel; o primeiro é o rascunho visual.
- **Dados pessoais:** histórico real nunca entra no repositório público. Testes só com dados inventados.
- **Merge de PR só de documentação:** Claude faz sozinho e avisa. PR que mexe no site sempre espera o teste e a aprovação do Gabriel.

## 2026-12-02 — Retomada do projeto

- **Forma de trabalho:** Claude trabalha numa cópia na nuvem, uma branch por melhoria. A Vercel gera o link de teste, Gabriel testa e aprova, e só então entra na `main`. Nada direto na `main`.
- **Repositório:** trabalhar no público (`plangrad`) por enquanto, porque o site está pouco usado fora da época de matrícula. O privado (`plangrad-dev`) fica guardado. Quando o site estiver em uso pleno (2027.1), copiar a `main` para o privado e **religar a Vercel ao privado**, para não perder os links de teste.
- **Backlog:** issues do GitHub, com etiquetas de tipo e da ordem de prioridades. Decisões aqui.
- **Estilo:** migração gradual para CSS Modules. Componente novo ou mexido migra inteiro. Escolhida no lugar de "migrar tudo antes", que atrasaria a UX, e de "só um arquivo de tema", que manteria hover, foco e modo escuro difíceis.
- **CRA → Vite:** adiado para a fase técnica. Só troca a ferramenta de build e não gera retrabalho nas telas. Antecipar se o `npm install` ou o `npm start` quebrarem.
- **Papel do Gabriel:** aprova as entregas e lê o resumo das decisões técnicas. Por enquanto sem tarefas de implementação: o foco é lançar rápido e bem.
- **Princípios:** "se formos fazer pouco, que o que façamos seja bem feito". Assumir que o estudante não lê e só tenta usar.
- **Prioridades, em ordem:**
  1. Forma de trabalho.
  2. Revisar funcionalidades com base em evidência.
  3. Optativas.
  4. Facilitação: buscas tolerantes, simplificar.
  5. Planejador do curso inteiro.
  6. Demais cursos.
  7. Demais campi.

  Depois, melhorias técnicas. Ter dados próprios de turmas (não depender do MatrUFSC) continua importante, depois da UX.
- **Correção do MatrUFSC (PR #1, no ar em 02/12):** o parser aceita os dois formatos de disciplina, descarta turmas canceladas e dá erro visível se o formato mudar de novo, em vez de mostrar "sem turmas".
- **Relançamento em 2027.1:** oficial, pelo Jornal da UFSC e pelos fóruns. Os dados de julho vieram de uma divulgação como "projeto em desenvolvimento" (muito clique de curiosidade) e devem ser lidos com cautela.
- **Testes de link:** Claude testa cada link de teste no navegador do app (logado na Vercel e fora do PostHog) antes de pedir aprovação.

## Julho de 2026 — resumo (detalhes em `docs/historico/`)

- **14/07:**
  - Projeto saiu do OneDrive, foi para o GitHub e entrou no ar na Vercel. PostHog integrado em 15/07.
  - Esp calculado por curso (não mais 18 fixo).
  - Adicionar matéria na Grade põe no plano: o plano é a fonte única.
  - Relatório lista todo o plano, inclusive matérias de fora do currículo.
  - Avisos de "versão de testes" na página inicial, nas optativas e na Grade.
  - Mapa de fases menor, para caber em telas 16:9 (o accordion no desktop foi descartado porque mataria o preview no hover).
- **13/07:**
  - Sugestão de matérias: pontuação + incompatibilidade 100%, com transparência ("incompatível com X").
  - Selo de pré-requisito de horas.
  - Onboarding guiado: introdução em cada aba, botões de "próxima etapa", Planejar bloqueado sem histórico.
- **12/07:** preview de pré-requisitos no hover (desktop); desktop confirma em 1 clique.

## Em aberto

- Quem sai pela formatura: considerar a matéria oferecida só em um semestre do ano (pelos semestres anteriores do MatrUFSC) e o pré-requisito de horas (estágio, TCC). Anotado em 12/12.

- Matérias de fora do currículo contam na previsão de formatura? Hoje não.
- Pesos da pontuação da sugestão: ajustar com históricos reais.
- Compartilhar a grade com amigos: link com o plano dentro (sem servidor) + imagem para o WhatsApp, aprovado em 02/12; ficou para depois do teste com colegas. Versões com outras matérias: só se o teste pedir (12/12).
