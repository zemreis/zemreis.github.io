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
- Email: `jmaalmeidadosreis@gmail.com`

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

---

## 4. Publicar no GitHub Pages

O objetivo é publicar em **https://zemreis.github.io/**. Para isso, o repositório
tem de se chamar **`zemreis.github.io`** (o nome de utilizador seguido de
`.github.io`).

### Passo 1 — Criar o repositório

1. Entra em https://github.com e inicia sessão com o utilizador **`zemreis`**.
2. Clica em **New repository**.
3. Em **Repository name**, escreve exatamente:

   ```text
   zemreis.github.io
   ```

4. Escolhe **Public**.
5. Não marques “Add a README file”, “Add .gitignore” nem “Choose a license”
   (o projeto já tem esses ficheiros localmente).
6. Clica em **Create repository**.

### Passo 2 — Enviar os ficheiros com Git

Abre o PowerShell na pasta do projeto:

```powershell
cd C:\Users\jmaal\OpenCode\portfolio
```

Se for a primeira vez que usas o Git neste computador, configura a identidade:

```powershell
git config --global user.name "José Miguel Reis"
git config --global user.email "jmaalmeidadosreis@gmail.com"
```

> Dica de privacidade: podes usar o email noreply do GitHub em vez do email
> pessoal. Exemplo: `zemreis@users.noreply.github.com`.

Depois inicializa o repositório e envia o primeiro commit:

```powershell
git init
git add .
git commit -m "Cria portfólio pessoal"
git branch -M main
git remote add origin https://github.com/zemreis/zemreis.github.io.git
git push -u origin main
```

Na primeira vez, o Git pode abrir uma janela do navegador para autenticares no
GitHub (Git Credential Manager). Aceita e autoriza.

Se pedir utilizador e password no terminal, usa o teu utilizador do GitHub e um
**Personal Access Token** como password (não a password da conta):

1. GitHub → **Settings** → **Developer settings** →
   **Personal access tokens** → **Tokens (classic)**.
2. **Generate new token (classic)**.
3. Dá um nome, escolhe uma validade e marca o scope **`repo`**.
4. Gera e copia o token.
5. Usa o token como password no `git push`.

### Passo 3 — Ativar o GitHub Pages

Para um repositório chamado `zemreis.github.io`, o GitHub Pages costuma ficar
ativo automaticamente. Se tal não acontecer:

1. No repositório, vai a **Settings** → **Pages**.
2. Em **Build and deployment** → **Source**, escolhe **Deploy from a branch**.
3. Em **Branch**, escolhe **`main`** e a pasta **`/ (root)`**.
4. Clica em **Save**.
5. Espera 1–3 minutos e abre:

   **https://zemreis.github.io/**

### Passo 4 — Confirmar

- O site deve abrir em `https://zemreis.github.io/`.
- Se aparecer 404, confirma:
  - o repositório chama-se exatamente `zemreis.github.io`;
  - o branch é `main`;
  - a pasta publicada é `/ (root)`;
  - o deploy em **Actions** ou **Pages** terminou sem erros.

---

## 5. Atualizar o site no futuro

Sempre que alterares algo:

```powershell
cd C:\Users\jmaal\OpenCode\portfolio
git add .
git commit -m "Atualiza portfólio"
git push
```

O GitHub Pages atualiza automaticamente após o push (pode demorar alguns
minutos). Se não vires as alterações, faz `Ctrl + F5` no navegador.

---

## 6. Notas

- O design foi inspirado no portfólio de Rafael Ribeiro:
  https://rafaelribeiro2003.github.io/rafael-ribeiro-portfolio/
- O conteúdo foi adaptado do perfil de LinkedIn de José Miguel Reis.
- O site não usa bibliotecas externas, pelo que funciona apenas com os
  ficheiros deste repositório.
