import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <h1> 
        Congratulations !! we have finally unlocked the manual deployment using
        docker and nginx
        {/* <span> *** this is final </span> */}
      </h1>
      <div>i am fed up of this version errors </div>
    </>
  );
}

export default App;
