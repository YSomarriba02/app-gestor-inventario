import type Product from "../Interfaces/Product";
import { BASE_URL } from "./Const";

export default async function getProduct(id:string) {

    try {
        const fetching = await fetch(`${BASE_URL}/products/${id}`)
        
        if(!fetching.ok) throw new Error("Error al obtener producto")

        const data: Product = await fetching.json()
        return data
    } catch (error) {
        throw new Error(`${error}`)
    }
    
}