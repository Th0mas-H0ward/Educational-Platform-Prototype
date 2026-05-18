export default function formatCreationDate(date: string | null) {
  if (!date) {
    return 'N/A';
  }

  const [month, day, year] = date.split('/');

  return `${month}.${day}.${year}`;
}