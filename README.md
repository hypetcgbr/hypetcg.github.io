# Hype TCG — Grupo no WhatsApp

Landing page da **Hype TCG** para o grupo oficial no WhatsApp. O site é HTML e CSS estáticos, sem etapa de build, e é publicado pelo GitHub Pages.

A homepage recria a página em [whatsapp-6hz.pages.dev](https://whatsapp-6hz.pages.dev/). As imagens ficam em `assets/images/` e os links de WhatsApp e Instagram apontam para os mesmos destinos da página original.

## Estrutura

```text
/
├── index.html
├── grupo-de-whatsapp/
│   └── index.html
├── produtos/
│   └── index.html
├── favicon.ico
├── CNAME
├── .nojekyll
├── assets/
│   ├── produtos-data.js
│   ├── produtos-catalog.js
│   └── images/
│       ├── logo.webp
│       ├── graded.webp
│       ├── pokemon.webp
│       ├── collection.webp
│       ├── cartas-graduadas.webp
│       ├── pokemon-30-anos.webp
│       ├── lorcana.webp
│       └── produtos/
└── legacy/
    ├── index.html
    ├── favicon.ico
    └── assets/
```

A mesma landing page também abre em `/grupo-de-whatsapp` e `/grupo-de-whatsapp/`. O HTML dessa pasta aponta para as imagens em `/assets/images/`, sem uma segunda cópia dos arquivos.

A homepage traz o catálogo completo na seção **Produtos**, ao lado do convite para o WhatsApp. A página `/grupo-de-whatsapp/` continua como landing do grupo e aponta para `/produtos/` em "Ver catálogo completo".

O catálogo — foto, nome e botão para verificar a disponibilidade — vem de `assets/produtos-data.js`, usado pela homepage e por `produtos/index.html`. As fotos ficam em `assets/images/produtos/`.

A homepage anterior (curadoria, galeria e comunidade) está preservada em `legacy/` e continua abrindo em `/legacy/`.

## Visualizar localmente

```bash
python -m http.server 8000
```

Depois, acesse `http://localhost:8000`. O mesmo conteúdo fica em `http://localhost:8000/grupo-de-whatsapp/`. A versão anterior fica em `http://localhost:8000/legacy/`.

## Publicar no GitHub Pages

1. Envie a branch `main` para o repositório `hypetcg.github.io`.
2. Em **Settings → Pages**, escolha **Deploy from a branch**.
3. Selecione a branch `main` e a pasta `/root`.

O domínio em `CNAME` é `hypetcg.com.br`. O arquivo `.nojekyll` faz o GitHub Pages servir os arquivos como site estático, sem Jekyll.
