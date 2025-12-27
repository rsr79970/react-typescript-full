import { atom } from "jotai";

export const todoListAtom = atom([
  {
    id: 1,
    text: "Your text",
    isCompleted: false
  },
  {
    id: 2,
    text: "Hello World",
    isCompleted: true
  }
])
export const filterAtom = atom('all')

export const filteredTodoListAtom = atom(get => {
  const filter = get(filterAtom)
  const list = get(todoListAtom)

  switch (filter) {
    case 'completed':
      return list.filter(todo => todo.isCompleted)
    case 'active':
      return list.filter(todo => !todo.isCompleted)
    default:
      return list
  }
}) 