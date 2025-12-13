import type React from "react";
import { useDispatch } from "react-redux";
import { setBusqueda } from "../reducers/Busqueda/busquedaReducer";
import { useRef } from "react";

export default function Buscador() {

    const dispatch = useDispatch()
    const debounceRef = useRef<number>(0);


    async function handleBuscador(e: React.ChangeEvent<HTMLInputElement>) {
        const valorBuscado = e.currentTarget.value
        console.log(valorBuscado);

        if (debounceRef.current) {
            clearTimeout(debounceRef.current)
        }
        debounceRef.current = setTimeout(() => {
            dispatch(setBusqueda(valorBuscado))
        }, 200);

    }

    return (
        <label htmlFor="" className="h-11 flex gap-2 sm:w-[40%] md:gap-4 bg-zinc-100 lg:h-12 p-2 pl-4 rounded-2xl">
            <input type="text" onChange={handleBuscador} className="w-[90%] text-black" />
            <img src="/img/buscador.png" alt="" className="w-[10%]" />
        </label>
    )
}