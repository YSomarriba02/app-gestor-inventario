import { createContext } from "react";

interface providerNotificacion {
  showNotificacion: boolean;
  setShowNotificacion: React.Dispatch<React.SetStateAction<boolean>>;
  text: string;
  setText: React.Dispatch<React.SetStateAction<string>>;
}

const ContextNotificacion = createContext<providerNotificacion>({
  setShowNotificacion: () => {},
  showNotificacion: false,
  text: "",
  setText: () => {},
});

export default ContextNotificacion;
