import React from 'react'
import './App.css';
import Counter from './components/Counter';
import Step from './components/Step';
function App() {
  return (
   <div className="container">
    <h1>Counter Playground</h1>

    <div className="firstBox">
      <Counter/>
      <Step/>
    </div>
   </div>
  )
}

export default App