import Link from "next/link"

interface TextLogoProps {
  className?: string
  size?: "sm" | "md" | "lg"
}

export function TextLogo({ className = "", size = "md" }: TextLogoProps) {
  const sizes = {
    sm: "text-xl",
    md: "text-2xl",
    lg: "text-3xl",
  }

  const textSize = sizes[size]

  return (
    <Link href="/" className={`inline-block ${className}`}>
      <div className={`${textSize} font-bold text-sky-500`}>
        <span className="bg-sky-500 bg-opacity-10 px-3 py-1 rounded-md border border-sky-500">BARZAQ</span>
      </div>
    </Link>
  )
}
