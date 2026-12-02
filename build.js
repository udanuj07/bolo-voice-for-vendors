// Builds index.html from src/template.html by inlining src/parser.js.
// Output is a single self-contained file, so it can be hosted anywhere.
const fs = require('fs');
const path = require('path');
const parser = fs.readFileSync(path.join(__dirname, 'src/parser.js'), 'utf8')
  .replace("if (typeof module !== 'undefined') module.exports = BoloParser;", '');
const tpl = fs.readFileSync(path.join(__dirname, 'src/template.html'), 'utf8');
if (!tpl.includes('/*PARSER*/')) throw new Error('Placeholder /*PARSER*/ missing in template');
fs.writeFileSync(path.join(__dirname, 'index.html'), tpl.replace('/*PARSER*/', parser));
console.log('Built index.html');
