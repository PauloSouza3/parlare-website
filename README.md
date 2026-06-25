# Parlare Pizza em Cone — Website Institucional

Website institucional responsivo da **Parlare Pizza em Cone**, desenvolvido com Vite + React + TypeScript + Tailwind CSS.

## Stack

- **Vite 5** — build tool
- **React 18** — UI
- **TypeScript** — tipagem
- **Tailwind CSS 3** — estilização

---

## Pré-requisitos

- [Node.js](https://nodejs.org/) v18 ou superior
- npm (incluído com o Node.js)

---

## Instalação e execução

```bash
# 1. Acesse a pasta do projeto
cd parlare-website

# 2. Instale as dependências
npm install

# 3. Inicie o servidor de desenvolvimento
npm run dev
```

O site ficará disponível em `http://localhost:5173`.

---

## Build (gerar versão para publicação)

```bash
npm run build
```

Os arquivos prontos ficam na pasta `dist/`. Basta enviar essa pasta para qualquer hospedagem estática.

---

## Publicação — opções gratuitas

### Netlify (arrasta e solta)
1. Faça `npm run build`
2. Acesse [netlify.com](https://netlify.com)
3. Arraste a pasta `dist/` para o painel do Netlify

### Vercel (CLI)
```bash
npm install -g vercel
vercel
```

### GitHub Pages
```bash
npm install -g gh-pages
npm run build
gh-pages -d dist
```

---

## Estrutura do projeto

```
parlare-website/
├── public/
│   └── images/          ← Fotos do site (troque aqui)
│       ├── img1.jpg     ← Fachada neon
│       ├── img2.jpg     ← Logo balão de fala
│       ├── img3.jpg     ← Vitrine externa
│       ├── img4.jpg     ← Balcão interno
│       ├── img5.jpg     ← Embalagem
│       ├── img6.jpg     ← Cardápio físico
│       └── img7.jpg     ← Fachada externa
├── src/
│   ├── config/
│   │   └── site.ts      ← ARQUIVO PRINCIPAL DE CONFIGURAÇÃO
│   ├── components/
│   │   ├── Header.tsx
│   │   ├── Hero.tsx
│   │   ├── About.tsx
│   │   ├── Menu.tsx
│   │   ├── Experience.tsx
│   │   ├── HowToOrder.tsx
│   │   ├── Location.tsx
│   │   ├── Contact.tsx
│   │   └── Footer.tsx
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
├── index.html
├── package.json
├── tailwind.config.js
├── vite.config.ts
└── manual-operacao.md   ← Tutorial para o cliente
```

---

## Onde inserir novas fotos

1. Coloque a nova imagem em `public/images/` (ex: `foto-cone.jpg`)
2. Abra o componente onde deseja usá-la (ex: `src/components/Menu.tsx`)
3. Altere o `src` da imagem para `./images/foto-cone.jpg`

---

## Onde alterar links, endereço e horários

Tudo está centralizado em **`src/config/site.ts`**. Edite esse arquivo para mudar qualquer dado da Parlare sem tocar no restante do código.

---

Veja o arquivo `manual-operacao.md` para instruções detalhadas destinadas ao cliente.
