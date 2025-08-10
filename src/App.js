import React, { useState } from "react";
import Counter from "./components/Counter";
import NumberList from "./components/NumberList";
import SortButton from "./components/SortButton";
import "./App.css";

function App() {
 
  const [numbers, setNumbers] = useState([]);
  const [sortType, setSortType] = useState("asc");


  function handleAddNumber(num) {
    if (num > 0 && !numbers.includes(num)) {
      setNumbers([...numbers, num]); 
    }
  }

  
  function changeSortOrder() {
    setSortType(sortType === "asc" ? "desc" : "asc");
  }

  const sortedNumbers = [...numbers].sort((a, b) => {
    if (sortType === "asc") return a - b;
    else return b - a;
  });

 
  function resetAll() {
    setNumbers([]);
  }

  return (
    <div className="app-container">
      <h1>RAIQA Health App</h1>

      
      <Counter onAdd={handleAddNumber} />

      
      <SortButton sortType={sortType} onToggle={changeSortOrder} />

      
      <NumberList items={sortedNumbers} />

      <button onClick={resetAll} style={{ marginTop: "10px", background: "#f44", color: "#fff", padding: "5px 12px" }}>
        Clear List
      </button>
    </div>
  );
}

export default App;

