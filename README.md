# Menu interattivo (esempio)

Due versioni d'esempio dello stesso menù QR, pubblicate su GitHub Pages.

| Versione | Dove si trova | Indirizzo |
|---|---|---|
| Trattoria Aurora | `site/index.html` (file unico) | https://magmadvlab.github.io/menu-interattivo-esempio/ |
| Trattoria da Zì Nicola (Sud, rustico) | `site/sud/` | https://magmadvlab.github.io/menu-interattivo-esempio/sud/ |

## Versione "Sud" (`site/sud/`)

- `config.js`: è l'unico file da modificare per nome, piatti, colori, testi e foto.
- `index.html`: la pagina. `assets/`: le foto. `vendor/`: GSAP 3.12.5 (file identici al pacchetto ufficiale su npm).
- Per cambiare un piatto: sostituisci la foto in `assets/` (WebP o PNG con sfondo trasparente, quadrata, circa 900x900) e aggiorna `config.js`.
- Copertina: sui telefoni si vede la foto del tavolo (`copertina.webp`), sui schermi orizzontali la sala (`sala.webp`).

## Aggiornare il sito

1. Sostituisci i file dentro `site/`.
2. Carica la modifica su GitHub: la pagina si aggiorna da sola in un paio di minuti.

## Note

- Le pagine dicono ai motori di ricerca di non indicizzarle (`noindex`), perché contengono piatti e prezzi di esempio. Togliere la riga `<meta name="robots" content="noindex">` quando il menù diventa quello di un locale vero.
- L'ordine resta salvato solo sul telefono del cliente: non arriva in cucina.
- Il nome "Trattoria da Zì Nicola" è inventato: prima di usarlo per un locale vero, controllare che non esista già.

## Foto della versione "Sud"

Le foto vengono da Pexels e sono usate secondo la licenza Pexels (uso gratuito, modificabile, attribuzione non richiesta): https://www.pexels.com/license/

Le foto dei piatti sono state ritagliate dallo sfondo e ridimensionate; orecchiette e linguine sono anche inclinate. Dalla copertina è stato tolto il lato sinistro della foto.

| File | Foto su Pexels | Autore / autrice |
|---|---|---|
| `copertina.webp` | https://www.pexels.com/photo/29186453/ | Anh Nguyen |
| `sala.webp`, `sala-piccola.webp` | https://www.pexels.com/photo/19965093/ | Small Steps |
| `1-burrata.webp` | https://www.pexels.com/photo/20184722/ | |
| `2-orecchiette.webp` | https://www.pexels.com/photo/36853437/ | Paolo Galuppo |
| `3-linguine-vongole.webp` | https://www.pexels.com/photo/12015215/ | |
| `4-parmigiana.webp` | https://www.pexels.com/photo/34875011/ | |
| `5-polpette.webp` | https://www.pexels.com/photo/36958915/ | Cookie Marenco |
| `6-margherita.webp` | https://www.pexels.com/photo/19260786/ | |
| `7-cannoli.webp` | https://www.pexels.com/photo/7474117/ | |
