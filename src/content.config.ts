import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const imagen = z.object({ src: z.string(), alt: z.string(), pie: z.string().default(''), w: z.number(), h: z.number() });

const comun = {
  titulo: z.string(),
  slug: z.string(),
  lugar: z.string(),
  anio: z.number(),
  anios: z.string().default(''),
  tipo: z.enum(['patrimonio', 'urbanismo', 'obra-nueva', 'rehabilitacion', 'tecnico']),
  fase: z.string().default(''),
  promotor: z.string().default(''),
  autores: z.array(z.string()).default([]),
  colaboradores: z.array(z.string()).default([]),
  premios: z.array(z.string()).default([]),
  proteccion: z.string().default(''),
  resumen: z.string(),
  datos: z.array(z.tuple([z.string(), z.string()])).default([]),
  credito: z.string().default(''),
  destacado: z.boolean().default(false),
  orden: z.number().default(50),
  breve: z.boolean().default(false),
  orbitas: z.array(z.string()).default([]),
  relacionados: z.array(z.string()).default([]),
  portada: z.string().default(''),
  portada_alt: z.string().default(''),
  fotos: z.array(imagen).default([]),
  planos: z.array(imagen).default([]),
};

const proyectos = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/proyectos' }),
  schema: z.object(comun),
});

const concursos = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/concursos' }),
  schema: z.object({ ...comun, convocante: z.string().default(''), resultado: z.string().default('presentado') }),
});

export const collections = { proyectos, concursos };
