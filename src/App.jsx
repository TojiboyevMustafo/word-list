import { useState } from "react";
import "./App.css";

function App() {
  const [text, setText] = useState("");
  const [words, setWords] = useState([]);

  const addWord = () => {
    if (text.trim() === "") return;
    setWords([...words, text]);
    setText("");
  };

  const deleteWord = (i) => {
    setWords(words.filter((_, index) => index !== i));
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      addWord();
    }
  };

  return (
    <div className="container">
      <h2 className="title">Word List</h2>

      <div className="input-box">
        <input
          className="input"
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={handleKeyPress}
          placeholder="Enter word..."
        />
        <button className="add-btn" onClick={addWord}>
          Add
        </button>
      </div>

      <div className="list">
        {words.map((word, i) => (
          <div className="item" key={i}>
            <span>{word}</span>
            <button
              className="delete-btn"
              onClick={() => deleteWord(i)}
            >
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;