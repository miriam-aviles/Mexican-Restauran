interface PlaceholderImageProps {
  text?: string
  className?: string
  bgColor?: string
  textColor?: string
}

export function PlaceholderImage({
  text = "Image",
  className = "w-full h-full",
  bgColor = "bg-gray-200",
  textColor = "text-gray-500",
}: PlaceholderImageProps) {
  return (
    <div className={`flex items-center justify-center ${bgColor} ${textColor} ${className}`}>
      <span className="text-sm font-medium">{text}</span>
    </div>
  )
}
