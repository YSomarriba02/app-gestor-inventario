import data from "../data/dataproducts.json"
import type Product from "../Interfaces/Product"
import { BASE_URL } from "./Const";

const productos: Product[] = data.products

export interface productCambios {
    nombre?: string,
    precio?: number,
    stock?: number,
    categoria?: string,
    descripcion?:  string
}

export default async function patchProduct({id, cambios}: {id:string, cambios: productCambios}){

    try {
        console.log("Obj cambio es ");
        console.table(cambios)
        const existeProducto = productos.find(producto => producto.id == id)
        if(!existeProducto) throw new Error("Producto no existe");

        const fetching = await fetch(`${BASE_URL}/products/${id}`, {
            method: "PATCH",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(cambios)
        })

        if(!fetching.ok) throw new Error("Error con edicion")
        const res = await fetching.json()
        console.log("Repuesta del patch product");
        console.log(res);
    } catch (error) {
        throw new Error(`${error}`)
    }

}