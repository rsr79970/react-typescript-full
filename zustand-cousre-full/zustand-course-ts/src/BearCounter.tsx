import { useBearStore } from "./store/store"

function BearCounter() {
  const bears = useBearStore(state => state.bears)
  const increasePopulation = useBearStore(state => state.increasePopulation)
  const removeAllBears = useBearStore(state => state.removeAllBears)

  // const [bears, setBears] = useAtom(BearsAtom)

  // setBears(0)

  return (
    <div>
      <h1>{bears} around here ...</h1>
      <button onClick={increasePopulation}>⬆️ one up</button>
      <button onClick={removeAllBears}>❌ remove all</button>
    </div>
  )
}
export default BearCounter;