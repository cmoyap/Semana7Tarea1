/**
 * Formatea un valor monetario con dos decimales.
 * Ejemplo: 796.65 => "$796.65"
 */
export function formatearDinero(valor: string | number | null | undefined): string {
  return '$' + Number(valor ?? 0).toFixed(2);
}

/**
 * Convierte una fecha ISO (AAAA-MM-DD...) al formato DD/MM/AAAA.
 * Ejemplo: "2026-12-08" => "08/12/2026"
 */
export function formatearFecha(valor: string): string {
  const [anio, mes, dia] = valor.substring(0, 10).split('-');
  return `${dia}/${mes}/${anio}`;
}
