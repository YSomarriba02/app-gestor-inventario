import { BASE_URL } from "./Const";

export default async function postCategoria(categoria: string) {
  try {
    const fetching = await fetch(`${BASE_URL}/products`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(categoria),
    });

    if (!fetching.ok) {
      throw new Error("Error post categoria");
    }
    const repuesta = await fetching.json();
    console.log(repuesta);
    return true;
  } catch (error) {
    return false;
  }
}
