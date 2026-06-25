# Manual de Operação — Parlare Website

Este manual foi criado para que a equipe da Parlare consiga manter e atualizar o site de forma simples, sem precisar de um desenvolvedor para alterações básicas.

---

## 1. Como alterar textos

Todos os textos principais do site estão dentro dos arquivos de componente na pasta `src/components/`. Cada seção corresponde a um arquivo:

| Seção          | Arquivo                              |
|----------------|--------------------------------------|
| Header/Menu    | `src/components/Header.tsx`          |
| Hero (topo)    | `src/components/Hero.tsx`            |
| Sobre          | `src/components/About.tsx`           |
| Cardápio       | `src/config/site.ts` (dados)         |
| Experiência    | `src/components/Experience.tsx`      |
| Como pedir     | `src/components/HowToOrder.tsx`      |
| Localização    | `src/config/site.ts` (dados)         |
| Contato        | `src/components/Contact.tsx`         |
| Rodapé         | `src/components/Footer.tsx`          |

**Exemplo:** Para alterar o slogan do topo, abra `src/components/Hero.tsx` e procure o texto dentro das tags `<h1>`.

---

## 2. Como trocar fotos

As fotos ficam na pasta `public/images/`. Os arquivos atuais são:

| Arquivo   | O que mostra               |
|-----------|----------------------------|
| img1.jpg  | Fachada com neon            |
| img2.jpg  | Logo em balão de fala       |
| img3.jpg  | Vitrine com slogan externo  |
| img4.jpg  | Balcão interno              |
| img5.jpg  | Embalagem                   |
| img6.jpg  | Cardápio físico             |
| img7.jpg  | Fachada externa             |

**Para trocar uma foto:**
1. Renomeie sua nova foto com o mesmo nome do arquivo original (ex: `img1.jpg`)
2. Copie e cole na pasta `public/images/`, substituindo o arquivo existente
3. Reconstrua o site com `npm run build`

**Para adicionar uma nova foto:**
1. Coloque-a em `public/images/` com um nome diferente (ex: `cone-calabresa.jpg`)
2. No componente desejado, adicione: `<img src="./images/cone-calabresa.jpg" alt="..." />`

---

## 3. Como alterar o link da loja Beefood

Abra o arquivo `src/config/site.ts` e altere a linha:

```ts
beefooodUrl: 'https://menu.beefood.com.br/parlarepizzaemcone/',
```

Substitua pela URL correta caso o link mude no futuro.

---

## 4. Como atualizar endereço e redes sociais

Tudo está no arquivo `src/config/site.ts`. Localize e edite:

```ts
instagram: '@parlare.br',
instagramUrl: 'https://www.instagram.com/parlare.br/',
whatsapp: '',       // Ex: 'https://wa.me/5581999999999'
address: 'Rua do Futuro, 504',
neighborhood: 'Graças',
city: 'Recife/PE',
phone: '',          // Ex: '(81) 99999-9999'
email: '',          // Ex: 'contato@parlare.com.br'
```

### Para adicionar WhatsApp:
```ts
whatsapp: 'https://wa.me/5581999999999',
phone: '(81) 99999-9999',
```

### Para alterar horários:
```ts
hours: [
  { days: 'Segunda a Quinta', time: '11h às 22h' },
  { days: 'Sexta e Sábado',   time: '11h às 23h' },
  { days: 'Domingo',          time: '12h às 21h' },
],
```

---

## 5. Como atualizar o cardápio (categorias)

As categorias do cardápio também estão em `src/config/site.ts`, no array `menuCategories`. Cada item tem:

```ts
{
  id: 'tradicionale',
  name: 'Tradicionale',
  emoji: '🍕',
  description: 'Descrição curta...',
  price: 'A partir de R$ 15,90',
  highlight: false,   // true = borda laranja de destaque
}
```

**Para alterar preço:** edite o campo `price`.
**Para destacar uma categoria:** coloque `highlight: true`.

---

## 6. Como buildar (gerar versão para publicação)

No terminal, dentro da pasta `parlare-website`:

```bash
npm run build
```

Isso gera a pasta `dist/` com o site pronto. Basta enviar essa pasta ao servidor ou hospedagem.

---

## 7. Como publicar no Netlify (grátis, sem servidor)

1. Execute `npm run build`
2. Acesse [netlify.com](https://netlify.com) e faça login
3. Na área principal, arraste a pasta `dist/` para o espaço indicado
4. O site sobe em segundos com uma URL automática
5. Você pode vincular um domínio próprio nas configurações

---

## 8. Boas práticas de atualização

- **Sempre faça `npm run build` após alterações** antes de publicar
- **Mantenha backup das fotos originais** antes de substituir
- **Teste no celular** — acesse o link publicado pelo smartphone para garantir que está responsivo
- **Não altere os arquivos da pasta `dist/` diretamente** — eles são gerados automaticamente e serão sobrescritos
- **Para dúvidas técnicas**, consulte o desenvolvedor que entregou o projeto

---

## 9. Checklist antes de publicar

- [ ] Testei os botões "Pedir agora" e confirmei que vão para a Beefood
- [ ] Conferi endereço, horários e telefone
- [ ] Testei no celular e no computador
- [ ] O link do Instagram está correto
- [ ] Executei `npm run build` com sucesso

---

Dúvidas? Entre em contato com o desenvolvedor responsável pelo projeto.
