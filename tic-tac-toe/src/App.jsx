import { useState } from "react";

function Square({ mark, onPlay }) {
  return <button className="square" onClick={onPlay}>{mark}</button>;
}

function calculateWinner(squares) {
  const triples = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8],
    [0, 3, 6], [1, 4, 7], [2, 5, 8],
    [0, 4, 8], [2, 4, 6]
  ];

  for (const [a, b, c] of triples) {
    if (squares[a] && squares[a] === squares[b] && squares[b] === squares[c]) {
      return squares[a];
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
  if (winner) status = "Winner: " + winner;
  else if (squares.every(Boolean)) status = "Draw";

  function play(index) {
    if (squares[index] || winner) return;
    const next = squares.slice();
    next[index] = player;
    setSquares(next);
    setXIsNext(!xIsNext);
  }

  function cell(index) {
    return (
      <Square
        key={index}
        mark={squares[index]}
        onPlay={() => play(index)}
      />
    );
  }

  return (
    <>
      <div className="status">{status}</div>
      {[0, 3, 6].map(start => (
        <div className="board-row" key={start}>
          {cell(start)}
          {cell(start + 1)}
          {cell(start + 2)}
        </div>
      ))}
    </>
  );
}