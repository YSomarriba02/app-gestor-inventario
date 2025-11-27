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
        <label htmlFor="" className="w-80 flex gap-4 bg-zinc-100 h-14 p-2 pl-4 rounded-2xl">
            <input type="text" onChange={handleBuscador} className="flex-1 text-black" />
            <img src="/img/buscador.png" alt="" className="h-[90%]" />
        </label>
    )
}