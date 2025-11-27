import { useQuery } from "@tanstack/react-query"
import { Link } from "react-router-dom"
import { useSelector } from "react-redux"
import type { RootState } from "../storage/storage"
import getProducts from "../Apis/getProducts"
import ItemProduct from "./ItemProduct"
import { useState } from "react"
import EditarProducto from "./EditarProducto"

export default function LitsProducts() {
    const TIMESTALE = 1000 * 60 * 5

    const valorBuscado = useSelector((state: RootState) => state.busqueda)
    const { data: products = [], error, isLoading } = useQuery({ queryKey: ["ListaProductos"], queryFn: getProducts, staleTime: TIMESTALE })

    const [showEdit, setShowEdit] = useState(false)

    function handleShowEdit() {
        setShowEdit(!!!showEdit)
    }

    if (error) {
        return (
            <p>Error</p>
        )
    }
    if (isLoading) {
        return (
            <p>Cargando</p>
        )
    }

    const filterProducts = products.filter(product => {
        if (!valorBuscado) return true
        const productName = product.nombre.toLowerCase()
        const vBuscado = valorBuscado.toLowerCase()
        return productName.includes(vBuscado)
    })

    return (
        <div className="relative">
            <ul className="grid gap-3 grid-cols-[repeat(auto-fit,minmax(300px,1fr))]">
                {products.length == 0 ?
                    <p>Productos No disponibles</p>
                    :
                    filterProducts.map(product =>
                        <ItemProduct key={product.id} product={product} handleShowEdit={handleShowEdit} />

                        // <Link key={product.id} to={`product/${product.id}`}
                        // >
                        // </Link>
                    )}
            </ul>
            {/* {showEdit && <EditarProducto handleShowEdit={handleShowEdit} show={showEdit} />} */}
            <EditarProducto handleShowEdit={handleShowEdit} show={showEdit} />
        </div>
    )
}