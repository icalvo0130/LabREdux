import { createSlice } from "@reduxjs/toolkit";
import type { NotasSliceType, NotaType } from "../../types/notaSliceType";

const initialState: NotasSliceType = {
  notasList: [],
};

const NotasSlice = createSlice({
  name: "notas",
  initialState,
  reducers: {
    addNota: (state, action: { payload: NotaType }) => {
      state.notasList.push(action.payload);
    },
    deleteNota: (state, action: { payload: number }) => {
      state.notasList = state.notasList.filter(
        (nota) => nota.id !== action.payload
      );
    },
  },
});

export const { addNota, deleteNota } = NotasSlice.actions;
export default NotasSlice.reducer;
