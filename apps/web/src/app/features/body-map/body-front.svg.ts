import type { RegionGeometry } from './body-regions';

export const FRONT_REGIONS: readonly RegionGeometry[] = [
  { id: 'hombros', paths: ['M38 52 Q41 42 54 44 L62 51 L54 65 L42 66 Z', 'M114 52 Q111 42 98 44 L90 51 L98 65 L110 66 Z'] },
  { id: 'pecho', paths: ['M54 57 Q63 51 74 54 L74 82 Q63 85 54 78 Z', 'M98 57 Q89 51 78 54 L78 82 Q89 85 98 78 Z'] },
  { id: 'biceps', paths: ['M40 65 L50 66 L45 91 L34 91 Z', 'M112 65 L102 66 L107 91 L118 91 Z'] },
  { id: 'abdominales', paths: ['M65 84 L87 84 L87 121 L65 121 Z'] },
  { id: 'oblicuos', paths: ['M54 82 L64 85 L64 119 L55 124 Z', 'M98 82 L88 85 L88 119 L97 124 Z'] },
  { id: 'antebrazos', paths: ['M33 92 L44 94 L27 127 L19 123 Z', 'M119 92 L108 94 L125 127 L133 123 Z'] },
  { id: 'cuadriceps', paths: ['M53 127 L72 131 L68 173 L59 184 L51 164 Z', 'M99 127 L80 131 L84 173 L93 184 L101 164 Z'] },
  { id: 'aductores', paths: ['M70 133 L76 139 L71 172 L67 176 Z', 'M82 133 L76 139 L81 172 L85 176 Z'] },
  { id: 'tibiales', paths: ['M56 185 L66 185 L65 224 L59 227 Z', 'M96 185 L86 185 L87 224 L93 227 Z'] }
];
