import { useSelector } from "react-redux"
import type { RootState } from "../storage/storage"
import LitsProducts from "./ListProducts"
import Buscador from "./Buscador"
import TitlePage from "./TitlePage"


export default function Home() {

    const user = useSelector((state: RootState) => state.usuario)
    const { name } = user

    return (
        <div className="w-full flex flex-col gap-6 lg:gap-12  px-4">
            <TitlePage title={`Bienvenido ${name}`} />
            <Buscador />
            <LitsProducts></LitsProducts>
        </div >
    )
}