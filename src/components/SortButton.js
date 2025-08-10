import React from "react";

function SortButton({ sortType, onToggle }) {
  return (
    <button onClick={onToggle}>
      Sort: {sortType === "asc" ? "Ascending" : "Descending"}
    </button>
  );
}

export default SortButton;


