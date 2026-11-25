import { MAP_GROUPS } from './groups.generated';

export interface RegionGeometry {
  id: string;
  paths: readonly string[];
  hitAreas?: readonly { x: number; y: number; width: number; height: number }[];
}

export interface BodyRegion extends RegionGeometry {
  group: typeof MAP_GROUPS[number];
}

export function resolveRegions(regions: readonly RegionGeometry[]): readonly BodyRegion[] {
  return regions.map(region => {
    const group = MAP_GROUPS.find(item => item.svgRegionId === region.id);
    if (!group) {
      throw new Error(`No existe un grupo para la región SVG "${region.id}".`);
    }
    return { ...region, group };
  });
}
