# PDF Toolkit

Ferramentas de PDF que rodam inteiramente no navegador. O arquivo nunca sai do seu computador.

- **Dividir páginas:** corte o PDF em partes clicando entre as miniaturas ou digitando intervalos (`1-3, 4-6, 7`).
- **Recortar página:** arraste um retângulo para recortar um pedaço de uma página, de todas ou de uma só.
- **PDF para EPUB:** texto ajustável (capítulos, parágrafos, imagens, títulos, negrito e itálico) ou layout fixo (cada página vira uma imagem).

## Como usar

Abra o `index.html` no navegador, direto do computador ou pelo GitHub Pages. Não precisa instalar nada e funciona sem internet.

## Privacidade e segurança

- Nenhum código do app envia dados. A página tem uma política de segurança (CSP) que faz o próprio navegador bloquear qualquer conexão para fora (`connect-src 'none'`).
- Bibliotecas e fontes ficam em `lib/`, sem CDN. As bibliotecas são idênticas às versões oficiais do npm: pdf-lib 1.17.1, pdf.js 3.11.174 e JSZip 3.10.1.
- O pdf.js abre os arquivos com `isEvalSupported: false`, a correção oficial da falha CVE-2024-4367.

## Arquivos

- `index.html`: o app inteiro.
- `lib/`: bibliotecas e fontes (Inter e Inter Tight, licença SIL Open Font License).
- `og-image.png`: imagem que aparece na prévia do link (WhatsApp, redes sociais).
- `tools/gerar-versao-web.js`: gera uma versão que carrega as bibliotecas de CDN, para hospedar onde a pasta `lib/` não existe.
