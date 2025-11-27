import { createSlice } from "@reduxjs/toolkit";
import type Product from "../../Interfaces/Product";
import type { PayloadAction } from "@reduxjs/toolkit";

const initialState:Product = {
    categoria: "",
    descripcion: "",
    nombre: "",
    precio: 0,
    stock: 0,
}

const editProduct = createSlice({
    name: "editProduct",
    initialState,
    reducers: {
        setProduct: (state, action: PayloadAction<Product>) => {
            const payload = action.payload
            state.categoria = payload.categoria
            state.descripcion = payload.descripcion
            state.nombre = payload.nombre
            state.precio = payload.precio
            state.stock = payload.stock
            state.id = payload.id
        }
    }
})


export const {setProduct} = editProduct.actions
export default editProduct.reducer