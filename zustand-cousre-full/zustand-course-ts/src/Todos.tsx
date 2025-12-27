import { useAtom, useAtomValue } from "jotai"
import { filterAtom, filteredTodoListAtom, todoListAtom } from "./store/jotai-store"

export const Todos = () => {
  const [todoList, setTodoList] = useAtom(todoListAtom)
  const [filter, setFilter] = useAtom(filterAtom)
  const filteredTodoList = useAtomValue(filteredTodoListAtom)

  const addTodo = () => {
    const text = prompt('What needs to be done?') || ''
    setTodoList([...todoList, { id: Date.now(), text, isCompleted: false }])
  }

  const toggleTodo = (id: number) => {
    setTodoList(todoList.map(todo => {
      if (todo.id == id){
        return { ...todo, isCompleted: !todo.isCompleted }
      }
      return todo
    }))
  }

  return (
    <div style={{
      marginTop: "20px"
    }}>
      <h1>TODOS: </h1>
      <button onClick={addTodo} style={{
        marginRight: '10px'
      }}>Add todo</button>
      <select value={filter} onChange={(e) => setFilter(e.target.value)}>
        <option value="all">All</option>
        <option value="active">Active</option>
        <option value="completed">Completed</option>
      </select>
      <ul>
        {filteredTodoList.map((todo) => (
          <li key={todo.id} onClick={() => toggleTodo(todo.id)}> 
            {todo.isCompleted ? '✅' : '❌'}
            {todo.text}
          </li>
        ))}
      </ul>
    </div>
  )
}