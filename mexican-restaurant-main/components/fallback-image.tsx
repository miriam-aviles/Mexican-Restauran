"use client"

import { useState } from "react"

interface FallbackImageProps {
  primarySrc: string
  fallbackSrc: string
  alt: string
  className?: string
}

export function FallbackImage({ primarySrc, fallbackSrc, alt, className }: FallbackImageProps) {
  const [imgSrc, setImgSrc] = useState(primarySrc)
  const [hasError, setHasError] = useState(false)

  return (
    <img
      src={imgSrc || "/placeholder.svg"}
      alt={alt}
      className={className}
      onError={() => {
        if (!hasError) {
          setImgSrc(fallbackSrc)
          setHasError(true)
        }
      }}
    />
  )
}
