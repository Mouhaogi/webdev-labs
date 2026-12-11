# Tic-Tac-Toe

Two players share one board. X starts. The first player to put three marks in a row wins. A full board with no winner is a draw.

## Run locally

Use Node.js 22.12 or 24 LTS. Open a terminal in this folder and run the following commands.

```bash
npm install
npm run dev
```

Open the local address that Vite prints. Click a move in the list to see that board again. If you play from an earlier move, the new move replaces the rest of the old game.

## A win for X

![X wins across the top row after five moves](won-game.png)

## React concepts

Each square receives its value and click handler from the board. The game stores a new board for each move and uses the move number to find the next player.

The exercise and the stylesheet in `src/index.css` come from the [official React tutorial](https://react.dev/learn/tutorial-tic-tac-toe).
