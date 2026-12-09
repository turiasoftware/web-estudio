// Concursos, premios y trayectoria. Fuente: PROYECTOS.md, RECOPILATORIO.md y la web antigua.
export const CONCURSOS: [string, string, string, string?][] = [
  ['2026', 'Edificio municipal de La Yesa', 'En curso'],
  ['2020', 'Renovación de la plaza de la Marquesa, Teruel', 'Presentado', '#plaza-marquesa'],
  ['2019', 'Acceso mecánico del barrio del Carmen, Teruel', 'Resultado por confirmar'],
  ['2018', 'Tinglados 2, 4 y 5 de la Marina de València (Consorcio Valencia 2007)', 'Lote 1 ganado, en UTE; Tinglado 2 construido en 2020'],
  ['2017', 'Casa del Relojero, València', 'Presentado', '#casa-relojero'],
  ['2010', '9 viviendas protegidas, Alcalá de la Selva (Suelo y Vivienda de Aragón)', 'Presentado', '#viviendas-alcala'],
  ['2009', 'Edificio de la Encomienda, hotel en Cieza (Murcia)', 'Presentado', '#encomienda-cieza'],
  ['2009', 'Ascensor urbano de San Julián, Teruel (Urban Teruel)', '1.er premio; construido en 2011', '/proyectos/atalaya/'],
  ['2005', 'Plaza del Torico y su entorno, Teruel, lema «Agua va» (Urban Teruel)', 'Presentado', '#plaza-torico'],
  ['2003', 'Plaza de San Juan, Teruel (Urban Teruel)', 'Presentado'],
  ['2001 · 2007', 'Adaptación y revisión del PGOU de Teruel', 'Presentado'],
  ['2000', 'Restauración de la Casa Grande de Allepuz (DGA)', 'Ganado', '/proyectos/casa-grande-allepuz/'],
  ['1998', 'Antiguo cuartel «Carmelitas», sede del Gobierno de Aragón', 'Presentado'],
  ['1997', 'Plan Director de la Catedral de Teruel', 'Ganado; redactado en 1999', '/proyectos/catedral-teruel/'],
  ['1995', 'Centro de salud de Calaceite', 'Presentado'],
  ['1993', 'Centro parroquial de Santa Emerenciana, Teruel', 'Presentado'],
  ['1992', 'Centro social de Ibercaja, Zaragoza', 'Presentado'],
  ['1992', 'Sede de la Cámara de Comercio de Teruel', 'Presentado'],
  ['1992', 'Viviendas públicas en La Fuenfresca, Teruel', 'Presentado'],
  ['1988', 'Ordenación de la plaza de los Amantes, Teruel', 'Accésit'],
];
export const PREMIOS: [string, string, string, string?][] = [
  ['2017', 'Accésit, Premio García Mercadal (XXXII edición)', 'Catedral de Teruel, fachadas y cubiertas', '/proyectos/catedral-teruel/'],
  ['2004', 'Mención, Premio Gobierno de Aragón a la Rehabilitación', 'Iglesia de la Merced, Teruel'],
  ['2003', 'Mención, Premio García Mercadal (XVIII edición)', 'Ermita de la Virgen del Águila, Villalba Alta', '/proyectos/virgen-aguila/'],
  ['2000', 'Mención, II Premio Gobierno de Aragón, Restauración de Monumentos', 'Torre del Homenaje, Villarroya de los Pinares', '/proyectos/torre-villarroya/'],
  ['1992', 'Seleccionado, Folios de Arquitectura Aragonesa, Bienal de Zaragoza', 'Instituto Ibáñez Martín, Teruel'],
];
export const PRESENTADOS = 'Presentados al Premio García Mercadal: Casa Grande de Allepuz (2007), San Martín (2011), Ascensor Atalaya (2012), edificio multiusos de Argente (2013), Lidón (2014), estación de Perales (2015) y torre de la Catedral (2022).';
export const TRAYECTORIA: [string, string][] = [
  ['1983', 'Joaquín Andrés Rubio se titula en la Escuela de Arquitectura de Valencia'],
  ['1984', 'Primer estudio en Teruel'],
  ['1985', 'Iglesia del Salvador, Villalba Alta'],
  ['1989–1992', 'Comisión Provincial de Urbanismo'],
  ['1991–1996', 'Técnico municipal de Alcalá de la Selva'],
  ['1999', 'Plan Director de la Catedral; técnico de la Mancomunidad del Altiplano'],
  ['2009–2011', 'Concurso y obra del ascensor de San Julián'],
  ['2015', 'Programa de Coordinación de Planeamiento'],
  ['2016–2021', 'Fachadas, cubiertas y torre de la Catedral'],
  ['2020', 'Tinglado 2, Marina de València'],
  ['2020–2026', 'Levantamientos 3D y mapeado de daños'],
  ['2025', 'Ascensor del Carmen, Teruel'],
];
export const SERVICIOS: { t: string; h?: string; l: string[] }[] = [
  { t: 'Patrimonio', l: ['Planes directores de monumentos', 'Proyectos de restauración y consolidación de iglesias, torres, ermitas y edificios protegidos', 'Dirección de obra en bienes catalogados y BIC', 'Estudios previos: análisis histórico, constructivo y de lesiones', 'Mapeado de daños sobre ortoimágenes de fachadas y cubiertas', 'Levantamiento gráfico con escaneo 3D'] },
  { t: 'Urbanismo y catastro', l: ['Planeamiento general y delimitaciones de suelo urbano', 'Modificaciones puntuales de planeamiento', 'Asistencia técnica a ayuntamientos y mancomunidades', 'Estudios previos de ascensores y accesos mecánicos urbanos', 'Replanteos, modificaciones catastrales y requerimientos del Catastro'] },
  { t: 'Proyecto y obra', l: ['Proyectos básicos y de ejecución, y dirección de obra', 'Vivienda unifamiliar y rehabilitación en pueblos', 'Equipamientos y edificios municipales', 'Demolición y retirada de cubiertas de fibrocemento', 'Coordinación de seguridad y salud'] },
  { t: 'Servicios técnicos', h: '/servicios/levantamientos-3d/', l: ['Levantamientos 3D: nube de puntos, ortofotos y planos de estado actual', 'Fotogrametría y levantamiento de planos para otros estudios', 'Mapeado de daños, mediciones, despiece y planos de actuación para otros estudios', 'Ortofoto y modelo digital de parcelas, caminos y fachadas', 'Medición de cubiertas desde la ortofoto', 'Certificados energéticos, también para ayudas y el IRPF', 'Maquetas impresas en 3D, también para otros estudios'] },
];

// Colaboradores habituales (Lorenzo, 4/12/2026). Oficio solo cuando consta.
export const COLABORADORES: [string, string][] = [
  ['Álvaro García Luna', 'Topografía'],
  ['Ángel Abad Melis', 'Arquitecto'],
  ['Antonio Merino Pitarch', 'Arquitecto'],
  ['Miguel Lázaro', 'Arquitecto'],
  ['José María Sanz Zaragoza', 'Arquitecto'],
  ['Javier Sanz', ''],
  ['Sergio Izquierdo', ''],
  ['Manuel Salvador Redón', 'Delineante y geómetra'],
];
