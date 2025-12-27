import { create } from "zustand";

const useCounterStore = create((set) => ({
  count: 0,
  increment: () => set((state) => ({ count: state.count + 1 })),
  decrement: () => set((state) => ({ count: state.count - 1 }))
}));

export const useCount = () => useCounterStore((state) => state.count)
export const increamentCount = () => useCounterStore.getState().increment()
export const decrementCount = () => useCounterStore.getState().decrement()