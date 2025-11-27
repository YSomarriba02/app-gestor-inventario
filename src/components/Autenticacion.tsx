import type React from "react";
import { useDispatch } from "react-redux";
import { onuser } from "../reducers/usuarios/usuarioReducer";
import { useNavigate } from "react-router";
import loginUsuario from "../Apis/loginUsuario";
import { useState } from "react";

export default function Autenticacion() {

    type showPassword = "password" | "text"
    const [show, setShow] = useState<showPassword>("password")
    const dispatch = useDispatch()
    const nav = useNavigate()


    function handleShowPassword() {
        if (show == "password") {
            setShow("text")
            return
        }
        setShow("password")
    }

    async function handleSubmit(e: React.MouseEvent<HTMLFormElement>) {
        e.preventDefault()
        const { elements } = e.currentTarget
        const email = elements.namedItem("email") as HTMLInputElement
        const password = elements.namedItem("password") as HTMLInputElement
        const emailValue = email.value;
        const passwordValue = password.value


        const user = await loginUsuario(emailValue, passwordValue)
        if (user) {
            email.value = ""
            password.value = ""
            dispatch(onuser(user))
            nav("/dashbord")
            return
        }
        alert("No valido")
    }

    return (
        <div className="box-content w-100 p-8 rounded-2xl flex flex-col gap-8 absolute left-[50%] top-[40%] translate-x-[-50%] translate-y-[-50%]
         bg-gray-700">
            <p className="text-4xl font-medium">Inicia sesion</p>
            <form action="" className="flex flex-col gap-2" onSubmit={handleSubmit}>
                <input type="text" placeholder="correo@gmail.com"
                    name="email"
                    className="border rounded-sm p-2" />
                <label className="border rounded-sm p-2 flex">
                    <input type={show} placeholder="Password"
                        name="password"
                        className="w-[94%]" />
                    <span onClick={handleShowPassword}
                        className="text-center w-[6%]">*</span>
                </label>
                <button type="submit" className="self-start p-2 px-6 rounded-sm bg-green-500">Enviar</button>
            </form>
        </div>
    )
}