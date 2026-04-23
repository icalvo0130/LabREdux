export type NotaType = {
  id: number;
  titulo: string;
  descripcion: string;
};

export type NotasSliceType = {
  notasList: NotaType[];
};
