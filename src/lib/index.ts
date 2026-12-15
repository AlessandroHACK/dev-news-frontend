// Fecha en formato largo: "7 de diciembre de 2026".
export function dateFormat(date: string) {
  return new Intl.DateTimeFormat("es-MX", { dateStyle: "long" }).format(
    new Date(date)
  );
}



export const generatePaginationNumbers = (
  currentPage: number,
  totalPages: number
): (number | '...')[] => {
  if (totalPages <= 7) {
    return Array.from({ length: totalPages }, (_, i) => i + 1);
  }

  if (currentPage <= 3) {
    return [1, 2, 3, 4, '...', totalPages - 1, totalPages];
  }

  if (currentPage >= totalPages - 2) {
    return [1, 2, '...', totalPages - 2, totalPages - 1, totalPages];
  }

  return [1, '...', currentPage - 1, currentPage, currentPage + 1, '...', totalPages];
};