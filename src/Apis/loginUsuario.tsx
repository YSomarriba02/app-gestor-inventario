import { BASE_URL } from "./Const"
import type User from "../Interfaces/User";

export default async function loginUsuario(email: string, password: string) {
    try {

        const fetching = await fetch(`${BASE_URL}/users`)
        const users: User[] = await fetching.json();

        const isUsuario = users.find(usuario => usuario.email == email)

        if (!isUsuario) {
            throw new Error("Usuario no encontrado")
        }
        const isValid = isUsuario.password == password;
        if (!isValid) {
            throw new Error("Contrasena no valida")
        }
        return isUsuario

    } catch (error) {
        console.error(error);
        return false
    }
}