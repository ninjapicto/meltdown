import { useState } from 'react';

function App() {
  const [goop, setGoop] = useState(0);
  return (
    <main>
      <h1>Meltdown</h1>
      <p>Welcome to the lab. Please don't touch anything.</p>
      <p>Goop: {goop}</p> 
      <button onClick={() => setGoop(goop + 1)}>🧪</button> 
    </main>
  );
}

export default App;