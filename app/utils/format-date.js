export function formatDateBR(input) {
  const date = new Date(input);
  const day = date.getDate();
  const month = date.getMonth();
  const year = date.getFullYear();

  return `${day}/${month}/${year}`;
}
