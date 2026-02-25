import Image from "next/image"
import { ImageIcon } from "lucide-react"

interface ImagePlaceholderProps {
  caption: string
  aspectRatio?: "video" | "square" | "wide"
  className?: string
  src?: string
  alt?: string
}

export function ImagePlaceholder({
  caption,
  aspectRatio = "video",
  className = "",
  src,
  alt,
}: ImagePlaceholderProps) {
  const aspectClass = {
    video: "aspect-video",
    square: "aspect-square",
    wide: "aspect-[21/9]",
  }[aspectRatio]

  return (
    <figure className={className}>
      {src ? (
        <div className={`${aspectClass} relative w-full overflow-hidden rounded-sm border border-border`}>
          <Image src={src} alt={alt ?? caption} fill className="object-cover motion-image" sizes="(max-width: 768px) 100vw, 50vw" />
        </div>
      ) : (
        <div
          className={`${aspectClass} w-full rounded-sm bg-muted border-2 border-dashed border-border flex flex-col items-center justify-center gap-3 text-muted-foreground`}
        >
          <ImageIcon className="w-10 h-10 opacity-40" />
          <span className="text-sm opacity-60">Thêm hình ảnh tại đây</span>
        </div>
      )}
      <figcaption className="mt-2 text-center text-sm text-muted-foreground italic">{caption}</figcaption>
    </figure>
  )
}
