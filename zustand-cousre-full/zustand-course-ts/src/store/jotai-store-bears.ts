import { atom } from "jotai";

export const BearsAtom = atom<number>(0)

export const  increasePopulationAtom = atom(null, (get, set) => {
  set(BearsAtom, get(BearsAtom) + 1)
})

export const removeAllBears = atom(null, (_, set) => {
  set(BearsAtom, 0)
})