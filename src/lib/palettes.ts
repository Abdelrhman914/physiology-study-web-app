export type PaletteId = 'field' | 'sage' | 'terracotta' | 'teal' | 'plum' | 'ochre';

export interface PaletteMeta {
  id: PaletteId;
  name: string;
  subtitle: string;
  swatches: [string, string, string, string]; // page, sidebar, primary, accent(selected)
  sample: string;
}

export const PALETTES: PaletteMeta[] = [
  { id: 'field', name: 'Field Guide', subtitle: 'Warm paper & deep forest — the original plate', swatches: ['#F8F9F4', '#203C31', '#2D513C', '#DCE7C6'], sample: 'The default atlas reading experience.' },
  { id: 'sage', name: 'Sage Herbarium', subtitle: 'Pressed leaves & moss parchment', swatches: ['#F4F6EC', '#264734', '#2E5240', '#E0E9CB'], sample: 'A cooler, fresher herbarium page.' },
  { id: 'terracotta', name: 'Terracotta Sundial', subtitle: 'Desert field notes in baked clay', swatches: ['#FAF5EF', '#3F2B23', '#503527', '#EFDFC6'], sample: 'Warm, sunlit manual for late study.' },
  { id: 'teal', name: 'Shelf of Teal', subtitle: 'Deep marine reference binding', swatches: ['#F2F6F5', '#173B3E', '#1F4E4E', '#D3E6DE'], sample: 'A cooler, nautical library mood.' },
  { id: 'plum', name: 'Plum Archive', subtitle: 'Archival buckram with dusty plum', swatches: ['#F7F4F1', '#392A35', '#46303F', '#E4D5DA'], sample: 'For late-night revision in deep wine.' },
  { id: 'ochre', name: 'Ink & Ochre', subtitle: 'Blue-black ink with ochre margins', swatches: ['#F6F6EF', '#1E2A38', '#233047', '#E4E1C4'], sample: 'Nautical chart meets antique atlas.' },
];
