import { createSlice } from "@reduxjs/toolkit";

import {type PayloadAction } from "@reduxjs/toolkit";
import type User from "../../Interfaces/User";

const initialState:User = {
    id: 0,
    email : "",
    name: "",
    password: ""
}

const reducer = createSlice({
    initialState,
    name: "usuario",
    reducers: {
        onuser: (state, {payload: {name, email, password}}: PayloadAction<User>) => {
            state.email = email
            state.name = name
            state.password = password
        },

        offuser: (state) => {
            state.email = null
            state.name = null
            state.password = null
        }
    }
})

export const {onuser, offuser} = reducer.actions
export default reducer.reducer 