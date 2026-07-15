const fs = require('fs');
const path = require('path');
const https = require('https');
const axios = require('axios');
const cheerio = require('cheerio');

const cursosTrindade = [
    "Administração", "Agronomia", "Animação", "Antropologia", "Arquitetura e Urbanismo", 
    "Arquivologia", "Artes Cênicas", "Biblioteconomia", "Ciência da Informação", "Ciência de Dados", 
    "Ciência e Tecnologia de Alimentos", "Ciências Biológicas", "Ciências Contábeis", 
    "Ciências da Computação", "Ciências Econômicas", "Ciências Sociais", "Cinema", "Design", 
    "Direito", "Educação do Campo", "Educação Física", "Enfermagem", "Engenharia Civil", 
    "Engenharia de Alimentos", "Engenharia de Aquicultura", "Engenharia de Computação", 
    "Engenharia de Controle e Automação", "Engenharia de Materiais", "Engenharia de Produção Civil", 
    "Engenharia de Produção Elétrica", "Engenharia de Produção Mecânica", "Engenharia Elétrica", 
    "Engenharia Eletrônica", "Engenharia Mecânica", "Engenharia Química", "Engenharia Sanitária e Ambiental", 
    "Farmácia", "Filosofia", "Física", "Fonoaudiologia", "Geografia", "Geologia", "História", 
    "Jornalismo", "Letras Alemão", "Letras Espanhol", "Letras Francês", "Letras Inglês", 
    "Letras Italiano", "Letras Libras", "Letras Português", "Licenciatura Indígena", "Matemática", 
    "Medicina", "Meteorologia", "Museologia", "Nutrição", "Oceanografia", "Odontologia", 
    "Pedagogia", "Psicologia", "Química", "Relações Internacionais", "Secretariado Executivo", 
    "Serviço Social", "Sistemas de Informação", "Zootecnia"
];

const outputDir = path.join(__dirname, '..', 'public', 'curriculos');

if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
}

const sleep = ms => new Promise(r => setTimeout(r, ms));

async function searchDuckDuckGo(query) {
    try {
        const response = await axios.get('https://html.duckduckgo.com/html/', {
            params: { q: query },
            headers: {
                'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36',
                'Accept-Language': 'pt-BR,pt;q=0.9,en-US;q=0.8,en;q=0.7',
                'Referer': 'https://html.duckduckgo.com/'
            }
        });
        const $ = cheerio.load(response.data);
        const results = [];
        $('.result__url').each((i, el) => {
            let url = $(el).attr('href');
            if (url) {
                // Duckduckgo redirects links
                if (url.startsWith('//duckduckgo.com/l/?uddg=')) {
                    url = decodeURIComponent(url.split('uddg=')[1].split('&')[0]);
                }
                results.push(url);
            }
        });
        return results;
    } catch (e) {
        return [];
    }
}

async function downloadPDF(url, dest) {
    try {
        const response = await axios({
            url,
            method: 'GET',
            responseType: 'stream',
            headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)' }
        });
        
        return new Promise((resolve, reject) => {
            const file = fs.createWriteStream(dest);
            response.data.pipe(file);
            file.on('finish', () => { file.close(); resolve(true); });
            file.on('error', err => { fs.unlink(dest, () => {}); reject(err); });
        });
    } catch (e) {
        return false;
    }
}

async function start() {
    console.log('Iniciando script de coleta de currículos da UFSC (Trindade)...');
    let relatorio = '# Relatório de Currículos UFSC (Trindade)\n\n';
    
    let encontrados = 0;
    let falhos = 0;

    for (const curso of cursosTrindade) {
        console.log(`\n[BUSCA] Procurando currículo para: ${curso}...`);
        const query = `site:ufsc.br ("Projeto Pedagógico" OR "Currículo" OR "Grade") "${curso}" filetype:pdf`;
        const nomeBase = curso.replace(/ /g, '_').normalize('NFD').replace(/[\u0300-\u036f]/g, '');
        const nomeArquivo = nomeBase + '.pdf';
        const destPath = path.join(outputDir, nomeArquivo);

        // Se já baixou antes, ignora (bom caso pare e volte)
        if (fs.existsSync(destPath)) {
            console.log(`-> Já baixado anteriormente.`);
            relatorio += `- [x] **${curso}** (Arquivo: \`${nomeArquivo}\`)\n`;
            encontrados++;
            continue;
        }

        try {
            const results = await searchDuckDuckGo(query);
            if (results && results.length > 0) {
                const pdfUrl = results[0];
                console.log(`-> PDF Encontrado! Tentando baixar: ${pdfUrl}`);
                const sucesso = await downloadPDF(pdfUrl, destPath);
                
                if (sucesso) {
                    console.log(`-> Sucesso! Salvo como ${nomeArquivo}`);
                    relatorio += `- [x] **${curso}** (Arquivo: \`${nomeArquivo}\`)\n`;
                    encontrados++;
                } else {
                    console.log(`-> Falha ao baixar o arquivo.`);
                    relatorio += `- [ ] ${curso} - *Erro ao fazer download da URL encontrada*\n`;
                    falhos++;
                }
            } else {
                console.log(`-> Nenhum PDF encontrado.`);
                relatorio += `- [ ] ${curso} - *Não encontrado publicamente*\n`;
                falhos++;
            }
        } catch (e) {
            console.log(`-> Erro na busca (Possível bloqueio de robô). ${e.message}`);
            relatorio += `- [ ] ${curso} - *Erro na busca*\n`;
            falhos++;
        }

        // Aguarda 4 segundos entre as buscas para não ser bloqueado pelo Google
        await sleep(4000);
    }
    
    relatorio += `\n## Resumo\n- Encontrados e baixados: ${encontrados}\n- Não encontrados ou falhos: ${falhos}\n`;
    fs.writeFileSync(path.join(outputDir, 'relatorio_coleta.md'), relatorio);
    console.log(`\nFinalizado! Relatório salvo em public/curriculos/relatorio_coleta.md`);
}

start();
