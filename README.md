# 🎮 Pixel Arcade

A small browser-based game arcade built with plain HTML, CSS, and JavaScript — no build step, no dependencies.

## Games

| Game | Description | Controls |
|------|-------------|----------|
| 🐍 Snake | Eat food, grow, don't crash | Arrow keys / WASD / swipe, `P` to pause |
| ⭕ Tic-Tac-Toe | Classic 3-in-a-row vs. an unbeatable minimax CPU | Mouse / tap |
| 🧠 Memory Match | Pair all 8 emoji cards in the fewest moves | Mouse / tap |
| 🔢 2048 | Slide and merge tiles to reach 2048 | Arrow keys / WASD / swipe |

High scores for Snake and 2048 are saved locally in your browser.

## Run it

It's a static site — just open `index.html` in any browser. Or serve it locally:

```bash
# Python
python -m http.server 8000
# then visit http://localhost:8000
```

## Structure

```
index.html        # arcade home page (game cards)
css/style.css     # shared styles
js/games.js       # game catalog used to build the home page
js/home.js        # renders the cards
games/            # one self-contained HTML file per game
  snake.html
  tictactoe.html
  memory.html
  2048.html
```

Adding a new game: drop a new file in `games/` and add an entry to `js/games.js`.
