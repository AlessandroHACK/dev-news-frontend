interface Props {
  content: string // HTML del post (post.content.rendered)
}


export default function PostContent({ content }: Props) {
  return (
    <div dangerouslySetInnerHTML={{ __html: content }} className="prose prose-lg prose-devnews max-w-none flow-root">

    </div>
  )
}
