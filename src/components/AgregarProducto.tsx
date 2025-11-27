import TitlePage from "./TitlePage"
import postProducto from "../Apis/postProducto";
import FormAgregar from "./FormAgregar";

export default function AgregarProducto() {

    return (
        <div className="w-full">
            <TitlePage title="Agregar Producto" />
            <FormAgregar funcionMutate={postProducto} />
        </div>
    )
}