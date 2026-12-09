export const TIPOS: Record<string, string> = {
  patrimonio: 'Patrimonio',
  urbanismo: 'Urbanismo',
  'obra-nueva': 'Obra nueva',
  rehabilitacion: 'Rehabilitación',
  tecnico: 'Técnico',
};
export const media = (src: string) => src.replace(/\.webp$/, '-m.webp');
export const ordenar = <T extends { data: { orden: number; anio: number } }>(l: T[]) =>
  [...l].sort((a, b) => a.data.orden - b.data.orden || b.data.anio - a.data.anio);
