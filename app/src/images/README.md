# Images

Source: the publisher's print files (`DARWIN PDF FILES`, English edition), outside the repo.

| Folder | Content | Source | Resolution |
|--------|---------|--------|------------|
| `boards/` | Journey board, the 5 notebooks (blue, green, yellow, red, purple) | `Boardgame_Front_EN.pdf`, `Playerboard_Front_EN.pdf` pages 1-5 | 50 px/cm, cropped on the trim frame |
| `tiles/animals/`, `tiles/characters/`, `tiles/tile-back.webp` | 64 Animal tiles, 5 Character tiles, their common back | `Punchboard_front_EN.pdf` / `Punchboard_back_EN.pdf` | 100 px/cm |
| `theories/` | One image per chapter (the copies are identical), the back | Punchboard, the vertical ones turned to read | 100 px/cm |
| `tokens/` | Guides (10 portraits), Publications (16 drawings), Compass, Darwin token, Beagle | Punchboard, `token_boat_EN.pdf` | 100 px/cm |

## Recipe

- Punchboard pieces: rendered at 254 dpi and cut along the magenta cut paths of the PDF (the path filled as the alpha
  mask), then `.claude/skills/game-park/scripts/shadow.py --kind cardboard --defringe`: the canvas grows by 20 px on
  every side (sizes in `material/` include it).
- The Beagle: page rendered with transparency, cropped, `shadow.py --kind wood` (+24 px on every side).
- Boards: vector rendering of the page (the titles are vector text over the image), the two magenta fold lines
  interpolated from their neighbour columns, trim frame cut 0.4 mm inside.
- Everything is lossless WebP.
