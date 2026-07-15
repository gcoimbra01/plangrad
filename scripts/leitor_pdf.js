const fs = require('fs');
const path = require('path');
const PDFParser = require('pdf2json');

const curriculosDir = path.join(__dirname, '..', 'public', 'curriculos');

async function processPdf(file) {
    return new Promise((resolve, reject) => {
        const pdfParser = new PDFParser(this, 1);
        const pdfPath = path.join(curriculosDir, file);

        pdfParser.on('pdfParser_dataError', errData => reject(errData.parserError));
        pdfParser.on('pdfParser_dataReady', pdfData => {
            const textPath = path.join(curriculosDir, file.replace('.PDF', '').replace('.pdf', '') + '_extraido.txt');
            fs.writeFileSync(textPath, pdfParser.getRawTextContent());
            console.log(`-> Sucesso! Salvo em: ${path.basename(textPath)}`);
            resolve();
        });

        pdfParser.loadPDF(pdfPath);
    });
}

async function extrairTextos() {
    console.log('Iniciando extração de texto dos PDFs com pdf2json...');
    const files = fs.readdirSync(curriculosDir).filter(f => f.toLowerCase().endsWith('.pdf'));

    for (const file of files) {
        console.log(`\nProcessando: ${file}...`);
        try {
            await processPdf(file);
        } catch (e) {
            console.error(`-> Erro ao processar ${file}:`, e);
        }
    }
    console.log('\nFinalizado!');
}

extrairTextos();
