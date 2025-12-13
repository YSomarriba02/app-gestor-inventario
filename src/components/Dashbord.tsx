import { Outlet } from "react-router-dom"
import ItemDashbord from "./ItemDashbord"
import { useEffect, useRef, useState } from "react"
import useMediaQuery from "./hooks/useMediaQuery"


export default function Dashbord() {

    const [showDashbord, setShowDashbord] = useState(true)
    const [showMenu, setShowMenu] = useState(false)

    const refAside = useRef<HTMLElement | null>(null)
    const mounted = useRef(false)

    const isLarge = useMediaQuery("(min-width: 1024px)")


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

    useEffect(() => {
        if (!isLarge) return

    }, [])

    function handleShowAside() {
        setShowDashbord(!!!showDashbord)
    }

    function handleShowMenu() {
        setShowMenu(!!!showMenu)
    }

    return (
        <div className={`${showMenu ? "mt-40" : "mt-12"} py-4 lg:pr-4 flex flex-col lg:mt-0 lg:flex-row gap-6 sm:py-14 bg-zinc-700 rounded-2xl transition-[margin] duration-150 ease-in-out delay-150`}>
            {isLarge ?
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
                :
                <aside
                    onClick={handleShowMenu}
                    className={`fixed top-0 left-0 z-10 w-full  bg-zinc-400 
                [box-shadow:1px_1px_6px_1px_black] border transition-[height] duration-150 ease-in-out`}>
                    <div className={`${showMenu ? "h-40 py-14" : "h-12"} flex items-center relative ease-in duration-300`}>
                        <nav
                            className={`${showMenu ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"} transition-opacity duration-150 delay-75 ease-in-out`}>
                            <ul onClick={(e) => e.stopPropagation()} className={`flex flex-col gap-1.5 w-max`}>
                                <ItemDashbord text={"Home"} linkTo={"/dashbord"} icon="/img/home.png" />
                                <ItemDashbord text={"Agregar"} linkTo={"agregar"} icon="/img/agregar.png" />
                                <ItemDashbord text={"Salir"} linkTo={"Home"} icon="/img/logout.png" />
                            </ul>
                        </nav>
                        <button className={`${showMenu ? "rotate-90" : "rotate-0"} absolute right-10 top-[50%] -translate-y-[50%] transition-transform duration-150 ease-in-out`}>
                            <img src="/img/menu.png" alt="" className="size-12" />
                        </button>
                    </div>

                </aside>

            }
            <Outlet />
        </div>
    )
}