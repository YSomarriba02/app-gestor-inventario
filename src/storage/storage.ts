import { configureStore } from "@reduxjs/toolkit";
import usuarioReducer from "../reducers/usuarios/usuarioReducer"
import busquedaReducer from "../reducers/Busqueda/busquedaReducer";
import editProductoReducer from "../reducers/EditProducto/EditProductoReducer"

const store =  configureStore({
    reducer: {
        usuario: usuarioReducer,
        busqueda: busquedaReducer,
        editProduct: editProductoReducer
    }
})

export type RootState = ReturnType<typeof store.getState>

export default store