import { useSelector } from "react-redux";
import type { RootState } from "../types/storeType";

export const Navbar = () => {
  const notas = useSelector(
    (state: RootState) => state.notasReducer.notasList
  );

  const totalNotas = notas.length;
  const ultimaNota = notas[notas.length - 1];

  return (
    <nav>
      <span>Total de notas: {totalNotas}</span>
      <span>
        Ultima nota:{" "}
        {ultimaNota ? ultimaNota.titulo : "ninguna"}
      </span>
    </nav>
  );
};
