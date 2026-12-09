interface Props {
    children: React.ReactNode;
    className?: string;
}

export default function SubTitle({ children, className }: Props) {
    return (
        <h2 className={`text-xl  md:text-2xl text-black  font-bold uppercase ${className}`}>
            {children}
        </h2>
    )
}
