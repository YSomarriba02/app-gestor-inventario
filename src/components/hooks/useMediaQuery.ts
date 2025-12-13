import { useEffect, useState } from "react";

export default function useMediaQuery(medida: string) {
  const media = window.matchMedia(medida);
  const [isLarge, setLarge] = useState(media.matches);
  useEffect(() => {
    function setearMatche() {
      setLarge(media.matches);
    }
    media.addEventListener("change", setearMatche);

    return () => media.removeEventListener("change", setearMatche);
  }, []);

  return isLarge;
}
