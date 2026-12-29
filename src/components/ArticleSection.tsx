import type { PostSection } from '../redux/slices/blogSlice'
import RichText from './RichText'
function renderBlock(block: string, index: number) {
  if (block.startsWith('### ')) {
    return (
      <h3 key={index} className="font-bold">
        {block.slice(4)}
      </h3>
    )
  }

  if (block.startsWith('## ')) {
    return (
      <h2 key={index} className="text-lg font-bold">
        {block.slice(3)}
      </h2>
    )
  }

  if (block.startsWith('- ')) {
    return (
      <ul key={index} className="list-disc pl-6">
        {block.split('\n').map((item) => (
          <li key={item}>
            <RichText text={item.slice(2)} />
          </li>
        ))}
      </ul>
    )
  }

  if (block.startsWith('> ')) {
    return (
      <p key={index} className="mx-auto max-w-[520px] text-center font-semibold">
        {block.slice(2)}
      </p>
    )
  }

  return (
    <p key={index}>
      <RichText text={block} />
    </p>
  )
}

export default function ArticleSection({ heading, image, caption, content }: PostSection) {
  return (
    <section className="flex flex-col gap-3">
      {heading && <h2 className="text-lg font-bold">{heading}</h2>}

      {content.split('\n\n').map(renderBlock)}

      {image && (
        <figure>
          <img src={image} alt={caption ?? heading ?? ''} className="w-full" />
          {caption && <figcaption className="mx-auto mt-3 max-w-[560px] text-center">{caption}</figcaption>}
        </figure>
      )}
    </section>
  )
}