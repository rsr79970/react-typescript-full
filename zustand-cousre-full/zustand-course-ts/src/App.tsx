import BearCounter from './BearCounter'
import { Todos } from './Todos'

const App = () => {
  return (
    <div className='App-container'>
      <div className='App'>
        <BearCounter />
        <Todos />
      </div>
    </div>
  )
}

export default App