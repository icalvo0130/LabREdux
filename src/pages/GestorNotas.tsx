import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addNota, deleteNota } from "../store/slices/NotasSlice";
import type { RootState } from "../types/storeType";

export const GestorNotas = () => {
  const [titulo, setTitulo] = useState<string>("");
  const [descripcion, setDescripcion] = useState<string>("");

  const dispatch = useDispatch();
  const notas = useSelector(
    (state: RootState) => state.notasReducer.notasList
  );

  const handleAgregar = (e: any) => {
    e.preventDefault();
    if (!titulo.trim()) return;
    dispatch(
      addNota({
        id: Date.now(),
        titulo,
        descripcion,
      })
    );
    setTitulo("");
    setDescripcion("");
  };

  return (
    <>
      <form>
        <input
          type="text"
          placeholder="Titulo"
          value={titulo}
          onChange={(e) => setTitulo(e.target.value)}
        />
        <input
          type="text"
          placeholder="Descripcion"
          value={descripcion}
          onChange={(e) => setDescripcion(e.target.value)}
        />
        <button onClick={(e) => handleAgregar(e)}>Agregar nota</button>
      </form>

      <section>
        {notas.map((nota) => (
          <div key={nota.id}>
            <h3>{nota.titulo}</h3>
            <p>{nota.descripcion}</p>
            <button onClick={() => dispatch(deleteNota(nota.id))}>
              Eliminar
            </button>
          </div>
        ))}
      </section>
    </>
  );
};
