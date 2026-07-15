const PDFParser = require('pdf2json');
const path = require('path');

const pdfParser = new PDFParser();
pdfParser.on('pdfParser_dataError', errData => console.error(errData.parserError));
pdfParser.on('pdfParser_dataReady', pdfData => {
    const page = pdfData.Pages[0];
    const texts = page.Texts;
    let res = [];
    texts.forEach(t => {
        if (t.y > 10) {
            let textContent = decodeURIComponent(t.R[0].T);
            res.push(`Y=${t.y.toFixed(2)} X=${t.x.toFixed(2)}: ${textContent}`);
        }
    });
    console.log(res.slice(20, 50).join('\n'));
});

pdfParser.loadPDF(path.join(__dirname, '..', 'public', 'curriculos', 'Mecânica novo.PDF'));
