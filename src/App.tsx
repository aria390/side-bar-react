import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";

function App() {
  const [count, setCount] = useState(0);

  return (
    <main className="h-full flex justify-center items-center relative">
      <button className="flex flex-col absolute top-0 right-20 cursor-pointer">
        <span className="h-2 text-6xl">_</span>
        <span className="h-2 text-6xl">_</span>
        <span className="h-2 text-6xl">_</span>
      </button>

      <div className="flex flex-col items-center">
        <img src={reactLogo} className="w-30 h-40" alt="React logo" />
        <button className="border-2 rounded-lg text-xl p-1 cursor-pointer hover:text-white hover:bg-black duration-300">
          TOGGLE MENU
        </button>
      </div>
    </main>
  );
}

export default App;
