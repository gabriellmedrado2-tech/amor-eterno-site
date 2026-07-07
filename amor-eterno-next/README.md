# Amor Eterno Floricultura — Site profissional

Projeto em Next.js pronto para publicar na Vercel.

## Como enviar para o GitHub

1. Extraia este ZIP.
2. Abra a pasta `amor-eterno-next`.
3. Envie TODOS os arquivos para o repositório `amor-eterno-site`.
4. Na Vercel, importe o repositório novamente.
5. A Vercel deve reconhecer como `Next.js`.
6. Clique em `Implantar`.

## Como rodar no computador

Instale o Node.js. Depois, dentro da pasta do projeto:

```bash
npm install
npm run dev
```

Abra no navegador:

```text
http://localhost:3000
```

## Painel administrativo

Clique no ícone de usuário no topo do site.

Senha inicial:

```text
1234
```

O painel cadastra produtos usando o armazenamento local do navegador. Para painel com login real, banco de dados e pedidos salvos em nuvem, conecte Supabase/Firebase.

## Onde editar

- Logo: `public/logo-amor-eterno.png`
- Número do WhatsApp: `app/page.tsx`, constante `whatsapp`
- Produtos iniciais: `app/page.tsx`, lista `baseProducts`
- Cores e visual: `app/globals.css`

## Observação

Este projeto já tem estrutura profissional para a Vercel. O painel é funcional no navegador, mas ainda não usa banco de dados em nuvem.
