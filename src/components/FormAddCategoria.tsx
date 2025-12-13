import React, { useEffect, useRef, useState } from "react"
import getCategorias from "../Apis/getCategorias"
import postCategoria from "../Apis/postCategoria"

export default function FormAddCategoria() {

    const [categorias, setCategorias] = useState<string[]>([])
    const [showInput, setShowInput] = useState(false)

    function handleShowInput() {
        setShowInput(!!!showInput)
    }

    async function handleForm(e: React.FormEvent) {
        e.preventDefault()
        const formData = new FormData(e.currentTarget as HTMLFormElement)
        const categoria = Object.keys(Object.fromEntries(formData.entries()))[0]
        const r = await postCategoria(categoria)
        console.log(r);
    }

    useEffect(() => {
        getCategorias()
            .then(r => {
                setCategorias(r)
                setTimeout(() => {
                    console.log(r);
                }, 2000)
            })
    }, [])

    return (
        <div className="flex flex-col gap-2">
            <nav className="w-max px-2 py-1 flex gap-4 justify-center items-center">
                <h3 className="text-2xl">Categorias</h3>
                <div
                    tabIndex={-1}
                    onBlur={(e) => {
                        if (!e.currentTarget.contains(e.relatedTarget)) {
                            console.log(e.relatedTarget);
                            setShowInput(false)
                        }
                    }}
                    className={`${showInput ? "gap-1 pr-2" : "gap-0"} flex items-center bg-zinc-200 rounded-full p-0.5`}>
                    <button
                        onClick={handleShowInput}
                        className="border rounded-full size-8 flex justify-center items-center animate-pulse duration-150 ease-in-out text-black hover:bg-green-400 text-lg">+</button>
                    <form action="" onSubmit={handleForm}>
                        <label htmlFor="" className={`${showInput ? "w-40 opacity-100 px-2" : "w-0 opacity-25"} flex items-center h-full rounded-full text-black transition-all duration-200 ease-in-out`}>
                            <input type="text" name="categoria" placeholder="nueva categoria"
                                className="h-[80%] w-full text-sm text-gray-800 focus:outline-0" />
                        </label>
                    </form>
                </div>
            </nav>

            {
                <div className="grid gap-2 grid-cols-[repeat(auto-fit,minmax(150px,1fr))]">
                    {categorias.length == 0 ? <h2>Cargando ...</h2>
                        : categorias.map(c => {
                            return <div className="p-2 bg-purple-900 h-20 rounded-sm">{c}</div>
                        })}
                </div>
            }

        </div>
    )
}