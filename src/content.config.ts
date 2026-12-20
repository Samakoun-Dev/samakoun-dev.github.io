// Collections de contenu du portfolio.
// Chaque fichier de src/data/ correspond à une rubrique du registre de contenu.
//
// Deux champs sont INTERNES et ne sont jamais affichés sur le site :
//   - statut    : document | confirme | a-preciser  (sur quoi repose l'information)
//   - affichage : oui | non | a-decider             (seuls les « oui » sont publiés)
import { defineCollection } from 'astro:content';
import { file } from 'astro/loaders';
import { z } from 'astro/zod';

const statut = z.enum(['document', 'confirme', 'a-preciser']);
const affichage = z.enum(['oui', 'non', 'a-decider']);
// Dates au format AAAA, AAAA-MM ou AAAA-MM-JJ
const date = z.string().regex(/^\d{4}(-\d{2}){0,2}$/);

const experiences = defineCollection({
  loader: file('src/data/experiences.json'),
  schema: z.object({
    poste: z.string(),
    type: z.enum(['emploi', 'stage', 'mission', 'independant']),
    categorie: z.enum(['informatique', 'autres', 'complementaire']),
    organisme: z.string(),
    lieu: z.string(),
    debut: date,
    fin: date.optional(),
    missions: z.array(z.string()).default([]),
    statut,
    affichage,
  }),
});

const formations = defineCollection({
  loader: file('src/data/formations.json'),
  schema: z.object({
    intitule: z.string(),
    etablissement: z.string(),
    lieu: z.string(),
    debut: date.optional(),
    fin: date.optional(),
    enCours: z.boolean().default(false),
    detail: z.string().optional(),
    statut,
    affichage,
  }),
});

const certifications = defineCollection({
  loader: file('src/data/certifications.json'),
  schema: z.object({
    titre: z.string(),
    type: z.enum(['diplome', 'certification', 'formation']),
    organisme: z.string(),
    date: date.optional(),
    description: z.string().optional(),
    statut,
    affichage,
  }),
});

const projets = defineCollection({
  loader: file('src/data/projets.json'),
  schema: z.object({
    titre: z.string(),
    cadre: z.string(),
    debut: date.optional(),
    fin: date.optional(),
    resume: z.string(),
    technologies: z.array(z.string()).default([]),
    lien: z.string().url().optional(),
    vedette: z.boolean().default(false),
    etude: z.boolean().default(false),
    ordre: z.number(),
    statut,
    affichage,
  }),
});

const competences = defineCollection({
  loader: file('src/data/competences.json'),
  schema: z.object({
    domaine: z.string(),
    pratique: z.array(z.string()).default([]),
    acquisition: z.array(z.string()).default([]),
    note: z.string().optional(),
    ordre: z.number(),
    affichage,
  }),
});

export const collections = { experiences, formations, certifications, projets, competences };
