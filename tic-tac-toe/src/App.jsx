import { useState } from "react";

function Square() {
  const [mark, setMark] = useState(null);

  return (
    <button className="square" onClick={() => setMark("X")}>
      {mark}
    </button>
  );
}

export default function Board() {
  return (
    <>
      {[0, 1, 2].map(row => (
        <div className="board-row" key={row}>
          {[0, 1, 2].map(col => <Square key={col} />)}
        </div>
      ))}
    </>
  );
}