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

function Board({ squares, xIsNext, onPlay }) {
  const winner = calculateWinner(squares);
  const player = xIsNext ? "X" : "O";
  let status = "Next player: " + player;
  if (winner) status = "Winner: " + winner;
  else if (squares.every(Boolean)) status = "Draw";

  function play(index) {
    if (squares[index] || winner) return;
    const next = squares.slice();
    next[index] = player;
    onPlay(next);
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

export default function Game() {
  const [history, setHistory] = useState([Array(9).fill(null)]);
  const [currentMove, setCurrentMove] = useState(0);
  const xIsNext = currentMove % 2 === 0;

  function saveMove(next) {
    const turns = history.slice(0, currentMove + 1);
    setHistory([...turns, next]);
    setCurrentMove(currentMove + 1);
  }

  return (
    <div className="game">
      <div className="game-board">
        <Board
          squares={history[currentMove]}
          xIsNext={xIsNext}
          onPlay={saveMove}
        />
      </div>
      <div className="game-info">
        <ol>
          {history.map((board, turn) => (
            <li key={turn}>
              <button onClick={() => setCurrentMove(turn)}>
                {turn === 0 ? "Go to game start" : "Go to move #" + turn}
              </button>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}