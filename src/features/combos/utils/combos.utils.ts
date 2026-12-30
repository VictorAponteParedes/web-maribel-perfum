import { Combo } from '@/types/product.types';

export const extractComboTags = (combos: Combo[]): string[] => {
  const uniqueTags = new Set<string>();
  for (const combo of combos) {
    for (const tag of combo.tags || []) {
      const clean = tag.trim();
      if (clean) uniqueTags.add(clean);
    }
  }
  return ['Todos', ...Array.from(uniqueTags)];
};

export const filterCombos = (
  combos: Combo[],
  selectedTag: string,
  searchQuery: string
): Combo[] => {
  const query = searchQuery.trim().toLowerCase();
  const normalizedSelectedTag = selectedTag.trim().toLowerCase();

  return combos.filter((combo) => {
    const titleNorm = (combo.title || '').toLowerCase();
    const descNorm = (combo.description || '').toLowerCase();

    const matchesTag =
      normalizedSelectedTag === 'todos' ||
      (combo.tags || []).some(
        (tag) => tag.trim().toLowerCase() === normalizedSelectedTag
      );

    if (!matchesTag) return false;
    if (!query) return true;

    return titleNorm.includes(query) || descNorm.includes(query);
  });
};
