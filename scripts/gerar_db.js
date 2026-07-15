const fs = require('fs');
const path = require('path');

const curriculosDir = path.join(__dirname, '..', 'public', 'curriculos');

function parseTextToJSON(filename, cursoKey, nomeCurso) {
    const textPath = path.join(curriculosDir, filename);
    if (!fs.existsSync(textPath)) return null;

    const lines = fs.readFileSync(textPath, 'utf8').split('\n');
    const disciplinas = [];
    let currentFase = 1; // Começa na fase 1 por padrão (para capturar as matérias da pag 1)

    for (let i = 0; i < lines.length; i++) {
        let line = lines[i].trim();
        
        // Match Fase
        const faseMatch = line.match(/^Fase\s+(\d+)$/i) || line.match(/^(\d+)ª\s+Fase$/i);
        if (faseMatch) {
            currentFase = parseInt(faseMatch[1]);
            continue;
        }

        // Match Rol de Optativas
        if (line.toLowerCase().includes("optativas")) {
            currentFase = 0; // Everything from here on is Optativa unless Fase is found again
        }

        // Match Disciplina: ID NOME TIPO H/A AULAS [RESTO]
        // Ex: EMC5000 Cálculo 1 Aplicado à Engenharia Mecânica Ob 18 1
        const discMatch = line.match(/^([A-Z]{3}\d{4})\s+(.+?)\s+(Ob|Op|EXT|Ex)\s+(\d+)\s+(\d+)(.*)$/);
        if (discMatch) {
            const id = discMatch[1];
            const nome = discMatch[2].trim();
            const tipoStr = discMatch[3];
            const aulas = parseInt(discMatch[5]);
            const resto = discMatch[6].trim();

            let tipo = "obrigatoria";
            if (tipoStr === "Op" || tipoStr === "Ex") tipo = "optativa";
            if (currentFase === 0) tipo = "optativa";

            // Tentativa de extrair IDs do "resto" (que pode ser pre-requisitos ou equivalentes)
            let rawCodes = resto.match(/[A-Z]{3}\d{4}/g) || [];
            
            // Verifica se a próxima linha tem mais códigos (às vezes quebra a linha)
            if (i + 1 < lines.length) {
                const nextLineCodes = lines[i+1].match(/^[A-Z]{3}\d{4}/g) || [];
                // Também procura "eh" ou ")" na próxima linha para pegar pre-reqs quebrados
                const nextLineAllCodes = lines[i+1].match(/[A-Z]{3}\d{4}/g) || [];
                if (nextLineAllCodes.length > 0 && lines[i+1].includes(')')) {
                    rawCodes = rawCodes.concat(nextLineAllCodes);
                }
            }

            // Heurística de UFSC: geralmente a 1a coluna após Aulas é Equivalente (se houver), a 2a é Pre-requisito.
            // Se houver apenas 1 código, muitas vezes é equivalente.
            // Mas para o nosso app, vamos colocar todos no `req` pra não dar crash, a menos que consigamos separar.
            // Pelo PDF: "Equivalentes" "Pré-Requisito"
            // Vamos separar pela posição na string original? O rawText do pdf2json perde a posição x.
            
            let equivalentes = [];
            let req = [];
            
            // Heuristica basica: 
            if (rawCodes.length === 1) {
                // Se só tem 1 e a string tem "eh" ou "(", provavelmente é pré-requisito
                if (resto.includes('(') || resto.includes('eh')) {
                    req.push(rawCodes[0]);
                } else {
                    equivalentes.push(rawCodes[0]);
                }
            } else if (rawCodes.length >= 2) {
                equivalentes.push(rawCodes[0]);
                req = rawCodes.slice(1);
            }

            // Remover duplicatas
            req = [...new Set(req)];
            equivalentes = [...new Set(equivalentes)];

            // Evitar duplicações
            if (!disciplinas.find(d => d.id === id)) {
                let reqHoras = 0;
                if (nome.toLowerCase().includes('estágio')) reqHoras = 2500;
                if (nome.toLowerCase().includes('projeto final')) reqHoras = 2800;

                disciplinas.push({
                    id,
                    nome,
                    fase: currentFase,
                    cred: aulas, 
                    req: req,
                    reqHoras: reqHoras,
                    equivalentes: equivalentes,
                    tipo
                });
            }
        }
    }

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
    
    const c1 = parseTextToJSON('Mecânica novo_extraido.txt', 'mec_novo', 'Engenharia Mecânica (Novo)');
    if (c1) cursos.push(c1);
    
    const c2 = parseTextToJSON('Mecânica antigo_extraido.txt', 'mec_antigo', 'Engenharia Mecânica (Antigo)');
    if (c2) cursos.push(c2);
    
    const c3 = parseTextToJSON('CURRICULO_ENGENHARIA_DE_PRODUÇÃO_-_BACHARELADO_20231 (4)_extraido.txt', 'prod_plena', 'Engenharia de Produção Plena');
    if (c3) cursos.push(c3);

    const outputPath = path.join(__dirname, '..', 'src', 'db_extracao.json');
    fs.writeFileSync(outputPath, JSON.stringify(cursos, null, 2));
    console.log(`Extração concluída com sucesso! Salvo em ${outputPath}`);
}

processAll();
