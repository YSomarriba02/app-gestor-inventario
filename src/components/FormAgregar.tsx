import { useMutation } from "@tanstack/react-query";
import type Product from "../Interfaces/Product";


interface props {
    funcionMutate: (Product: Product) => Promise<void>,
}

export default function FormAgregar({ funcionMutate }: props) {

    const mutation = useMutation({
        mutationFn: funcionMutate
    })

    function handleFuncion(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault()
        const formulario = e.currentTarget;

        const { elements } = formulario;

        const inputnombre = elements.namedItem("nombre") as HTMLInputElement;
        const inputcategoria = elements.namedItem("categoria") as HTMLInputElement
        const inputdescripcion = elements.namedItem("descripcion") as HTMLInputElement
        const inputprecio = elements.namedItem("precio") as HTMLInputElement
        const inputstock = elements.namedItem("stock") as HTMLInputElement


        const nuevoProduct: Product = {
            nombre: inputnombre.value,
            categoria: inputcategoria.value,
            descripcion: inputdescripcion.value,
            precio: Number(inputprecio.value),
            stock: Number(inputstock.value)
        }
        mutation.mutate(nuevoProduct)
    }
    return (
        <form action=""
            onSubmit={handleFuncion}
            className="bg-zinc-500 box-content mt-20 p-8 flex flex-col gap-4 w-[40%] rounded-2xl 
                [box-shadow:2px_1px_7px_1px_black]">
            <label htmlFor="" className="flex w-full h-8 bg-gray-300 text-black rounded-sm overflow-hidden">
                <span className="p-2 flex items-center h-full w-50 bg-gray-400 text-sm">Nombre Producto</span>
                <div className="w-full p-2 py-1">
                    <input name="nombre" type="text" className="w-full" />
                </div>
            </label>
            <label htmlFor="" className="flex w-full h-8 bg-gray-300 text-black rounded-sm overflow-hidden">
                <span className="p-2 flex items-center h-full w-50 bg-gray-400 text-sm">Categoria</span>
                <select name="categoria" id="" className="w-full p-2 py-1">
                    <option value="Electronica">Electronica</option>
                    <option value="Audio">Audio</option>
                    <option value="Electrodomesticos">Electrodomesticos</option>
                    <option value="Muebles">Muebles</option>
                    <option value="Electrodomesticos">Electrodomesticos</option>
                    <option value="Electrodomesticos">Electrodomesticos</option>
                    <option value="Fotografias">Fotografias</option>
                    <option value="Electrodomesticos">Electrodomesticos</option>
                    <option value="Electrodomesticos">Electrodomesticos</option>
                    <option value="Deportes">Deportes</option>
                    <option value="Movibilidad">Movilidad</option>
                </select>
            </label>

            <label htmlFor="" className="items-stretch flex w-full bg-gray-300 text-black rounded-sm overflow-hidden">
                <span className="p-2 flex items-center w-50 bg-gray-400 text-sm">Descripcion</span>
                <div className="w-full p-2 py-1">
                    <textarea name="descripcion" id="" className="w-full text-[12px]"></textarea>
                </div>
            </label>

            <label htmlFor="" className="flex w-full h-8 bg-gray-300 text-black rounded-sm overflow-hidden">
                <span className="p-2 flex items-center h-full w-50 bg-gray-400 text-sm">Precio</span>
                <div className="w-full p-2 py-1">
                    <input name="precio" type="number" min={0} className="w-full" />
                </div>
            </label>

            <label htmlFor="" className="flex w-full h-8 bg-gray-300 text-black rounded-sm overflow-hidden">
                <span className="p-2 flex items-center h-full w-50 bg-gray-400 text-sm">Stock</span>
                <div className="w-full p-2 py-1">
                    <input name="stock" type="number" min={0} className="w-full" />
                </div>
            </label>
            <button
                type="submit"
                className="px-10 py-1 bg-green-400 self-start rounded-2xl font-opensans font-medium
                 hover:bg-green-600 hover:scale-95 transition-colors transition-transform duration-150 ease-in">Agregar</button>
        </form>
    )
}