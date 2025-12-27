import type { FC } from 'react'
import type { ITodo } from '../types/types'

interface todoItemProps {
  todo: ITodo;
}

const TodoItem: FC<todoItemProps> = ({todo}) => {
  return (
    <div>
      <input type="checkbox" checked={todo.completed}/>
      {todo.id}. {todo.title}
    </div>
  )
}

export default TodoItem