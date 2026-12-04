export interface TimelineGroup<T> {
  key: string;
  monogram: string;
  items: T[];
}

/** Extracts up to 3 initials from the primary name (before any comma). */
export function getMonogram(name: string): string {
  const primary = name.split(',')[0].trim();
  const words = primary.split(/\s+/).filter(Boolean);
  return words.slice(0, 3).map((w) => w[0].toUpperCase()).join('');
}

/** Groups items sequentially by a string key while preserving order. */
export function groupTimelineItems<T>(
  items: T[],
  getKey: (item: T) => string,
): TimelineGroup<T>[] {
  const groups: TimelineGroup<T>[] = [];
  for (const item of items) {
    const key = getKey(item);
    const existing = groups.find((g) => g.key === key);
    if (existing) {
      existing.items.push(item);
    } else {
      groups.push({ key, monogram: getMonogram(key), items: [item] });
    }
  }
  return groups;
}
