// Outils partagés pour lire et présenter les contenus.

/** Ne garde que les éléments marqués « oui » dans le registre. */
export function publics<T extends { data: { affichage: string } }>(items: T[]): T[] {
  return items.filter((item) => item.data.affichage === 'oui');
}

const moisAnnee = new Intl.DateTimeFormat('fr-FR', { month: 'short', year: 'numeric' });
const jourMoisAnnee = new Intl.DateTimeFormat('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' });

/** Formate une date AAAA, AAAA-MM ou AAAA-MM-JJ en français. */
export function formaterDate(valeur?: string): string {
  if (!valeur) return '';
  const [a, m, j] = valeur.split('-').map(Number);
  if (!m) return String(a);
  if (!j) return moisAnnee.format(new Date(a, m - 1, 1));
  return jourMoisAnnee.format(new Date(a, m - 1, j));
}

/** Formate une période : « mai 2024 – oct. 2024 », « 2026 – en cours », « 17 novembre 2026 ». */
export function formaterPeriode(debut?: string, fin?: string, enCours = false): string {
  const d = formaterDate(debut);
  const f = enCours ? 'en cours' : formaterDate(fin);
  if (d && f && d !== f) return `${d} – ${f}`;
  return d || f;
}

/** Clé de tri : la date la plus récente d'abord. */
export function cleDeTri(debut?: string, fin?: string): string {
  return fin ?? debut ?? '0000';
}
