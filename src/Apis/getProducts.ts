import { BASE_URL } from "./Const";
import type Product from "../Interfaces/Product";

export default async function getProducts(){
    try {
        const fetching = await fetch(`${BASE_URL}/products`);
        if(!fetching.ok) throw new Error("Error al obtener data")
       
        const data:Product [] = await fetching.json()
        return data

    } catch (error) {
        throw new Error(`${error}`)
    }

}