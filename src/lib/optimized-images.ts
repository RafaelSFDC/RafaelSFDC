import type { ImageMetadata } from "astro";
import { getImage } from "astro:assets";

export interface OptimizedImageData {
  src: string;
  srcSet: string;
  width: number;
  height: number;
}

export type OptimizedImageMap = Record<string, OptimizedImageData>;

const assetModules = import.meta.glob<{ default: ImageMetadata }>(
  "/src/assets/*.webp",
  { eager: true }
);

/**
 * Generates responsive WebP image variants via Astro's built-in `astro:assets`
 * keyed by the original public path (e.g. `"/alucamp-maquinas.webp"`).
 */
export async function getOptimizedImageMap(): Promise<OptimizedImageMap> {
  const entries = await Promise.all(
    Object.entries(assetModules).map(async ([filePath, mod]) => {
      const fileName = filePath.split("/").pop() ?? "";
      const publicKey = `/${fileName}`;
      const result = await getImage({
        src: mod.default,
        widths: [400, 640, 960],
        format: "webp",
        quality: 82,
      });

      return [
        publicKey,
        {
          src: result.src,
          srcSet: result.srcSet.attribute,
          width: mod.default.width,
          height: mod.default.height,
        },
      ] as const;
    })
  );

  return Object.fromEntries(entries);
}
