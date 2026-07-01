import { useEffect, useRef, useState } from "react";

function SearchBox() {
  const [text, setText] = useState("");

  const inputRef = useRef(null);
  const renderCount = useRef(0);

  renderCount.current++;

  useEffect(() => {
    inputRef.current.focus();
  }, []);

  return (
    <div className="card">
      <h2>Search Box</h2>

      <input
        ref={inputRef}
        type="text"
        placeholder="Search here..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />

      <p>You typed: {text}</p>

      <p>Render Count: {renderCount.current}</p>
    </div>
  );
}

export default SearchBox;