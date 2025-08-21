import { useContext } from "react";
import "./App.css";
import { ThemeContext } from "./context/ThemeProvider";

function App() {
  const { dark, setDark } = useContext(ThemeContext);
  return (
    <>
      <div
        className={`h-screen w-full flex justify-center items-center ${
          dark ? "bg-black" : "bg-white"
        }`}
      >
        <button className="btn btn-primary" onClick={() => setDark(!dark)}>
          Toggle
        </button>
      </div>
    </>
  );
}

export default App;
