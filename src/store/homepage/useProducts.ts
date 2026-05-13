import { create } from "zustand";
import { HomePageState } from "./type";

export const useProducts = create<HomePageState> (
    (set) => ({
        product : null ,
        setProducts : (product) => set({product})
    })
)