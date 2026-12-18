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

const shopItems = [
  { id: "hamster", name: "🐹 Hamster", baseCost: 10, costGrowth: 5 },
  { id: "intern", name: "👨‍💼 Juan the Intern", baseCost: 50, costGrowth: 25 },
  { id: "reactor", name: "⚛️ Reactor", baseCost: 200, costGrowth: 100 }
];

function App() {
  const [goop, setGoop] = useState(0);
  const [owned, setOwned] = useState({ hamster: 0, intern: 0, reactor: 0 });
  const [hamsters, setHamsters] = useState(0);
  const hamsterCost = 10 + hamsters * 5;
  const goopPerClick = 1 + owned.hamster;
  const [interns, setInterns] = useState(0);
  const internCost = 50 + interns * 25;
  const [labHeat, setLabHeat] = useState(0);
  const exploded = labHeat >= 100;
  const coolPower = Math.min(1, Math.pow(0.99, owned.hamster) * Math.pow(0.95, owned.intern));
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

  function buyItem(item) {
    const cost = item.baseCost + item.costGrowth * owned[item.id];
    if (goop >= cost) {
      setGoop(goop - cost);
      setOwned({...owned, [item.id]: owned[item.id] + 1});
    } else {
      alert(`Not enough goop to buy ${item.name}!`);
    }
  } 

  function coolLab(){
    setLabHeat(Math.max(0, labHeat - coolAmount));
  }

  function restart() {
    setGoop(0);
    setOwned({ hamster: 0, intern: 0, reactor: 0 });
    setLabHeat(0);
  }

  useEffect(() => {
    if (exploded) return; 

    const timer = setInterval(() => {
      setGoop((current) => current + owned.intern + 10*owned.reactor);
      setLabHeat((current) => current + owned.hamster + owned.intern +5*owned.reactor);
    }, 1000);

    return () => clearInterval(timer);
  }, [owned.hamster, owned.intern, owned.reactor, exploded]);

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
      <p>Hamsters: {owned.hamster}</p> 
      <p>Interns: {owned.intern}</p>
      <p>Lab Heat: {labHeat}%</p>
      <HeatBar amount={labHeat} />
      
      <button onClick={() => setGoop(goop + goopPerClick)}>🧪</button> 
      <ShopItem name="🐹 Hamster" cost={hamsterCost} onBuy={buyHamster} canAfford={goop >= hamsterCost} owned={hamsters} />
      <ShopItem name="👨‍💼 Juan the Intern" cost={internCost} onBuy={buyIntern} canAfford={goop >= internCost} owned={interns} />
      <ShopItem name="⚛️ Reactor" cost={reactorCost} onBuy={buyReactor} canAfford={goop >= reactorCost} owned={reactors} />
      <button onClick={() => coolLab()}>❄️ Cool Lab -{coolAmount}%</button>
      {labHeat >= 70 && <p style={{color: 'red'}}>Warning: Lab is overheating!</p>}
      {shopItems.map(item => (
        <ShopItem key={item.id} name={item.name} cost={item.baseCost + item.costGrowth*owned[item.id]} onBuy={() => buyItem(item)} canAfford={goop >= item.baseCost + item.costGrowth*owned[item.id]} owned={owned[item.id]}/>
      ))}
    </main>
  );
}

export default App;