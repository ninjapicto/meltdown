import { useState, useEffect } from 'react';

// One reusable shop button
function ShopItem({ name, cost, onBuy, canAfford, owned }) {
  return (
    <button onClick={onBuy} disabled ={!canAfford}>
      {name} {owned > 0 && <span>x{owned}</span>} (Cost: {cost} goop)
    </button>
  );
}

function HeatBar({ amount }) {
  return (
    <div style={{ width: '300px', backgroundColor: '#444', height: '20px', margin: "0 auto" }}>
      <div style={{ width: `${amount}%`, backgroundColor: amount >= 70 ? 'red' : amount >= 40 ? 'orange' : 'green', height: '100%', transition: 'width 0.3s, background-Color 0.3s' }}></div>
    </div>
  );
}

function App() {
  const [goop, setGoop] = useState(0);
  const [hamsters, setHamsters] = useState(0);
  const hamsterCost = 10 + hamsters * 5;
  const goopPerClick = 1 + hamsters;
  const [interns, setInterns] = useState(0);
  const internCost = 50 + interns * 25;
  const [labHeat, setLabHeat] = useState(0);
  const exploded = labHeat >= 100;
  const coolPower = Math.min(1, Math.pow(0.99, hamsters) * Math.pow(0.95, interns));
  const coolAmount = Math.max(1, Math.round(coolPower * 20));
  const [reactors, setReactors] = useState(0);
  const reactorCost = 200 + reactors * 100;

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

  function buyReactor() {
    if (goop >= reactorCost) {
      setGoop(goop - reactorCost);
      setReactors(reactors + 1);
    } else {
      alert("Not enough goop to buy a reactor!");
    }
  }

  function coolLab(){
    setLabHeat(Math.max(0, labHeat - coolAmount));
  }

  function restart() {
    setGoop(0);
    setHamsters(0);
    setInterns(0);
    setLabHeat(0);
    setReactors(0);
  }

  useEffect(() => {
    if (exploded) return; 

    const timer = setInterval(() => {
      setGoop((current) => current + interns + 10*reactors);
      setLabHeat((current) => current + hamsters + interns +5*reactors);
    }, 1000);

    return () => clearInterval(timer);
  }, [hamsters, interns, reactors, exploded]);

  if (exploded) {
    return (
      <main>
        <h1>💥 The lab has exploded! 💥</h1>
        <p>You reached {goop} goop before the meltdown.</p>
        <button onClick={restart}>Rebuild the lab</button>
      </main>
    );
  }

  return (
    <main>
      <h1>Meltdown</h1>
      <p>Welcome to the lab. Please don't touch anything.</p>
      <p>Goop: {goop}</p> 
      <p>Hamsters: {hamsters}</p> 
      <p>Interns: {interns}</p>
      <p>Lab Heat: {labHeat}%</p>
      <HeatBar amount={labHeat} />
      
      <button onClick={() => setGoop(goop + goopPerClick)}>🧪</button> 
      <ShopItem name="🐹 Hamster" cost={hamsterCost} onBuy={buyHamster} canAfford={goop >= hamsterCost} owned={hamsters} />
      <ShopItem name="👨‍💼 Juan the Intern" cost={internCost} onBuy={buyIntern} canAfford={goop >= internCost} owned={interns} />
      <ShopItem name="⚛️ Reactor" cost={reactorCost} onBuy={buyReactor} canAfford={goop >= reactorCost} owned={reactors} />
      <button onClick={() => coolLab()}>❄️ Cool Lab {coolAmount}%</button>
      {labHeat >= 70 && <p style={{color: 'red'}}>Warning: Lab is overheating!</p>}
    </main>
  );
}

export default App;