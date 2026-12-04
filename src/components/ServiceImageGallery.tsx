import { useState } from 'react';
import type { ServiceImageAsset } from '../data/servicesData';

export function ServiceImageGallery({ images }: { images: ServiceImageAsset[] }) {
  const [failedSources, setFailedSources] = useState<Set<string>>(() => new Set());
  const availableImages = images.filter(({ src }) => !failedSources.has(src));

  if (availableImages.length === 0) return null;

  return (
    <div className={`grid grid-cols-1 gap-5 ${availableImages.length > 1 ? 'md:grid-cols-2' : ''}`}>
      {availableImages.map(({ src, alt }) => (
        <figure
          key={src}
          data-stagger
          className="rounded-2xl overflow-hidden border border-[#DBE8E2] bg-[#EDF6F4] aspect-[16/10]"
        >
          <img
            src={src}
            alt={alt}
            loading="lazy"
            className="w-full h-full object-cover"
            onError={() => setFailedSources((previous) => new Set(previous).add(src))}
          />
        </figure>
      ))}
    </div>
  );
}
