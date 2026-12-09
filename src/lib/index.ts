// Fecha en formato largo: "7 de diciembre de 2026".
export function dateFormat(date: string) {
  return new Intl.DateTimeFormat("es-MX", { dateStyle: "long" }).format(
    new Date(date)
  );
}