type Props = {
  id?: string;
  className?: string; // clases de la section (bg, padding vertical)
  innerClassName?: string; // clases del contenedor interno
  children: React.ReactNode;
};

export default function Section({ id, className = "", innerClassName = "", children }: Props) {
  return (
    // La section ocupa todo el ancho para poder cambiar el bg
    <section id={id} className={`w-full ${className}`}>
      <div className={`container-page ${innerClassName}`}>{children}</div>
    </section>
  );
}