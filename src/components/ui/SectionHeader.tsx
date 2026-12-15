import Link from "next/link";
import { IoArrowForward } from "react-icons/io5";
import SubTitle from "@/src/components/ui/SubTitle";

interface Props {
  subtitle: string
  path: string
  className?: string
}

export default function SectionHeader({ subtitle, path, className = "" }: Props) {
  return (
    <div className="mb-4 flex flex-row items-center justify-between gap-4">
      <SubTitle className="w-fit rounded-xl bg-breaking-600 px-6 py-1 font-semibold tracking-wide text-white">{subtitle}</SubTitle>
      <Link
        href={`/${path}`}
        aria-label={`Ver más de ${subtitle}`}
        className={`group flex items-center gap-1 font-semibold underline-offset-4 hover:underline md:text-lg ${className}`}
      >
        Ver más
        <IoArrowForward aria-hidden="true" className="transition-transform group-hover:translate-x-1" />
      </Link>
    </div>
  )
}
