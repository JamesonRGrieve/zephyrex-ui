// SPDX-License-Identifier: AGPL-3.0-or-later
// Offline sample media for the vendored Aceternity stories and tests. Ours, not vendored.

const COLORS = ['#7c3aed', '#ec4899', '#f59e0b', '#10b981', '#0ea5e9', '#ef4444'];

/** A flat-colour SVG data URI, so stories render without network access. */
export const sampleImage = (index: number, label = ''): string =>
  'data:image/svg+xml;utf8,' +
  encodeURIComponent(
    `<svg xmlns='http://www.w3.org/2000/svg' width='600' height='400'><rect width='600' height='400' fill='${COLORS[index % COLORS.length] ?? '#7c3aed'}'/><text x='300' y='210' font-size='40' text-anchor='middle' fill='white' font-family='sans-serif'>${label}</text></svg>`,
  );

export const SAMPLE_IMAGES: string[] = COLORS.map((_, i) => sampleImage(i, `Image ${i + 1}`));

export const SAMPLE_PEOPLE = [
  { id: 1, name: 'Jordan Lee', designation: 'Designer', image: sampleImage(0, 'JL') },
  { id: 2, name: 'Sam Rivera', designation: 'Engineer', image: sampleImage(1, 'SR') },
  { id: 3, name: 'Alex Chen', designation: 'Product', image: sampleImage(2, 'AC') },
];
