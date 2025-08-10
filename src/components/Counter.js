import React, { useState } from "react";

function Counter({ onAdd }) {
  const [value, setValue] = useState(0);

  function inc() {
    setValue(value + 1);
  }

  function dec() {
    if (value > 0) {
      setValue(value - 1);
    }
  }

  function addToList() {
    if (value > 0) {
      onAdd(value);
      setValue(0); 
    }
  }

  return (
    <div>
      <h2>{value}</h2>
      <button onClick={inc}>+</button>
      <button onClick={dec}>-</button>
      <button onClick={addToList}>Add</button>
    </div>
  );
}

export default Counter;

