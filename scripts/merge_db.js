const fs = require('fs');
const path = require('path');

const inputPath = path.join(__dirname, '..', 'src', 'db_extracao.json');
const outputPath = path.join(__dirname, '..', 'src', 'database.js');

const rawData = JSON.parse(fs.readFileSync(inputPath, 'utf8'));

const cursosObj = {};
for (const curso of rawData) {
    cursosObj[curso.id] = curso;
}

const centros = [...new Set(rawData.map((c) => c.centro))];

const fileContent = `// Arquivo gerado automaticamente via extração de PDFs (parser v3)

export const CENTROS = ${JSON.stringify(centros)};

export const CURSOS = ${JSON.stringify(cursosObj, null, 2)};
`;

fs.writeFileSync(outputPath, fileContent);
console.log('database.js gerado com sucesso!');
