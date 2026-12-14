import type { ScreenshotMeta } from '../../data/app'

/** Renders a real Spryzo app screenshot. Kept under the old name for the gallery/lightbox. */
export function ScreenshotArt({ shot }: { shot: ScreenshotMeta }) {
  return (
    <img
      src={shot.src}
      alt={shot.alt}
      loading="lazy"
      decoding="async"
      draggable={false}
      className="h-full w-full select-none object-cover object-top"
    />
  )
}
