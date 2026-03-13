import { useState } from 'react'

import Counter from './Counter'
import BatsMan from './Batsman'
import Bowlers from './Bowlers'

import './App.css'

function App() {

  function handleClick(){
    alert('clicked 1')
  }

  function handleClick2 (){
    alert('clicked 2')
  }

  const handleClick3 = () =>{
    alert('clicked 3')
  }

  const handleClick5 =(num)=>{
    const newNumber = num + 10;
    alert(newNumber)
  }

  return (
    <>
      <Bowlers></Bowlers>
      <BatsMan></BatsMan>
      <Counter></Counter>


      <h1>Vite + react</h1>
      <button onClick={handleClick}>Click Me</button>
      <button onClick={handleClick2}>Click Me2</button>
      <button onClick={handleClick3}>Click Me3</button>

      <button onClick={()=>{alert('click 4')}}>Click Me4</button>

      <button onClick={() => handleClick5(13)}>Click Me5</button>
    </>
  )
}

export default App
