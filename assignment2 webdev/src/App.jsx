import { useState } from "react";

function Square({ value, position, onSquareClick }) {
  return (
    <button
      className="square"
      aria-label={`Square ${position}: ${value ?? "empty"}`}
      onClick={onSquareClick}
    >
      {value}
    </button>
  );
}

function calculateWinner(squares) {
  const lines = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8],
    [0, 3, 6], [1, 4, 7], [2, 5, 8],
    [0, 4, 8], [2, 4, 6],
  ];

  for (const [a, b, c] of lines) {
    const mark = squares[a];
    if (mark && mark === squares[b] && mark === squares[c]) {
      return mark;
    }
  }
  return null;
}

function Board({ squares, xIsNext, onPlay }) {
  const winner = calculateWinner(squares);
  const player = xIsNext ? "X" : "O";
  let status = "Next player: " + player;
  if (winner) {
    status = "Winner: " + winner;
  } else if (squares.every(Boolean)) {
    status = "Draw";
  }

  function handleClick(index) {
    if (winner || squares[index]) return;
    const nextSquares = squares.slice();
    nextSquares[index] = player;
    onPlay(nextSquares);
  }

  return (
    <>
      <div className="status" role="status">{status}</div>
      {[0, 3, 6].map(start => (
        <div className="board-row" key={start}>
          {[start, start + 1, start + 2].map(index => (
            <Square
              key={index}
              value={squares[index]}
              position={index + 1}
              onSquareClick={() => handleClick(index)}
            />
          ))}
        </div>
      ))}
    </>
  );
}

export default function Game() {
  const [history, setHistory] = useState([Array(9).fill(null)]);
  const [currentMove, setCurrentMove] = useState(0);
  const xIsNext = currentMove % 2 === 0;

  function handlePlay(nextSquares) {
    const previousMoves = history.slice(0, currentMove + 1);
    setHistory([...previousMoves, nextSquares]);
    setCurrentMove(previousMoves.length);
  }

  return (
    <div className="game">
      <div className="game-board">
        <Board squares={history[currentMove]} xIsNext={xIsNext} onPlay={handlePlay} />
      </div>
      <div className="game-info">
        <ol>
          {history.map((_, move) => (
            <li key={move}>
              <button onClick={() => setCurrentMove(move)}>
                {move === 0 ? "Go to game start" : "Go to move #" + move}
              </button>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
