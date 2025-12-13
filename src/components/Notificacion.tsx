import { useContext } from "react"
import ContextNotificacion from "./Context/ContextNotificacion"

export default function Notificacion() {
    const context = useContext(ContextNotificacion)
    const { showNotificacion, text } = context
    return (
        <div
            className={`${showNotificacion ? "translate-x-0" : "translate-x-[110%]"
                } flex flex-col w-80 min-h-20 p-4 bg-[#c9c9c9] absolute bottom-4 right-4
     transition-transform duration-500 ease-in-out rounded-sm [box-shadow:1px_1px_10px_2px_black]`}
        >
            <img src="/img/check.png" alt="" className="size-5 self-end" />
            <p className="text-black font-opensans">{text}</p>
        </div>

    )
}