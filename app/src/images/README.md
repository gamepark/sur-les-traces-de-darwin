# Images

Source: the publisher's print files (`DARWIN PDF FILES`, English edition), outside the repo.

`fr/` holds the French edition of the pieces that print text (tiles and their back, Theories and their back, the
journey board, the notebooks), from the French print files (`boardgame_front_FR.pdf`, `playerboard_front_FR.pdf`,
`Punchboard_front_FR.pdf`, `Punchboard_back_FR.pdf`), cut with the same recipe at the same sizes. The descriptions draw
them when the game is played in French (`material/edition.ts`). The other pieces carry no text and are shared.

| Folder | Content | Source | Resolution |
|--------|---------|--------|------------|
| `boards/` | Journey board, the 5 notebooks (blue, green, yellow, red, purple) | `Boardgame_Front_EN.pdf`, `Playerboard_Front_EN.pdf` pages 1-5 | 50 px/cm, cropped on the trim frame |
| `tiles/animals/`, `tiles/characters/`, `tiles/tile-back.jpg` | 64 Animal tiles, 5 Character tiles, their common back | `Punchboard_front_EN.pdf` / `Punchboard_back_EN.pdf` | 100 px/cm, JPG |
| `theories/` | One image per chapter (the copies are identical), the back | Punchboard, the vertical ones turned to read | 100 px/cm |
| `app/public/options/<colour>.webp` | The 5 player identities of the game creation form (`images.json`): the gold animal on the cover of each notebook, 400 px square | `playerboard_back_EN.pdf` pages 1-5, clip 645-935 × 205-495 pt | 400 px |
| `tokens/` | Guides (10 portraits, JPG), Publications (16 drawings), Compass, Darwin token, Beagle | Punchboard, `token_boat_EN.pdf` | 100 px/cm |

## Recipe

**The rule.** A shape that CSS can draw (rectangle, rounded corners, oval) is a JPG cropped exactly on the piece, with
no margin, its rounding declared in the material description: the highlight of the framework then fits the piece. An
irregular shape is a transparent WebP with its shadow baked in.

- Punchboard pieces: rendered at 254 dpi and cut along the magenta cut paths of the PDF (the path filled as the alpha
  mask), the alpha eroded by 2 px to drop the magenta cut line, the semi-transparent edge pixels recoloured from their
  opaque neighbours (anti-aliasing kept), cropped on the piece. Every piece of a family has the same size.
- Irregular shapes (Theory banners, Publications, Compass, Darwin token): then
  `.claude/skills/game-park/scripts/shadow.py --kind cardboard`, 20 px of shadow on every side (included in the sizes
  of `material/`). The Theory banners keep their edges as printed: their right end fades, to slide under the red tabs
  of the boards.
- The Beagle: page `token_boat_EN.pdf` rendered with transparency, cropped on the figure, `shadow.py --kind wood`.
- Tiles (rounded squares): the cut piece cropped 2 px inside the cut line, the corners filled white, JPG quality 90,
  447 px; `borderRadius` in the material description.
- Guides (ovals): the cut piece on white, JPG quality 90; the ellipse is drawn by the CSS (`border-radius: 50%`).
- Boards: vector rendering of the page (the titles are vector text over the image), the two magenta fold lines
  interpolated from their neighbour columns, trim frame cut 0.4 mm inside.
- Write every image aside then swap it (`os.replace`): a running Vite crashes on a half-written file.

## Correspondances expansion

From `DARWIN EXTENSION` (publisher, 2025): `FR_PUNCH_DARWIN_EXT1_RECTO/VERSO.pdf`, `EN_PUNCH_DARWIN_EXT1_RECTO.pdf`,
`GAMEBOARD_FRONT.pdf`. Their images carry their own ICC profiles: they are rendered with the colour management of
PyMuPDF on (`TOOLS.set_icc(True)`), without it their CMYK turns to neon cyans and pinks. The base game files, plain
DeviceCMYK, render the same either way. The cut lines of these punchboards are one compound path per page: the pieces
are told apart by the connected components of its filled mask; the alpha keeps the anti-aliased grey of that fill.
Tiles, Classifications and the Envelope are cut 2 px inside their fully opaque part.

- 16 Animal and 5 Character tiles, in English (`tiles/`) and in French (`fr/tiles/`).
- `boards/england.jpg`: the England board, 170 × 240 mm, cut 0.4 mm inside its red frame. The red frame is the edge of
  the board: the dark blue one, with its corners cut at 45°, is the wrapping sheet folded under it, and the back
  (164 × 234 mm) is the liner, 3 mm smaller on each side. On the table, it is reduced to the height of the Journey board
  (`ENGLAND_SCALE`), as they are laid side by side.
- `tokens/classification-<id>.jpg` (17 faces, the value of the enum) and `classification-back.jpg` (2 VP): round,
  drawn by the CSS.
- `tokens/envelope.jpg`: printed upright, turned to read across like in the rulebook.
- `tokens/advanced-publication-<id>.webp`: open books like the Publications, turned to read across (value on the left
  page). Cut at 4 times the resolution (1016 dpi): the alpha is the anti-aliased fill of the vector cut path, eroded by
  half the width of its stroke (printed inside the piece), then reduced with the colour premultiplied by the alpha, so
  that the edge is exact and takes no magenta; cardboard shadow.
- `tokens/bag.webp`: the cloth bag, taken from the picture of the rules p. 4, its arrow and token removed.

## Icons

- `icons/vp-laurel-red.webp`: the laurel of the victory points of the rulebook (`RULES_EN.pdf` p. 11, image xref 766 and
  its soft mask 768), its paper edge removed (only the red leaves are kept, the pixels between faded by their redness),
  103 × 91 px. The score of the notebook bands.
