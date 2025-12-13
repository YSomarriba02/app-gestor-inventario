import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";

const busquedareducer = createSlice({
  initialState: "",
  name: "Busqueda",
  reducers: {
    setBusqueda: (estado, action: PayloadAction<string>) => {
      console.log(estado);
      return action.payload;
    },
  },
});

export const { setBusqueda } = busquedareducer.actions;
export const BusquedaReducer = busquedareducer.reducer;
export default BusquedaReducer;
