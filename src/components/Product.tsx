import { useParams } from "react-router"
import type Product from "../Interfaces/Product"
import getProduct from "../Apis/getProduct"
import { useQuery } from "@tanstack/react-query"

export default function Product() {
    const TIMESTALE = 1000 * 60 * 5

    let { id } = useParams()
    if (!id) {
        id = ""
    }
    const { data: product, error, isLoading } = useQuery({ queryKey: [`Producto${id}`], queryFn: () => getProduct(id), staleTime: TIMESTALE })


    if (error) {
        return <p>Error</p>
    }

    if (isLoading) {
        return <p>Cargando</p>
    }

    return (
        <div>
            {product && <p>{`El producto ${product.nombre}`}</p>}
        </div>
    )
}