/**
 * Columna de una tabla dibujada en el PDF.
 */
export interface Columna {
  titulo: string;
  ancho: number;
  alinear?: 'left' | 'center' | 'right';
}

/**
 * Color en formato RGB, tal como lo espera jsPDF.
 */
export type Color = [number, number, number];
