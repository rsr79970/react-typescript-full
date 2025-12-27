import { create, type StateCreator } from "zustand";
import { persist, createJSONStorage, devtools } from "zustand/middleware";
import { immer } from "zustand/middleware/immer";
import type { ITodo } from "../types/types";

interface IActions {
  fetchTodos: () => Promise<void>;
  completedTodo: (id: number) => void;
  deleteTodo: (id: number) => void;
}

interface IInitialState {
  todos: ITodo[];
  isLoading: boolean;
}

interface ITodoState extends IInitialState, IActions {}

const initialState: IInitialState = {
  todos: [],
  isLoading: false,
};

const todoStore: StateCreator<
  ITodoState,
  [
    ["zustand/immer", never],
    ["zustand/devtools", never],
    ["zustand/persist", unknown]
  ]
> = (set) => ({
  ...initialState,

  fetchTodos: async () => {
    set({ isLoading: true }, false, "fetchTodos");

    try {
      const response = await fetch("https://dummyjson.com/todos?limit=3&skip=10");
      const data = await response.json();
      set({ todos: data.todos }, false, "fetchTodos/success");
    } catch (error) {
      console.error("Error fetching todos:", error);
      set({ todos: [] }, false, "fetchTodos/failed");
    } finally {
      set({ isLoading: false }, false, "fetchTodos/finally");
    }
  },

  completedTodo: (id: number) => {
    set(
      (state) => {
        const todo = state.todos.find((todo: ITodo) => todo.id === id);
        if (todo) todo.completed = !todo.completed;
      },
      false,
      "completedTodo"
    );
  },

  deleteTodo: (id: number) => {
    set(
      (state) => {
        state.todos = state.todos.filter((todo: ITodo) => todo.id !== id);
      },
      false,
      "deleteTodo"
    );
  },
});

export const useTodoStore = create<ITodoState>()(
  immer(
    devtools(
      persist(todoStore, {
        name: "todo-storage",
        storage: createJSONStorage(() => localStorage),
        partialize: (state) => ({ todos: state.todos }),
      })
    )
  )
);

export const useTodos = () => useTodoStore((state) => state.todos);
export const useIsLoading = () => useTodoStore((state) => state.isLoading);

export const fetchTodos = () => useTodoStore.getState().fetchTodos();
export const completedTodo = (id: number) =>
  useTodoStore.getState().completedTodo(id);
export const deleteTodo = (id: number) =>
  useTodoStore.getState().deleteTodo(id);