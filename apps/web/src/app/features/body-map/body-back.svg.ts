import type { RegionGeometry } from './body-regions';

export const BACK_REGIONS: readonly RegionGeometry[] = [
  { id: 'trapecio', paths: ['M76 37 L83 33 L90 37 L104 53 L92 67 L83 89 L74 67 L62 53 Z'] },
  { id: 'hombros-posteriores', paths: ['M47 54 Q51 45 63 47 L72 54 L65 68 L52 70 Z', 'M119 54 Q115 45 103 47 L94 54 L101 68 L114 70 Z'] },
  { id: 'dorsales', paths: ['M63 68 L77 70 L82 91 L74 112 L61 103 Z', 'M103 68 L89 70 L84 91 L92 112 L105 103 Z'] },
  { id: 'triceps', paths: ['M48 69 L59 69 L55 94 L45 93 Z', 'M118 69 L107 69 L111 94 L121 93 Z'] },
  { id: 'lumbares', paths: ['M74 106 L83 94 L92 106 L96 122 L70 122 Z'] },
  { id: 'gluteos', paths: ['M59 122 Q70 118 82 125 L82 143 L60 146 Z', 'M107 122 Q96 118 84 125 L84 143 L106 146 Z'] },
  { id: 'isquiotibiales', paths: ['M61 145 L81 145 L78 181 L65 185 L59 168 Z', 'M105 145 L85 145 L88 181 L101 185 L107 168 Z'] },
  { id: 'gemelos', paths: ['M64 186 L77 186 L76 215 L69 225 L63 215 Z', 'M102 186 L89 186 L90 215 L97 225 L103 215 Z'] }
];
