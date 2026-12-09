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

export default function Board() {
  const [squares, setSquares] = useState(Array(9).fill(null));
  const [xIsNext, setXIsNext] = useState(true);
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
    setSquares(nextSquares);
    setXIsNext(!xIsNext);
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
