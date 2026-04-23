import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Home from './home';
import Calculator from './calculator';


function App() {
  const [showSum, setShowSum] = useState(false);
  const [showCalculator, setShowCalculator] = useState(false);

  const [numberOne, setNumberOne] = useState(0);
  const [numberTwo, setNumberTwo] = useState(0);


  const sum = () => {
    const result = numberOne + numberTwo;
    alert(`The result is: ${result}`);
  };




  if (showSum === true) {
    return (

      <>
        <div className="container">
          <h2>Sum of two numbers</h2>

          <label>Number1</label>
          <input type="number" onChange={(e) => setNumberOne(Number(e.target.value))} />
          <br />

          <label>Number2</label>
          <input type="number" onChange={(e) => setNumberTwo(Number(e.target.value))} />
          <br />
          <button onClick={sum}>Calculate</button>

          <button onClick={() => setShowSum(false)}>Back</button>
        </div>
      </>

    );
  }



  if (showCalculator == true) {
    return (
      <Calculator onReturn={() => setShowCalculator(false)} />
    );
  }


  return (

    <div>
      <Home
        onShowSum={() => setShowSum(true)}
        onShowCalculator={() => setShowCalculator(true)}
      />
    </div>
  );

}

export default App;
