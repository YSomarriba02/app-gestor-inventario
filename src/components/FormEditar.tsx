import { useMutation } from "@tanstack/react-query";
import { useContext, useEffect, useRef } from "react";
import { useSelector } from "react-redux";
import type { RootState } from "../storage/storage";

import { ContextNotificacion } from "./EditarProducto";

import type { productCambios } from "../Apis/pathProduct";

interface props {
    funcionMutate: ({ id, cambios }: { id: string, cambios: productCambios }) => Promise<void>,
}

export default function FormEditar({ funcionMutate }: props) {

    const refForm = useRef<HTMLFormElement | null>(null)
    const editProductData = useSelector((state: RootState) => state.editProduct)

    useEffect(() => {

        if (!refForm.current) return
        const form = refForm.current;
        const { elements } = form

        const inputnombre = elements.namedItem("nombre") as HTMLInputElement;
        const inputcategoria = elements.namedItem("categoria") as HTMLSelectElement
        const inputdescripcion = elements.namedItem("descripcion") as HTMLInputElement
        const inputprecio = elements.namedItem("precio") as HTMLInputElement
        const inputstock = elements.namedItem("stock") as HTMLInputElement


        inputnombre.value = editProductData.nombre;
        inputcategoria.value = editProductData.categoria;
        inputdescripcion.value = editProductData.descripcion;
        inputprecio.value = String(editProductData.precio);
        inputstock.value = String(editProductData.stock)

    }, [editProductData.id])

    const mutation = useMutation({
        mutationFn: funcionMutate
    })

    function handleFuncion(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault()
        const formulario = e.currentTarget;

        /*La forma mas limpia de crear el objeto con los valores
          que cambian es esta pero francamente no le 
          encuentro el sentido o no la entiendo

        const { elements } = formulario;

        const inputnombre = elements.namedItem("nombre") as HTMLInputElement;
        const inputcategoria = elements.namedItem("categoria") as HTMLInputElement
        const inputdescripcion = elements.namedItem("descripcion") as HTMLInputElement
        const inputprecio = elements.namedItem("precio") as HTMLInputElement
        const inputstock = elements.namedItem("stock") as HTMLInputElement
        

        const objNuevo: productCambios = {
            nombre: inputnombre.value,
            categoria: inputcategoria.value,
            descripcion: inputdescripcion.value,
            precio: Number(inputprecio.value),
            stock: Number(inputstock.value)
        }

        const cambios: Partial<Record<keyof Product, string | number>> = {}
        Object.keys(objNuevo).forEach((key) => {
            const k = key as keyof productCambios
            if (objNuevo[k] !== editProductData[k]) {
                cambios[k] = objNuevo[k] as string | number
            }
        })
        */


        /*Mi implementacion para crear el objeto de cambio 
         aunque usa any es la forma en la que me siento mas
         comodo 
        */
        const arrEntriesFormulario = Array.from(new FormData(formulario).entries())

        const cambios = arrEntriesFormulario.reduce((ac: any, [key, value]) => {
            const k = key as keyof productCambios
            if (value !== editProductData[k]) {
                isNaN(Number(value)) ? ac[k] = value : ac[k] = Number(value)
                return ac
            }
            return ac
        }, {})


        if (!editProductData.id) return
        const id = editProductData.id
        mutation.mutate({ id, cambios })
        setShowNotificacion(true)
        setText("Okk")

    }

    const context = useContext(ContextNotificacion)
    const { setShowNotificacion, setText, showNotificacion } = context


    useEffect(() => {
        if (showNotificacion) {
            setTimeout(() => {
                setShowNotificacion(false)
            }, 5000);
        }
    }, [showNotificacion])


    return (
        <form action=""
            ref={refForm}
            onSubmit={handleFuncion}
            className="bg-zinc-500 box-content p-8 flex flex-col gap-4  rounded-2xl 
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
                    <option value="Fotografia">Fotografia</option>
                    <option value="Deportes">Deportes</option>
                    <option value="Movilidad">Movilidad</option>
                    <option value="Accesorios">Accesorios</option>
                    <option value="Videojuegos">Videojuegos</option>
                    <option value="Wearables">Wearables</option>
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