import { network } from "./network";

export const getSportProducts = () => 
    network("/api/products")


export const getProductInfo = (id : number) => 
    network(`/api/products/${id}`)