interface RichTextProps {
  text: string
}


export default function RichText({ text }: RichTextProps) {
  const parts = text.split(/(\*\*.+?\*\*|\[.+?\]\(.+?\))/)

  return parts.map((part, index) => {
    if (part.startsWith('**')) {
      return <strong key={index}>{part.slice(2, -2)}</strong>
    }

    const link = part.match(/^\[(.+?)\]\((.+?)\)$/)
    if (link) {
      return (
        <a key={index} href={link[2]} target="_blank" rel="noreferrer" className="underline underline-offset-2">
          {link[1]}
        </a>
      )
    }

    return part
  })
}