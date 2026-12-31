// Gera a versão para o claude.ai a partir do index.html local.
// Uso: node tools/gerar-versao-web.js <arquivo-de-saida.html>
//
// A versão local carrega tudo da pasta lib/ e tem uma política de segurança (CSP) que só
// aceita arquivos do próprio app. No claude.ai essas pastas não existem e a própria plataforma já
// bloqueia conexões externas, então a versão web troca lib/ pelas mesmas versões no cdnjs,
// as fontes locais pelo Google Fonts, e tira a CSP local (que barraria o CDN).
const fs = require('fs'), path = require('path');
const out = process.argv[2];
if (!out) { console.error('Uso: node tools/gerar-versao-web.js <saida.html>'); process.exit(1); }
let html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');

const swaps = [
  ['src="lib/pdf-lib.min.js"', 'src="https://cdnjs.cloudflare.com/ajax/libs/pdf-lib/1.17.1/pdf-lib.min.js"'],
  ['src="lib/pdf.min.js"', 'src="https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js"'],
  ['src="lib/pdf.worker.min.js"', 'src="https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js"'],
  ['src="lib/jszip.min.js"', 'src="https://cdnjs.cloudflare.com/ajax/libs/jszip/3.10.1/jszip.min.js"'],
  ['<link href="lib/fonts/fonts.css" rel="stylesheet">', '<link href="https://fonts.googleapis.com/css2?family=Inter+Tight:wght@300;500&family=Inter:wght@400;500;600&display=swap" rel="stylesheet">'],
];
for (const [a, b] of swaps) {
  if (!html.includes(a)) { console.error('Não encontrei: ' + a); process.exit(1); }
  html = html.replace(a, b);
}
const csp = /<!-- Segurança:[\s\S]*?-->\s*<meta http-equiv="Content-Security-Policy"[^>]*>\s*/;
if (!csp.test(html)) { console.error('Não encontrei a CSP local'); process.exit(1); }
html = html.replace(csp, '');
// Descrição usada pela busca do claude.ai. Fica só nesta versão: no site público, apps como
// o WhatsApp mostrariam essa etiqueta na prévia do link.
const search = '<meta name="claude:search" content="Caixa de ferramentas de PDF que roda no navegador, sem enviar o arquivo a nenhum servidor. Divide o documento em partes clicando entre as miniaturas ou digitando intervalos, recorta uma área de uma página arrastando um retângulo e converte PDF para EPUB, com texto ajustável ou layout fixo. Página escura com miniaturas, prévia do livro e botões para baixar. Parecido com um divisor de PDF, cortador de PDF ou conversor PDF para EPUB.">';
html = html.replace('</title>', '</title>\n' + search);
fs.writeFileSync(out, html);
console.log('Versão web gravada em ' + out);
