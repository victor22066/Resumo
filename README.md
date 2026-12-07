# Dominó de Exploração

Protótipo de jogo de exploração para dois jogadores, feito em HTML, CSS e JavaScript puro.

## Jogar localmente
1. Baixe ou extraia os arquivos.
2. Abra `index.html` no navegador.
3. O mapa original está em `assets/mapa.png`.

## Publicar no GitHub Pages
1. Crie um repositório no GitHub.
2. Envie `index.html`, `style.css`, `game.js` e a pasta `assets`.
3. Abra **Settings → Pages**.
4. Em **Build and deployment**, selecione **Deploy from a branch**.
5. Escolha a branch `main` e a pasta `/ (root)`, depois salve.
6. Aguarde a publicação e abra o endereço indicado pelo GitHub Pages.

## Personalização do mapa
Os locais clicáveis estão no `index.html`, como botões com a classe `location`.
Altere `left` e `top` (em porcentagem) para reposicioná-los. O tipo de terreno é definido em `data-type`:
- `plain`: planície
- `mount`: montanha
- `river`: rio
- `coast`: costa

Este é um protótipo: as regras, posições e classificações de terreno podem ser ajustadas.
