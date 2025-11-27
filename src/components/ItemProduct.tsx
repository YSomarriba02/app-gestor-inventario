import { useDispatch } from "react-redux";
import { setProduct } from "../reducers/EditProducto/EditProductoReducer";
import type Product from "../Interfaces/Product";

interface props {
    product: Product
    handleShowEdit: () => void
}

export default function ItemProduct({ product, handleShowEdit }: props) {

    const dispatch = useDispatch()

    function handleClick() {
        handleShowEdit()
        dispatch(setProduct(product))
    }

    return (
        <li className="p-4 flex flex-col font-medium text-zinc-200 
        bg-zinc-400 h-24 rounded-sm hover:bg-zinc-500 transition-colors duration-200 ease-initial">
            <h2>{product.nombre}</h2>
            <nav className="w-full mt-auto">
                <button
                    onClick={handleClick}
                    className="bg-green-400 border px-3 rounded-sm text-sm text-zinc-100">Editar</button>
            </nav>
        </li>
    )
}