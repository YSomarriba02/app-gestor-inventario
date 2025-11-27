import type Product from "../Interfaces/Product";
import { BASE_URL } from "./Const";


export default async function postProducto(producto:Product){

    try {
        const fetching = await fetch(`${BASE_URL}/products`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(producto)
        })

        if(fetching.ok) throw new Error("Error al guardar producto")
        const data = await fetching.json()
        console.log(data);
    } catch (error) {
        throw new Error(`${error}`)
    }

}