import { images, imageSrc, imageSrcSet } from '@/data/images';
import { cx } from '@/utils';

interface Props { image: string; sizes?: string; className?: string; eager?: boolean; alt?: string }

/** Responsive, lazy-loaded photograph. The parent sets the aspect ratio. */
export function Picture({ image, sizes = '100vw', className, eager, alt }: Props) {
  const meta = images[image];
  return (
    <img
      src={imageSrc(image)} srcSet={imageSrcSet(image)} sizes={sizes}
      alt={alt ?? meta?.alt ?? ''} loading={eager ? 'eager' : 'lazy'} decoding="async" fetchPriority={eager ? 'high' : undefined}
      style={{ objectPosition: meta?.position }} className={cx('h-full w-full object-cover', className)}
    />
  );
}
