import { Route, Routes } from "react-router-dom";
import Home from "../components/Home";
import Autenticacion from "../components/Autenticacion";
import Product from "../components/Product";
import Dashbord from "../components/Dashbord";
import Agregar from "../components/Agregar";

export default function AppRouter() {
    return (
        <Routes>
            <Route index element={<Autenticacion />} />
            <Route path="/dashbord" element={<Dashbord />}>
                <Route index element={<Home />} />
                <Route path="Product/:id" element={<Product />} />
                <Route path="agregar" element={<Agregar />} />
            </Route>
        </Routes>
    )
}