import { useState } from "react";

function Square() {
  const [value, setValue] = useState(null);
  return <button className="square" onClick={() => setValue("X")}>{value}</button>;
}

export default function Board() {
  return (
    <div>
      {[0, 1, 2].map(row => (
        <div className="board-row" key={row}>
          <Square />
          <Square />
          <Square />
        </div>
      ))}
    </div>
  );
}
