# Portfólio — José Miguel Reis

Portfólio pessoal criado a partir das informações do perfil de LinkedIn
(`linkedin.com/in/zemreiss`), com um layout inspirado no portfólio de
Rafael Ribeiro.

- **Site:** https://zemreis.github.io/
- **Repositório:** https://github.com/zemreis/zemreis.github.io
- **Tecnologias:** HTML5, CSS3 e JavaScript (sem dependências externas)
- **Extras:** tema claro/escuro, versão em português e inglês, layout responsivo

---

## 1. Ver o site localmente

Basta abrir o ficheiro `index.html` no navegador.

Se preferires um servidor local (recomendado para testar tudo):

```powershell
cd C:\Users\jmaal\OpenCode\portfolio
python -m http.server 8000
```

Depois abre `http://localhost:8000` no navegador.

> Também podes usar a extensão **Live Server** do VS Code.

---

## 2. Estrutura do projeto

```text
portfólio/
├── index.html                     # Conteúdo e estrutura da página
├── style.css                      # Design, temas e responsividade
├── script.js                      # Tema, idioma e interações
├── favicon.svg                    # Ícone do site
├── robots.txt                     # Indexação (SEO)
├── sitemap.xml                    # Sitemap (SEO)
├── images/
│   └── jose-miguel-reis.jpg       # Foto de perfil
├── README.md
└── .gitignore
```

---

## 3. Personalizar

### Foto

Substitui `images/jose-miguel-reis.jpg` por outra fotografia com o mesmo nome.
Recomenda-se uma imagem quadrada, com pelo menos 800 × 800 px.

### Cores

As cores estão no início de `style.css`, nas variáveis `:root` e
`[data-theme="dark"]`:

```css
--accent: #4f46e5;       /* cor principal */
--accent-strong: #4338ca;
--accent-soft: #eef2ff;
```

Altera `--accent` (e os restantes tons) para mudar a identidade visual.

### Textos

- O conteúdo em português está diretamente no `index.html`.
- As traduções para inglês estão no objeto `translations.en` em `script.js`.
- Se alterares um texto no HTML que tenha `data-translate`, atualiza também a
  chave correspondente em `script.js` (nos dois idiomas).

### Links

No `index.html`, confirma estes links:

- LinkedIn: `https://www.linkedin.com/in/zemreiss/`
- GitHub: `https://github.com/zemreis`
- Site do portfólio: `https://zemreis.github.io/`
- Projeto ALVA Saúde e Terapias: `https://zemreis.github.io/avaclinica/`
- Repositório: `https://github.com/zemreis/zemreis.github.io`

O email fica visível publicamente na secção de contacto. Se preferires não o
expor, remove o bloco do email em `index.html` ou substitui por outro endereço.

### Metadados / partilha

No `<head>` do `index.html`, atualiza se necessário:

- `meta name="description"`
- `link rel="canonical"`
- `meta property="og:title"`
- `meta property="og:description"`
- `meta property="og:url"`
- `meta property="og:image"` (deve ser um URL absoluto)
- `robots.txt` e `sitemap.xml` (URL do site)



