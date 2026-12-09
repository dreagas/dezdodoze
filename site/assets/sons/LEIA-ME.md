# Pasta de Sons Personalizados (`site/assets/sons/`)

Coloque aqui seus arquivos de áudio (`.mp3`, `.wav`, `.ogg` ou `.m4a`) e aponte os caminhos no bloco `sons` do arquivo `site/data.js`.

## Slots disponíveis em `site/data.js`

- `presenteRasgar`: som ao clicar na caixa de presente (ex: `'assets/sons/rasgar-papel.mp3'`)
- `presenteAbrir`: som comemorativo ao abrir o presente no 5º clique
- `cliqueBotao`: clique retrô de botões/janelas
- `virarPolaroid`: som ao virar uma Polaroid
- `raspar`: som ao raspar o bilhete na Raspadinha
- `premioMaior`: fanfarra quando sai o Prêmio Maior
- `carimbo`: som ao carimbar figurinha no Ato 6
- `musicaFundo`: música de fundo opcional em loop (começa após a primeira interação)

> **Dica:** enquanto algum campo estiver vazio (`''`), o site usa automaticamente os efeitos sonoros retrô integrados via Web Audio API — sem nenhum erro!
