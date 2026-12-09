import Link from "next/link";
import SubTitle from "@/src/components/ui/SubTitle";
 interface Props {
    subtitle: string
    path: string
        className?: string
 }

export default function SectionHeader({subtitle, path, className} : Props) {
  return (
        <div className="flex flex-row items-center justify-between">
          <SubTitle className="w-fit font-semibold uppercase tracking-wide px-6 py-1 bg-breaking-600 text-white rounded-xl mb-4">{subtitle}</SubTitle>
          <Link href={`/${path}`} className={`text-xl  md:text-2xl underline font-semibold hover:text-breaking-600 ${className}`}>ver mas</Link>
        </div>
  )
}
