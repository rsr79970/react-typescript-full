import { useEffect, useState, type FC } from 'react'
import List from './List'
import type { ITodo } from '../types/types'
import TodoItem from './TodoItem'
import axios from 'axios'

const TodosPage:FC = () => {
  const [todos, setTodos] = useState<ITodo[]>([])
    // ✅ Вызываем функцию внутри useEffect
  
    useEffect(() => {
      fetchTodos();
    }, []);
  async function fetchTodos() {
    try {
      const res = await axios.get<ITodo[]>("https://jsonplaceholder.typicode.com/todos");
      setTodos(res.data);
    } catch (e) {
      alert(e);
    }
  }
  return (
    <div>
      <List 
        items={todos}
        renderItem={(todo: ITodo) => <TodoItem todo={todo} key={todo.id}/>}
      />
    </div>
  )
}

export default TodosPage