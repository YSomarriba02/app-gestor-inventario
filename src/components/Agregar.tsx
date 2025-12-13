import postProducto from "../Apis/postProducto";
import FormAgregar from "./FormAgregar";
import FormAddCategoria from "./FormAddCategoria";

export default function Agregar() {

    return (
        <div className="w-full px-4">
            <section className="flex flex-col gap-4">
                <FormAgregar funcionMutate={postProducto} />
                <hr />
                <FormAddCategoria />
            </section>
        </div>
    )
}