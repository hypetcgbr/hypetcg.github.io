# hypetcg — Site institucional

Site estático da **hypetcg**, loja brasileira especializada em Pokémon TCG, boxes lacradas nacionais e internacionais, cards graduados PSA 10 e acessórios para colecionadores.

O projeto apresenta a loja como uma marca já ativa, com foco em curadoria, comunidade e lifestyle.

## Estrutura

```text
/
├── index.html
├── favicon.ico
├── .nojekyll
├── README.md
└── assets/
    ├── css/
    │   └── style.css
    ├── js/
    │   └── main.js
    └── images/
        ├── logo-hypetcg.jpg
        ├── logo-hypetcg.webp
        ├── og-hypetcg.jpg
        ├── apple-touch-icon.png
        ├── icon-512.png
        └── gallery/
```

## Visualizar localmente

A página pode ser aberta diretamente pelo arquivo `index.html`.

Para testar em um servidor local:

```bash
python -m http.server 8000
```

Depois, acesse `http://localhost:8000`.

## Publicar no GitHub Pages

1. Envie todos os arquivos para a raiz do repositório `hypetcg.github.io`.
2. Abra **Settings → Pages** no GitHub.
3. Em **Build and deployment**, escolha **Deploy from a branch**.
4. Selecione a branch `main` e a pasta `/root`.
5. Salve e aguarde a publicação.

O arquivo `.nojekyll` informa ao GitHub Pages que esta versão é um site estático comum.

## Substituir os links

Abra `index.html` e procure por:

```html
href="#" data-placeholder-link="WhatsApp"
```

Troque `#` pelo link oficial da comunidade e remova o atributo `data-placeholder-link`.

Para o Instagram, procure por:

```html
href="#" data-placeholder-link="Instagram"
```

Troque pelo perfil oficial e remova o atributo `data-placeholder-link`.

## Trocar a logo

Substitua os arquivos:

- `assets/images/logo-hypetcg.jpg`
- `assets/images/logo-hypetcg.webp`

Mantenha os mesmos nomes para não precisar alterar o HTML.

## Adicionar fotos reais à galeria

As imagens temporárias estão em `assets/images/gallery/`.

Você pode substituir os SVGs mantendo os nomes atuais ou adicionar imagens JPG/WebP e alterar o atributo `src` na seção `#galeria` do `index.html`. Para melhor desempenho, use WebP com aproximadamente 1600 × 1200 px e menos de 400 KB.

## Migrar para Jekyll no futuro

1. Transforme o conteúdo de `index.html` em um layout dentro de `_layouts/default.html`.
2. Mova as seções compartilhadas para `_includes/`.
3. Crie `_config.yml` com título, descrição e URL.
4. Adicione a pasta `_posts/` para o blog.
5. Remova `.nojekyll` quando o Jekyll estiver configurado.

## Observações

- Não há framework ou etapa de build.
- O site usa HTML, CSS e JavaScript puro.
- Os placeholders da galeria são originais e não usam artes oficiais de Pokémon.
- O menu e as animações respeitam acessibilidade e redução de movimento.
