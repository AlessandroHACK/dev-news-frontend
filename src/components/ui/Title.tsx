interface Props {
    children: React.ReactNode;
    className?: string;
}

export default function Title({ children, className }: Props) {
    return (
        <h1 className={`text-2xl md:text-4xl font-bold uppercase ${className ?? ""}`}>
            {children}
        </h1>
    )
}
