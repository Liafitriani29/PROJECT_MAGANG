import React, { useState } from "react";
import "../styles/TambahHalamanBaru.css";

const SearchItem = () => {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);

  // Data contoh untuk pencarian
  const dummyData = ["Semen", "Pasir", "Batu", "Cat", "Paku"];

  const handleSearch = () => {
    const filtered = dummyData.filter((item) =>
      item.toLowerCase().includes(query.toLowerCase())
    );
    setResults(filtered);
  };

  return (
    <div className="search-container">
      <div className="search-bar">
        <input
          type="text"
          placeholder="Cari item..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <button onClick={handleSearch}>🔍</button>
      </div>

      {results.length > 0 && (
        <ul className="search-results">
          {results.map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default SearchItem;
