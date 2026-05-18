export default function getCourseDuration(duration: number) {
  if (duration < 0) return '00:00 hours';

  const HOURS = Math.floor(duration / 60);
  const MINUTES = duration % 60;

  return ( (HOURS < 10 ? '0' : "") + HOURS + ':' + (MINUTES < 10 ? '0' : '') + MINUTES + (HOURS === 1 ? ' hour' : ' hours'));
}