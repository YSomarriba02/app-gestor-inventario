import { Outlet } from "react-router-dom"
import ItemDashbord from "./ItemDashbord"
import { useEffect, useRef, useState } from "react"

// import home from "../../public/img/home.png"

export default function Dashbord() {

    const [showDashbord, setShowDashbord] = useState(true)
    const refAside = useRef<HTMLElement | null>(null)
    const mounted = useRef(false)

    useEffect(() => {
        if (!mounted.current) {
            mounted.current = true
            return
        }

        if (!showDashbord) {
            refAside.current?.classList.remove("animate-showAside")
            refAside.current?.classList.add("animate-ocultarAside")
        } else {
            refAside.current?.classList.remove("animate-ocultarAside")
            refAside.current?.classList.add("animate-showAside")
        }
    }, [showDashbord])


    function handleShowAside() {
        setShowDashbord(!!!showDashbord)
    }

    return (
        <div className="py-4 pr-4 flex gap-6 bg-zinc-700 rounded-2xl">
            <aside
                onClick={handleShowAside}
                ref={refAside}
                className="sticky top-0 w-[20%] h-[90vh] bg-zinc-400 rounded-[0_40px_40px_0] 
                [box-shadow:1px_1px_6px_1px_black]">
                <div className={`h-full flex flex-col gap-2 justify-center ${showDashbord ? "opacity-100 scale-100" : "opacity-0 scale-0"} ease-in duration-300`}>
                    <div className="absolute left-[50%] top-20 translate-x-[-50%] rounded-full bg-gray-800 w-20 h-20 animate-pulse duration-100 ease-in-out"></div>
                    <ul onClick={(e) => e.stopPropagation()} className={`flex flex-col gap-4`}>
                        <ItemDashbord text={"Home"} linkTo={"/dashbord"} icon="/img/home.png" />
                        <ItemDashbord text={"Agregar"} linkTo={"agregar"} icon="/img/agregar.png" />
                        <ItemDashbord text={"Salir"} linkTo={"Home"} icon="/img/logout.png" />
                    </ul>
                </div>
            </aside>
            <Outlet />
        </div>
    )
}