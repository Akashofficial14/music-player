import React, { useEffect } from "react";
import Playerbox from "./components/Playerbox";
import Songslist from "./components/Songslist";
const App = () => {
  return (
    <main className="h-screen w-screen flex p-5">
      <Songslist/>
      <Playerbox />
    </main>
  );
};

export default App;

// useEffect - mount unmount or update 3 stages hoti hai jab ye ho to konse side me task perform karna hai.