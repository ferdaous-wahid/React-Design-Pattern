import { useContext } from "react";
import "./App.css";
import { ThemeContext, type TThemeContext } from "./context/ThemeProvider";
import { MenuList, MenuItem } from "./context/Menu";

function App() {
  const { dark, setDark } = useContext(ThemeContext) as TThemeContext;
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
        <MenuList>
          <MenuItem></MenuItem>
        </MenuList>
      </div>
    </>
  );
}

export default App;
