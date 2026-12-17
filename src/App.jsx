import { useState, useEffect } from 'react';

function App() {
  const [goop, setGoop] = useState(0);
  const [hamsters, setHamsters] = useState(0);
  const hamsterCost = 10 + hamsters * 5;
  const goopPerClick = 1 + hamsters;
  const [interns, setInterns] = useState(0);
  const internCost = 50 + interns * 25;
  const [labHeat, setLabHeat] = useState(0);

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

  function coolLab(){
    setLabHeat(Math.max(0, labHeat - 20));
  }

  useEffect(() => {
    const timer = setInterval(() => {
      setGoop((current) => current + interns);
      setLabHeat((current) => current + hamsters + interns);
    }, 1000);

    return () => clearInterval(timer);
  }, [hamsters, interns]);

  return (
    <main>
      <h1>Meltdown</h1>
      <p>Welcome to the lab. Please don't touch anything.</p>
      <p>Goop: {goop}</p> 
      <p>Hamsters: {hamsters}</p> 
      <p>Interns: {interns}</p>
      <p>Lab Heat: {labHeat}%</p>
      
      <button onClick={() => setGoop(goop + goopPerClick)}>🧪</button> 
      <button onClick={() => buyHamster()}>🐹 (Cost: {hamsterCost} goop)</button>
      <button onClick={() => buyIntern()}>👨‍💼 Juan the Intern (Cost: {internCost} goop)</button>
      <button onClick={() => coolLab()}>❄️ Cool Lab (Cost: 20 lab heat)</button>
      {labHeat >= 100 && <p style={{color: 'red'}}>Warning: Lab is overheating!</p>}
    </main>
  );
}

export default App;