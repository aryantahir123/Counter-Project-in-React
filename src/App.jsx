import { useState } from 'react';
import './App.css'

function App() {
  // State to store the counter value
  const [count, setCount] = useState(0);

  // Function to increment the counter
  const increment = () => {
    setCount(count + 1);
  };

  // Function to decrement the counter with validation
  const decrement = () => {
    if (count <= 0) {
      alert("Negative values are not allowed in the counter!");
      return;
    }
    setCount(count - 1);
  };

  // Function to reset the counter to 0
  const reset = () => {
    setCount(0);
  };

  return (
    <div className='container'>
            <div className='box'>
      <h1>Counter <br /> <span className='countervalue'>{count}</span></h1>
        <button  className='increament' onClick={increment} >
          Increment
        </button>
        <button className='decreament' onClick={decrement} >
          Decrement
        </button>
        <button className='reset' onClick={reset} >
          Reset
        </button>
      </div>
    </div>
  );
}

export default App;