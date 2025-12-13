import { useState } from "react";
import patchProduct from "../Apis/pathProduct";
import FormEditar from "./FormEditar";
import Notificacion from "./Notificacion";
import ContextNotificacion from "./Context/ContextNotificacion";


interface props {
    handleShowEdit: () => void;
    show: boolean
}


export default function EditarProducto({ handleShowEdit, show }: props) {
    const [showNotificacion, setShowNotificacion] = useState(false)
    const [text, setText] = useState("")
    return (
        <ContextNotificacion.Provider value={{ showNotificacion, setShowNotificacion, text, setText }}>
            <div
                onClick={handleShowEdit}
                className={`fixed  inset-0 flex flex-col items-center bg-black/50
                rounded-2xl backdrop-blur-sm
                ${show ? "translate-y-0 scale-100" : "translate-y-full scale-50"} 
                transition-transform duration-500 ease-linear`}>
                <div
                    onClick={(e) => {
                        e.stopPropagation()
                    }}
                    className="w-[90%] sm:w-[70%] md:w-[55%] lg:w-[40%] flex flex-col gap-4 absolute top-40 bg-[#afafaf] p-2 rounded-2xl"
                >
                    <h2 className="px-6 text-2xl md:text-3xl text-black font-medium w-full">Edicion</h2>
                    <FormEditar funcionMutate={patchProduct} />
                    <button onClick={handleShowEdit} className="absolute bottom-11 right-10 px-4 md:px-26 py-0.5 rounded-sm border">Cerrar</button>
                </div>
                <Notificacion />
            </div>
        </ContextNotificacion.Provider>

    )
}