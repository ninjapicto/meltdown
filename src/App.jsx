import { useState, useEffect } from 'react';

function App() {
  const [goop, setGoop] = useState(0);
  const [hamsters, setHamsters] = useState(0);
  const hamsterCost = 10;
  const goopPerClick = 1 + hamsters;
  const [interns, setInterns] = useState(0);
  const internCost = 50;

  function buyHamster() {
    if (goop >= hamsterCost) {
      setGoop(goop - hamsterCost);
      setHamsters(hamsters + 1);
    } else {
      alert("Not enough goop to buy a hamster!");
    }
  }

  function buyIntern() {
    if (goop >= internCost) {
      setGoop(goop - internCost);
      setInterns(interns + 1);
    } else {
      alert("Not enough goop to hire an intern!");
    }
  }

  useEffect(() => {
    const timer = setInterval(() => {
      setGoop((current) => current + interns);
    }, 1000);

    return () => clearInterval(timer);
  }, [interns]);

  return (
    <main>
      <h1>Meltdown</h1>
      <p>Welcome to the lab. Please don't touch anything.</p>
      <p>Goop: {goop}</p> 
      <p>Hamsters: {hamsters}</p> 
      <p>Interns: {interns}</p>
      
      <button onClick={() => setGoop(goop + goopPerClick)}>🧪</button> 
      <button onClick={() => buyHamster()}>🐹</button>
      <button onClick={() => buyIntern()}>Juan (Cost: {internCost} goop) 👨‍💼</button>
    </main>
  );
}

export default App;