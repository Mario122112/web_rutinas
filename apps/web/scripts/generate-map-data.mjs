import { writeFile } from 'node:fs/promises';
import { GROUPS } from '@pagina-fitness/exercise-data';

const groups = GROUPS.map(({ name, slug, view, svgRegionId }) => ({ name, slug, view, svgRegionId }));
const content = `// Generado desde @pagina-fitness/exercise-data; no editar a mano.\nexport const MAP_GROUPS = ${JSON.stringify(groups, null, 2)} as const;\n`;
await writeFile(new URL('../src/app/features/body-map/groups.generated.ts', import.meta.url), content);
