import { useState } from 'react';

function App() {
  const [goop, setGoop] = useState(0);
  const [hamsters, setHamsters] = useState(0);
  const hamsterCost = 10;
  const goopPerClick = 1 + hamsters;

  function buyHamster() {
    if (goop >= hamsterCost) {
      setGoop(goop - hamsterCost);
      setHamsters(hamsters + 1);
    } else {
      alert("Not enough goop to buy a hamster!");
    }
  }

  return (
    <main>
      <h1>Meltdown</h1>
      <p>Welcome to the lab. Please don't touch anything.</p>
      <p>Goop: {goop}</p> 
      <p>Hamsters: {hamsters}</p> 
      

      <button onClick={() => setGoop(goop + goopPerClick)}>🧪</button> 
      <button onClick={() => buyHamster()}>🐹</button>
    </main>
  );
}

export default App;