import { useEffect, useState } from "react"
import getCategorias from "../Apis/getCategorias";


export default function SelectCategorias() {

    const [categorias, setCategorias] = useState<string[]>([])

    useEffect(() => {
        getCategorias()
            .then(r => setCategorias(r))
    }, [])

    return (
        <select name="categoria" id="" className="w-full p-2 py-1" >
            {
                categorias.length == 0
                    ? <></>
                    : categorias.map((c, i) => {
                        return (<option key={i} value={c}>{c}</option>)
                    })
            }
        </select >)
}