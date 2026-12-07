# Portfólio | Eber Cintra

Portfólio profissional de **Eber Cintra**, Desenvolvedor Full Stack, com foco em aplicações web, mobile e APIs REST.

Publicado em: [portifolio-eber.netlify.app](https://portifolio-eber.netlify.app/)

## Stack

- **HTML5** semântico
- **CSS3** com Design Tokens e suporte a tema claro/escuro
- **JavaScript (Vanilla)** modularizado por responsabilidades
- **EmailJS** para envio de mensagens do formulário de contato
- **Font Awesome** e **Google Fonts (Poppins)**

## Estrutura do projeto

```text
portifolio/
├── index.html
├── style.css
├── como-executar.html
├── aplicacao.html
├── robots.txt
├── sitemap.xml
├── assets/
└── js/
    ├── main.js
    ├── data/
    │   ├── projects.js
    │   └── skills.js
    └── modules/
        ├── utils.js
        ├── theme.js
        ├── navbar.js
        ├── modals.js
        ├── projects.js
        ├── skills.js
        └── contact.js
```

## Funcionalidades principais

- Navegação responsiva com destaque de seção ativa e respeito a `prefers-reduced-motion`
- Tema claro/escuro com preferência do sistema operacional e persistência em `localStorage`
- Seção de **Projetos** com destaque para o **ServiceGo**, filtros por categoria/status sem recarregamento, modal de detalhes e lightbox acessível
- Dados centralizados em `js/data/projects.js` e `js/data/skills.js`
- Seções dedicadas para **Habilidades Técnicas**, **Sobre mim**, **Formação** e **Contato**
- Formulário de contato com validação, campo Assunto opcional, proteção anti-spam e integração EmailJS

## Como configurar o ServiceGo após publicar

Em `js/data/projects.js`, localize o objeto `id: "servicego"` e preencha:
- `urlDemo`: URL pública da aplicação
- `urlRepositorio`: URL do repositório público no GitHub
- `imagem` e `imagens`: caminhos das capturas reais em `assets/`

Os botões de demonstração, código e galeria aparecerão automaticamente.

## Como executar localmente

1. Abra a pasta do projeto no terminal.
2. Inicie um servidor local estático:
   ```bash
   npx serve .
   ```
   ou
   ```bash
   python -m http.server 8000
   ```
3. Acesse no navegador o endereço exibido no terminal (ex.: `http://localhost:3000` ou `http://localhost:8000`).

## Publicação na Netlify

Como o projeto utiliza HTML, CSS e JavaScript estáticos sem etapa de build:
1. Conecte o repositório na Netlify (ou faça upload manual da pasta).
2. Deixe **Build command** vazio.
3. Defina **Publish directory** como `.` (raiz do repositório).

## Contato

- E-mail: **cintra.eber@gmail.com**
- WhatsApp: **(22) 98835-5740**
- GitHub: [github.com/cintra444](https://github.com/cintra444)
- LinkedIn: [linkedin.com/in/ebercintra](https://www.linkedin.com/in/ebercintra/)
