// Para motivos de simulacion devuelvo de esta
// forma las getCategorias, en un entorno real
// obviamente esto no funciona

import data from "../data/dataproducts.json";
import sleeper from "../utils/sleeper";

const TIME = 400;

export default async function getCategorias() {
  await sleeper(TIME);
  const categorias = Object.keys(
    data.products.reduce((ac: Record<string, boolean>, producto) => {
      ac[producto.categoria] = true;
      return ac;
    }, {})
  );
  console.log(categorias);
  return categorias;
}
