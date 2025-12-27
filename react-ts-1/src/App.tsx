import { useState } from "react";
import "./index.css";

function App() {
  const [count, setCount] = useState<number>(0);
  const [isDark, setIsDark] = useState<boolean>(true);

  return (
    <div className={`app ${isDark ? "dark" : "light"}`}>
      <h1>⚛️ React + TypeScript</h1>
      <p>Ты нажал {count} раз</p>

      <button onClick={() => setCount(count + 1)}>Нажми меня 🚀</button>

      <button className="theme-btn" onClick={() => setIsDark(!isDark)}>
        Сменить тему 🌗
      </button>
    </div>
  );
}

export default App;
