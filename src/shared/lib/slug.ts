export function slugify(text: string): string {
  return text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 50);
}

/** Id legível e único: "rifa-do-violao-k3f9a2". */
export function generateId(title: string): string {
  const suffix = Math.random().toString(36).slice(2, 8);
  return `${slugify(title) || 'item'}-${suffix}`;
}
