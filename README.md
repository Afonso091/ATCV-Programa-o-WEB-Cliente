# ATCV - Taekwondo Costa Verde
 
## Grupo
- Afonso Costa (a22603734)
- Simão Gomes (a22510476)
 
## Tema
Site Web responsivo e acessível para a ATCV - Taekwondo Costa Verde, clube de taekwondo de Vila Nova de Gaia. O clube comunicava apenas por Facebook e Instagram e não tinha sítio próprio. O site centraliza serviços, horários, notícias e contactos.
 
## Público-alvo
Pessoas de todas as idades, de crianças a adultos mais velhos, desde iniciantes a praticantes experientes, e os encarregados de educação das crianças, em Vila Nova de Gaia e arredores.
 
## Unidade curricular
Programação Web - Cliente, ISLA Gaia. Docente: José Augusto de Araújo Monteiro.
 
## Sítio publicado
https://afonso091.github.io/ATCV-Programa-o-WEB-Cliente/
 
Publicado com GitHub Pages, a partir da branch `main`.
 
## Como correr o projeto
O sítio é estático, sem servidor, sem base de dados e sem passo de compilação.
 
1. Descarregar ou clonar o repositório: `git clone https://github.com/Afonso091/ATCV-Programa-o-WEB-Cliente.git`
2. Abrir `index.html` no browser, ou servir a pasta localmente, por exemplo com `python -m http.server` e abrir `http://localhost:8000`.
3. É preciso ligação à internet, porque o Bootstrap é carregado por CDN.
 
## Versões usadas
| Tecnologia | Versão | Onde é usada |
|---|---|---|
| Bootstrap (CSS e JS bundle) | 5.3.8 | Todo o sítio (framework escolhida) |
| Foundation | 6.9.0 | Só na demonstração de `comparacao.html` (`card-foundation.html`) |
| W3.CSS | 4 | Só na demonstração de `comparacao.html` (`card-w3css.html`) |
| HTML e CSS | HTML5 e CSS3 | Todo o sítio |
| JavaScript | ES6, sem bibliotecas | `js/main.js` |
 
A framework do sítio é uma só, o Bootstrap. O Foundation e o W3.CSS aparecem apenas nas páginas de demonstração da comparação, dentro de `iframe`. A justificação da escolha está em `docs/decisao-framework.md`.
 
## Framework CSS
- **Bootstrap 5.3.8** (CSS e JavaScript `bundle`), carregado por CDN (jsDelivr) com a versão fixada:
  - `https://cdn.jsdelivr.net/npm/bootstrap@5.3.8/dist/css/bootstrap.min.css`
  - `https://cdn.jsdelivr.net/npm/bootstrap@5.3.8/dist/js/bootstrap.bundle.min.js`
- O código da framework não foi alterado. Todas as personalizações estão em `css/style.css`, carregado depois do Bootstrap.
 
### Componentes Bootstrap integrados
1. **Navbar** com menu recolhível em ecrãs pequenos (todas as páginas)
2. **Card** (`servicos.html`, `noticias.html`)
3. **Accordion** nas perguntas frequentes (`servicos.html`)
4. **Table** com `table-striped` e `table-responsive` (`inscreve-te.html`, `comparacao.html`)
5. **Form controls** e **Buttons** (`contactos.html`, `inscreve-te.html`, botões em `index.html` e `noticias.html`)
6. **List group** (`index.html`) e **Ratio** para o mapa (`contactos.html`)
 
### Personalizações (`css/style.css`)
1. Paleta ATCV nas variáveis CSS do Bootstrap (cores, fonte, fundo)
2. Navbar com fundo escuro e separador verde/vermelho
3. Estilo do link ativo da navbar
4. Logótipo redondo com borda branca
5. Botão primário com as cores do clube
6. Cards com cantos arredondados e borda lilás
7. Cabeçalho da tabela personalizado
8. Títulos `h1`/`h2` com cor e barra lateral
9. Acordeão e campos de formulário com borda e foco nas cores do clube
10. Rodapé, foco visível e ligação "Saltar para o conteúdo"
11. Botões do filtro de notícias (`.btn-filtro`)
12. Estilos dos erros de validação e da mensagem de sucesso dos formulários
13. Tema de alto contraste (fundo preto, texto branco, destaques a amarelo), ativado por `data-contraste="alto"` no `<html>`
14. Moldura das demonstrações em `iframe` (`.iframe-comparacao`)
 
### Grelha Bootstrap (`container`, `row`, `col-*`)
- `index.html`: imagem e texto lado a lado (`col-lg-7/5`, `col-md-5/7`)
- `servicos.html`: `row row-cols-1 row-cols-md-2 row-cols-lg-3` com 3 cards
- `noticias.html`: `row row-cols-1 row-cols-md-2 row-cols-lg-3` com 3 notícias
- `contactos.html`: formulário e informações/mapa em `col-lg-6`
- `inscreve-te.html`: tabela e formulário em `col-lg-5` e `col-lg-7`
- `comparacao.html`: `row row-cols-1 row-cols-lg-3` com as três demonstrações
 
## JavaScript (`js/main.js`)
JavaScript próprio, sem bibliotecas, carregado com `defer` no fim de cada página, depois do Bootstrap. O Bootstrap trata apenas do menu recolhível e do acordeão.
 
1. **Alto contraste:** botão no menu de todas as páginas. Liga e desliga o tema de alto contraste, guarda a escolha em `localStorage` (por isso vale em todas as páginas) e respeita a preferência `prefers-contrast: more` do sistema.
2. **Filtro de notícias** (`noticias.html`): botões Todas, 2026 e 2025. O ano vem do atributo `datetime` de cada notícia. O estado dos botões usa `aria-pressed` e o número de notícias mostradas é anunciado numa região `role="status"`.
3. **Validação acessível dos formulários** (`contactos.html` e `inscreve-te.html`): as regras continuam no HTML (`required`, `type`, `pattern`, `minlength`) e o JavaScript mostra mensagens em português junto de cada campo, ligadas com `aria-describedby` e `aria-invalid`, e um resumo de erros no topo, com ligações para os campos, que recebe o foco ao submeter. Sem JavaScript, os formulários continuam a validar de forma nativa. Como não há servidor, a mensagem de sucesso indica que se trata de uma demonstração e que nada é enviado.
 
## Acessibilidade
- Estrutura semântica (`header`, `nav`, `main`, `footer`) e um único `h1` por página
- Ligação "Saltar para o conteúdo" no início de todas as páginas
- Texto alternativo nas imagens, etiquetas associadas a todos os campos dos formulários
- Foco visível e navegação por teclado
- Cores do guia de estilo com contraste de nível AA (ver `docs/guia de estilo/guia-estilo.md`)
- Referência: WCAG 2.2, nível AA
 
## Estrutura
```
index.html, servicos.html, noticias.html, contactos.html, inscreve-te.html
comparacao.html            comparação das três frameworks
card-bootstrap.html, card-foundation.html, card-w3css.html   demonstrações da comparação
css/style.css              folha de estilos externa (guia de estilo e personalizações)
js/main.js                 JavaScript próprio
assets/                    imagens (WebP)
docs/
  Auditoria - ACTV.pdf     auditoria com Lighthouse e axe DevTools
  decisao-framework.md     decisão fundamentada da framework
  guia de estilo/          guia de estilo (cores, tipografia, contrastes)
  validador/               capturas dos validadores HTML e CSS do W3C
README.md
```
 
## Validação e auditoria
- Validadores do W3C (HTML e CSS): capturas em `docs/validador`.
- Auditoria de `index.html`, `inscreve-te.html` e `contactos.html` com Lighthouse e axe DevTools, com lista de problemas e plano de correção: `docs/Auditoria - ACTV.pdf`.
 
## Entregas
Cada entrega (E1 a E8) corresponde a uma tag Git deste repositório. A entrega final é a tag `E8`.
 
## Contribuição individual
A preencher por cada elemento do grupo, com as tarefas que fez. O histórico de commits do repositório e os registos `docs/contribuicao-Ek.md` servem de comprovativo.
 
| Elemento | Tarefas realizadas |
|---|---|
| Afonso Costa (a22603734) | *(a preencher)* |
| Simão Gomes (a22510476) | *(a preencher)* |
 
