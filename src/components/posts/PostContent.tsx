interface Props {
  content: string
}


export default function PostContent({ content }: Props) {
  return (
    <div dangerouslySetInnerHTML={{ __html: content }} className="prose prose-lg prose-devnews max-w-none flow-root">

    </div>
  )
}
