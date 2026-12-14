# Regras de integralização dos 20 currículos

Levantamento de 04/12/2026, lido nos PDFs do CAGR que estão em `public/curriculos/`. Base do "o que falta para eu me formar" e das optativas da Entrega 2.

**Por que existe:** as regras ficam em texto livre, nas "Observações" ou no começo de cada seção do PDF. Cada curso escreve de um jeito, e o leitor de PDF (`gerar_db_v3.js`) não tira isso sozinho. O que já virou código está em `scripts/regras_curriculos.js`, com o trecho do PDF.

**Como ler:** h-a = horas-aula (1 crédito = 18 h-a). "Livre" = qualquer matéria da UFSC, fora do rol do curso. "No site" = o que o `database.js` usa hoje.

**Cuidado:** o CAGR muda o texto sem mudar a versão do currículo. Conferir de novo em janeiro, junto com o `comparar_curriculos.js`.

## Achados que mudam o desenho

1. **Optativa "livre" é comum.** Em pelo menos 8 currículos, parte das optativas pode ser qualquer matéria da UFSC: Alimentos, Química, Sanitária, SIN, Elétrica, Mecânica antiga, Automação e talvez Produção 2023.1. Nesses cursos, o cartão de optativas precisa de um jeito de marcar uma matéria que não está na lista do curso.
2. **Teto por grupo.** Mecânica (Bloco Especial), Civil e Elétrica (atividades complementares contando como optativa) e Computação antiga (extracurriculares) limitam quanto de um grupo conta.
3. **Regra por ano de entrada.** Computação 2007.1 (2018.2 / 2019.1), Química 1991.1 (2011.2) e Civil 2020.1 (quem migrou do 1991.1). O site só pergunta o ano de entrada quando ele muda o currículo.
4. **Conflitos dentro do próprio PDF.** Produção 2023.1 traz 378h e 432h de optativas, e 423h e 432h de extensão. Produção Mecânica: capa 270h, texto 126h (resolvido: vale o texto, ver `regras_curriculos.js`).
5. **Os currículos de 2027.1 (Computação, Civil e SIN) não informam nada:** a capa vem com carga zerada e as observações vêm vazias. O site usa 288h como palpite.
6. **Automação:** o site usa 432h (a capa), mas a regra soma 468h (432 profissionalizantes + 36 livres ou atividades complementares).

## Por currículo

### Produção 2023.1 (`prod_plena`) · no site: 378h
- **Optativas: 378h-a** no resumo (Portaria 109/2025, a mais recente), na capa e nas vagas "Optativa I…VII" (5 na 9ª fase e 2 na 10ª, 54h cada).
  - **CONFLITO:** o texto da Portaria 045/2024 diz 432h-a: no mínimo 324h-a da área (trilhas GOP e/ou EPP, graduação ou pós) e 108h-a extracurriculares de qualquer departamento. Não está claro se a regra das 108h livres continua valendo com as 378h. **Perguntar ao Gabriel / à coordenação.**
- **TCC:** 90h-a (Projeto Final de Curso I, 36h, e II, 54h). Obrigatórias nas fases.
- **Estágio:** 216h-a (EPS2310, 10ª fase).
- **Atividades complementares:** 36h-a (EPS2300; o PDF diz Ob, mas fica na seção de optativas).
- **Extensão:** 432h-a no resumo; o texto diz 423h-a mínimo. Divisão: 378h nas obrigatórias com "Ext" no nome; até 54h em ações de extensão (EPS0023 a EPS0026); até 54h em optativas.

### Produção Civil 2007.1 (`prod_civil`) · no site: 108h (desde 04/12)
- **Optativas: 108h-a**, 72h na 4ª fase e 36h na 10ª ("conforme orientação do Colegiado").
- **Estágio:** EPS7080 (9ª fase). Atividades complementares A e B (EPS7036/7037) na lista de optativas.

### Produção Elétrica 2007.1 (`prod_eletrica`) · no site: 198h (desde 04/12)
- **Optativas: 198h-a**, 54h na 3ª fase, 72h na 8ª e 72h na 10ª (Portaria 242/2020).
- **Estágio:** EPS7080 (9ª fase).

### Produção Mecânica 2007.1 (`prod_mecanica`) · no site: 126h (desde 04/12)
- **Optativas: 126h-a**, 72h na 8ª fase e 54h na 10ª. A capa diz 270h; o texto bate com as vagas nas fases e com o total da capa (4338h-a).
- **Estágio:** EPS7080 (9ª fase).

### Mecânica 2025.1 (`mec_novo`) · no site: 288h
- **Optativas: 288h-a.** Contam:
  - optativas de Eng. Mecânica e Tópicos Especiais;
  - Bloco Especial, até 72h-a;
  - pós-graduação e intercâmbio (por validação);
  - monitoria, 18h-a por semestre, até 54h-a, dentro do Bloco Especial. **No site desde 06/12** (EMC5031 a 5033 contam como optativa; o limite de 72h do Bloco Especial ainda não é conferido).
  - **Matéria de outro curso da UFSC não conta.**
- **Extensão:** 468h-a. **TCC:** 126h-a. **Estágio:** 324h-a (EMC5805, 10ª fase). Portaria 139/2024.

### Mecânica 2006.1 (`mec_antigo`) · no site: 576h
- **Optativas: 576h-a:** até 162h-a do Bloco Especial (Portaria 25/2008); até 108h-a extracurso livre (Portaria 298/2013). Intercâmbio validável como optativa de Projeto, Fabricação, Térmica ou Extracurso. Educação Física Curricular não conta.
- **Estágio:** EMC5522 (10ª fase).

### Civil 2020.1 (`civil`) · no site: 432h
- **Optativas: 432h-a do rol, incluindo até 54h-a de atividades complementares**, de preferência na 8ª e 9ª fases (Portaria 141/2023). **No site desde 06/12:** a ECV2905 (54h) conta como optativa.
- Quem migrou do 1991.1: até 270h-a de matérias antigas não equivalentes contam como optativa.
- **Estágio:** 540h-a (ECV2000). **Projeto Integrador (TCC):** 144h-a (ECV2903 e ECV2002).
- **Extensão:** ECV2906 (Atividades Extensionistas, 108h-a, optativa). Há regras de transição para quem entrou até 2022.2.

### Civil 2027.1 (`civil_2027`) · no site: 288h (palpite)
- PDF sem observações e com a carga da capa zerada. Estágio ECV2001 (10ª fase); TCC ECV2903 e ECV2002.

### Arquitetura 2026.1 (`arq`) · no site: 162h
- **Optativas:** 162h-a. **Extensão:** 468h-a (396h nas obrigatórias + 72h em ações de extensão, ARQ2000). **Atividades complementares:** 18h-a (ARQ2040).
- **TCC:** 180h-a (ARQ2911 e ARQ2100). **Estágio:** 180h-a (ARQ2805 e ARQ2905). Portaria 127/2025.

### Computação 2007.1 (`cco`) · no site: 432h
- **Depende do ano de entrada** (Portaria 076/2022):
  - **Até 2018.2:** 432h-a = optativas (288 a 432) + extracurriculares (até 144).
  - **A partir de 2019.1:** 672h-a = optativas (288 a 636) + extracurriculares (até 348) + atividades complementares (36 a 384).
- **TCC:** 270h-a (INE5433 e INE5434). Estágios I e II (INE5444 e INE5445) são optativos. Vagas "Optativa I…IV" nas fases (tipo Ob).

### Computação 2027.1 (`cco_2027`) · no site: 288h (palpite)
- Capa zerada e nenhuma regra de optativas no texto. Extensão: até 252h-a numa única atividade. TCC: INE5836 e INE5837.

### Sanitária 2015.1 (`sanitaria`) · no site: 162h
- **Optativas: 162h-a, no mínimo 108h-a do rol + 54h-a livres** (Portaria 343/2018). O rol vem agrupado por fase recomendada.
- **Estágio:** 360h-a (ENS5502). **TCC:** ENS7053.

### Alimentos 1991.1 (`alimentos`) · no site: 108h
- **Optativas: 108h-a, das quais até 54h-a livres** (Portaria 13/2010).
- **Atividades complementares:** mínimo de 90h-a (EQA5621). **Estágio:** EQA5611 (10ª fase).

### Química 1991.1 (`quimica`) · no site: 216h
- **Matrícula a partir de 2011.2:** 216h-a, no mínimo 162h-a do rol + 54h-a livres (Portaria 171/2011).
- **Antes de 2011.2:** 108h-a, no mínimo 54h-a do rol.
- **Estágio:** 720h-a (EQA5615).

### Automação 1991.1 (`automacao_antigo`) · no site: 504h (desde 14/12)
- **Optativas: 504h-a = 432h-a profissionalizantes + 72h-a livres** (rol de livres, que inclui a DAS5100 Atividades Complementares, ou qualquer matéria). As fases sugerem 216h (8ª) + 288h (9ª). Uma observação antiga dispensa 108h de optativas sem dizer de quem: não aplicada.
- PDF de 04/02/2022, sem a coluna "Pré CH" (as horas vêm no pré-requisito). **TCC:** 450h-a (DAS5511, pede DAS5501 e 3000h). **Estágio:** 288h-a (DAS5501, pede 1500h).

### Automação 2024.1 (`automacao`) · no site: 432h
- **Optativas: 468h-a = 432h-a profissionalizantes + 36h-a livres** (rol de optativas livres, atividades complementares ou outra matéria). **No site desde 06/12:** a DAS5200 (36h) conta nas livres.
- **Extensão:** 450h-a = 234h nas disciplinas + 216h em Ações de Extensão (no mínimo 108h em Projetos; DAS5300).
- **TCC:** 360h-a. **Estágio:** 216h-a (DAS5502).

### Eletrônica 2009.2 (`eletronica`) · no site: 720h
- **Optativas: 720h-a** (Portaria 377/2014). O texto não divide por área. A lista tem 16 atividades complementares (monitoria, pesquisa, extensão): a conferir se contam dentro das 720h.
- **TCC:** 360h-a. **Estágio:** 360h-a (curto I + II ou longo).

### Elétrica 2005.1 (`eletrica`) · no site: 432h
- **Optativas: 432h-a, no mínimo 288h-a em 4 das 6 áreas de especialização + 144h-a livres.** Até 144h-a de atividades complementares podem substituir as livres (Portaria 347/2014). **No site desde 06/12:** as 15 atividades contam nas livres; as 4 das 6 áreas ainda não são conferidas.
- **TCC:** 360h-a. **Estágio:** 360h-a (curto I + II ou longo).

### Materiais 2018.1 (`materiais`) · no site: 474h (desde 04/12)
- **Optativas: 474h-a** (402h-a para quem foi aprovado em MTM3100, Pré-Cálculo). Qualquer matéria de graduação da UFSC; o rol é sugestão.
- **Atividades complementares:** 126h-a (EMC6000). **TCC:** 288h-a. **Estágio:** 516h-a. Portaria 093/2022.

### SIN 2011.1 (`sin`) · no site: 288h
- **Optativas: 288h-a, no mínimo 216h-a do rol + 72h-a livres.**
- **Atividades complementares obrigatórias:** no mínimo 360h-a em uma ou mais áreas (INE5673 a INE5677).

### SIN 2027.1 (`sin_2027`) · no site: 288h (palpite)
- Capa zerada e nenhuma regra de optativas no texto. Atividades complementares INE5673 a INE5677 na lista.
