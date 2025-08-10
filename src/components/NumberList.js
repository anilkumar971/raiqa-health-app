import React from "react";

function NumberList({ items }) {
  if (items.length === 0) {
    return <p>No numbers yet...</p>;
  }

 
  const highest = Math.max(...items);
  const lowest = Math.min(...items);

  return (
    <ul>
      {items.map((n, i) => (
        <li key={i} style={{
          color: n === highest ? "green" : n === lowest ? "red" : "black",
          fontWeight: (n === highest || n === lowest) ? "bold" : "normal"
        }}>
          {n}
        </li>
      ))}
    </ul>
  );
}

export default NumberList;

