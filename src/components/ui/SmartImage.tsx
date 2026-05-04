import { useState, type ImgHTMLAttributes } from 'react'

type SmartImageProps = ImgHTMLAttributes<HTMLImageElement> & {
  src: string
  alt: string
  fallbackSeed?: string
  fallbackWidth?: number
  fallbackHeight?: number
}

const slug = (s: string) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')

export function SmartImage({
  src,
  alt,
  fallbackSeed,
  fallbackWidth = 1600,
  fallbackHeight = 1200,
  onError,
  ...rest
}: SmartImageProps) {
  const seed = fallbackSeed ?? slug(alt) ?? 'gardulla'
  const fallback = `https://picsum.photos/seed/${seed}/${fallbackWidth}/${fallbackHeight}`

  const [currentSrc, setCurrentSrc] = useState(src)

  return (
    <img
      {...rest}
      src={currentSrc}
      alt={alt}
      onError={(e) => {
        if (currentSrc !== fallback) {
          setCurrentSrc(fallback)
        }
        onError?.(e)
      }}
    />
  )
}
