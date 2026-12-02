// Builds index.html from src/template.html by inlining src/parser.js and src/schemes.js.
// Output is a single self-contained file, so it can be hosted anywhere.
const fs = require('fs');
const path = require('path');
const read = f => fs.readFileSync(path.join(__dirname, f), 'utf8');
const parser = read('src/parser.js').replace("if (typeof module !== 'undefined') module.exports = BoloParser;", '');
const schemes = read('src/schemes.js').replace("if (typeof module !== 'undefined') module.exports = BoloSchemes;", '');
const i18n = read('src/i18n.js');
const tpl = read('src/template.html');
if (!tpl.includes('/*PARSER*/') || !tpl.includes('/*SCHEMES*/')) throw new Error('Placeholder missing in template');
fs.writeFileSync(path.join(__dirname, 'index.html'), tpl.replace('/*PARSER*/', () => parser).replace('/*SCHEMES*/', () => schemes).replace('/*I18N*/', () => i18n));
console.log('Built index.html');
