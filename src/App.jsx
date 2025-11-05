import { useState } from "react";
import { songs } from "./songs";

function App() {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredSongs = songs.filter((song) =>
    song.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div style={{ maxWidth: "400px", margin: "50px auto", fontFamily: "sans-serif" }}>
      <h2> Music List</h2>
      <input
        type="text"
        placeholder="Search songs..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        style={{
          width: "100%",
          padding: "8px",
          marginBottom: "15px",
          border: "1px solid #ccc",
          borderRadius: "5px",
        }}
      />
      <ul style={{ listStyle: "none", padding: 0 }}>
        {filteredSongs.map((song) => (
          <li
            key={song.id}
            style={{
              background: "#f2f2f2",
              padding: "10px",
              marginBottom: "8px",
              borderRadius: "5px",
            }}
          >
            <strong>{song.title}</strong> <br />
            <small>{song.artist}</small>
          </li>
        ))}
      </ul>
      {filteredSongs.length === 0 && <p>No songs found </p>}
    </div>
  );
}

export default App;