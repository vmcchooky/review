type RichTextProps = {
  text: string
  className?: string
}

export function RichText({ text, className }: RichTextProps) {
  const parts = text.split(/(\*\*[^*]+\*\*|==[^=]+==)/g)

  return (
    <span className={className}>
      {parts.map((part, index) => {
        if (part.startsWith('**') && part.endsWith('**')) {
          return (
            <strong key={index} className="font-semibold text-ink">
              {part.slice(2, -2)}
            </strong>
          )
        }
        if (part.startsWith('==') && part.endsWith('==')) {
          return (
            <mark key={index} className="bg-usable px-1 text-ink">
              {part.slice(2, -2)}
            </mark>
          )
        }
        return <span key={index}>{part}</span>
      })}
    </span>
  )
}
