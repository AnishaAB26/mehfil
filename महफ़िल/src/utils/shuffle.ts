/**
 * Playlist Shuffle Utilities (Fisher-Yates)
 */

export function createShuffledIndices(length: number, startingIndex?: number): number[] {
  if (length <= 1) return [0];

  const indices = Array.from({ length }, (_, i) => i);

  // If a startingIndex is specified, separate it
  let remaining = indices;
  if (startingIndex !== undefined && startingIndex >= 0 && startingIndex < length) {
    remaining = indices.filter((i) => i !== startingIndex);
  }

  // Fisher-Yates shuffle
  for (let i = remaining.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [remaining[i], remaining[j]] = [remaining[j], remaining[i]];
  }

  if (startingIndex !== undefined && startingIndex >= 0 && startingIndex < length) {
    return [startingIndex, ...remaining];
  }

  return remaining;
}
