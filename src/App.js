import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { addURL, trackClick } from "./store";
import { nanoid } from "nanoid";

function App() {
  const [input, setInput] = useState("");
  const urls = useSelector((state) => state.urls.list);
  const analytics = useSelector((state) => state.urls.analytics);
  const dispatch = useDispatch();

  const handleShorten = () => {
    if (!input) return;
    const short = `short.ly/${nanoid(6)}`;
    dispatch(addURL({ original: input, short }));
    setInput("");
  };

  const handleClick = (short) => {
    dispatch(trackClick(short));
  };

  return (
    <div style={{ padding: "2rem" }}>
      <h2>🔗 React URL Shortener</h2>

      <input
        type="text"
        placeholder="Enter URL"
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />
      <button onClick={handleShorten}>Shorten</button>

      <h3>Shortened URLs</h3>
      <ul>
        {urls.map((u, i) => (
          <li key={i}>
            <a href={u.original} onClick={() => handleClick(u.short)}>
              {u.short}
            </a>{" "}
            → {u.original}
          </li>
        ))}
      </ul>

      <h3>📊 Analytics</h3>
      <ul>
        {Object.entries(analytics).map(([short, count], i) => (
          <li key={i}>
            {short} clicked {count} times
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
