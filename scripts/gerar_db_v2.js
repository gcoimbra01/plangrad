const fs = require('fs');
const path = require('path');

const curriculosDir = path.join(__dirname, '..', 'public', 'curriculos');

function parseCurriculum(filename, cursoKey, nomeCurso) {
    const textPath = path.join(curriculosDir, filename);
    if (!fs.existsSync(textPath)) return null;

    const linhas = fs.readFileSync(textPath, 'utf8').split('\n');
    const disciplinasObj = {};
    let currentBlock = [];
    let blocks = {};
    let floatingReqs = []; // Guarda códigos perdidos de pré-requisitos (quebraram de linha)

    for (let i = 0; i < linhas.length; i++) {
        let line = linhas[i].trim();

        // Identifica marcadores de fase
        const faseMatch = line.match(/^Fase\s+(\d+)/i) || line.match(/^(\d+)ª\s+Fase/i);
        if (faseMatch) {
            const faseNum = parseInt(faseMatch[1]);
            blocks[faseNum] = [...currentBlock];
            currentBlock = [];
            floatingReqs = []; // reseta pra garantir
            continue;
        }

        // Se a linha tiver APENAS um código de disciplina (ex: "MTM3121)" ou "(MTM3110"), é um pré-requisito que quebrou linha!
        const floatMatch = line.match(/^\(?([A-Z]{3}\d{4})\)?$/);
        if (floatMatch) {
            // Se o código for idêntico a um equivalente da EPS2302 (Introdução à Engenharia de Produção), ignoramos
            // (ajuste mínimo de ruído). A vasta maioria das quebras são de pré-requisitos.
            if (floatMatch[1] !== 'EPS7029') {
                floatingReqs.push(floatMatch[1]);
            }
            continue;
        }

        // Identifica uma disciplina real. 
        // O padrão deve conter a sigla Ob, Op, EXT ou Ex no meio da string.
        const discMatch = line.match(/^([A-Z]{3}\d{4})\s+(.+?)\s+(Ob|Op|EXT|Ex)\s+(\d+)\s+(\d+)(.*)$/);
        if (discMatch) {
            const id = discMatch[1];
            const nome = discMatch[2].trim();
            const tipoStr = discMatch[3];
            const aulas = parseInt(discMatch[5]);
            const resto = discMatch[6]; // NÃO USAR TRIM() AQUI! Os espaços são essenciais para achar a coluna!

            let tipo = "obrigatoria";
            if (tipoStr === "Op" || tipoStr === "Ex") tipo = "optativa";

            // Se a matéria já existe no banco (pode aparecer repetida no PDF como optativa), ignoramos a repetição
            if (!disciplinasObj[id]) {
                let reqHoras = 0;
                const nomeLower = nome.toLowerCase();
                
                // Horas mínimas hardcoded com base na UFSC
                if (nomeLower.includes('estágio')) reqHoras = 2500;
                if (nomeLower.includes('projeto final')) reqHoras = 2800;
                if (nomeLower.includes('metodologia de pesquisa') || nomeLower.includes('metodologia de projeto')) reqHoras = 2500; // Correção baseada no feedback

                // Solução robusta: O PDF preserva os espaços em branco!
                // Coluna de Equivalentes: começa ao redor do índice 12.
                // Coluna de Pré-Requisitos: começa ao redor do índice 43.
                // Coluna de Horas (reqHoras): começa ao redor do índice 93.
                
                let req = [...floatingReqs]; // Adiciona os códigos que quebraram de linha!
                floatingReqs = []; // Consumiu, reseta!
                
                // Vamos extrair as informações baseadas na posição (índice) na string 'resto'
                // Procuramos por códigos no formato XXX0000
                const matches = [...resto.matchAll(/[A-Z]{3}\d{4}/g)];
                
                for (const match of matches) {
                    const idx = match.index;
                    // Se o índice for maior que 35, pertence à coluna de Pré-requisitos!
                    // (Ignoramos se for menor, pois pertence à coluna de Equivalentes)
                    if (idx > 35 && idx < 80) {
                        req.push(match[0]);
                    }
                }

                // Procuramos por carga horária (ex: 2500 hs ou 3000 hs)
                const hsMatch = resto.match(/(\d+)\s*hs/);
                if (hsMatch && hsMatch.index > 80) {
                    reqHoras = parseInt(hsMatch[1]);
                }

                disciplinasObj[id] = {
                    id,
                    nome,
                    cred: aulas,
                    req: req,
                    reqHoras: reqHoras,
                    equivalentes: [],
                    tipo
                };

                currentBlock.push(id);
            }
        }
    }

    // O que sobrar no currentBlock após todas as fases normais será Optativas (Fase 0)
    blocks[0] = [...currentBlock];

    // Agora vamos montar o array final atribuindo a fase correta a cada disciplina
    const disciplinas = [];
    
    // Mapear cada ID para sua respectiva fase baseada nos blocos construídos
    Object.keys(blocks).forEach(faseStr => {
        const faseNum = parseInt(faseStr);
        blocks[faseStr].forEach(id => {
            if (disciplinasObj[id]) {
                // Sobrescreve a fase da disciplina com o número do bloco onde ela foi fechada
                disciplinasObj[id].fase = faseNum;
                // Optativas são sempre tipo optativa e fase 0
                if (faseNum === 0) {
                    disciplinasObj[id].tipo = "optativa";
                }
                disciplinas.push(disciplinasObj[id]);
            }
        });
    });

    return {
        id: cursoKey,
        nome: nomeCurso,
        centro: "CTC",
        limites: {
            cargaOptativas: 288,
            horasEstagio: 324,
            horasTCC: 126
        },
        disciplinas
    };
}

function processAll() {
    const cursos = [];
    
    const c1 = parseCurriculum('Mecânica novo_extraido.txt', 'mec_novo', 'Engenharia Mecânica (Novo)');
    if (c1) cursos.push(c1);
    
    const c2 = parseCurriculum('Mecânica antigo_extraido.txt', 'mec_antigo', 'Engenharia Mecânica (Antigo)');
    if (c2) cursos.push(c2);
    
    const c3 = parseCurriculum('CURRICULO_ENGENHARIA_DE_PRODUÇÃO_-_BACHARELADO_20231 (4)_extraido.txt', 'prod_plena', 'Engenharia de Produção Plena');
    if (c3) cursos.push(c3);

    const outputPath = path.join(__dirname, '..', 'src', 'db_extracao.json');
    fs.writeFileSync(outputPath, JSON.stringify(cursos, null, 2));
    console.log(`Extração concluída com sucesso! Salvo em ${outputPath}`);
}

processAll();
