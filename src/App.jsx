import "./App.css";
import Navigation from "./Navigation";

import { useState } from "react";

function App() {
  const [theme, setTheme] = useState("light");
  const changeTheme = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };
  return (
    <>
      <div className={`app ${theme}`}>
        <header className="header">
          <h2>App: Шпора</h2>
          <button className="header-button" onClick={changeTheme}>
            Сменить тему
          </button>
        </header>
        <div className="app-container">
          <Navigation />
        </div>
      </div>
    </>
  );
}

export default App;
