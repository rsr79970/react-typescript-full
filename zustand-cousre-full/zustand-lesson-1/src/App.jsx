import React from 'react'
import { decrementCount, increamentCount, useCount } from './store/use-counter-store'

const App = () => {
  const count = useCount(2)
  return (
    <div>
      <h1>{count}</h1>
      <button onClick={increamentCount}>+</button>
      <button onClick={decrementCount}>-</button>
    </div>
  )
}

export default App