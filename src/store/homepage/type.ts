import { IProduct } from "@/src/types/productsAPI"

export type HomePageState = {
    product : IProduct[] | null ,
    setProducts : (products : IProduct[]) => void;
}