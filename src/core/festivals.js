const festivalCalendar = {
  2026: [
    { id: 'holi', name: 'Holi', start: '2026-03-03', end: '2026-03-05' },
    { id: 'eid', name: 'Eid', start: '2026-03-20', end: '2026-03-22' },
    { id: 'eid', name: 'Eid al-Adha', start: '2026-05-26', end: '2026-05-28' },
    { id: 'onam', name: 'Onam', start: '2026-08-17', end: '2026-08-27' },
    { id: 'diwali', name: 'Diwali', start: '2026-11-06', end: '2026-11-10' },
    { id: 'christmas', name: 'Christmas', start: '2026-12-20', end: '2026-12-26' },
  ],
  2027: [
    { id: 'eid', name: 'Eid', start: '2027-03-09', end: '2027-03-11' },
    { id: 'holi', name: 'Holi', start: '2027-03-22', end: '2027-03-24' },
    { id: 'eid', name: 'Eid al-Adha', start: '2027-05-16', end: '2027-05-18' },
    { id: 'onam', name: 'Onam', start: '2027-09-03', end: '2027-09-13' },
    { id: 'diwali', name: 'Diwali', start: '2027-10-27', end: '2027-10-31' },
    { id: 'christmas', name: 'Christmas', start: '2027-12-20', end: '2027-12-26' },
  ],
};

export function getIndianFestival(date = new Date()) {
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Kolkata',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).formatToParts(date);
  const part = (type) => parts.find((item) => item.type === type)?.value;
  const today = `${part('year')}-${part('month')}-${part('day')}`;
  const festival = festivalCalendar[Number(part('year'))]?.find(
    (item) => today >= item.start && today <= item.end,
  );
  if (festival) return festival;

  if (today.slice(5) >= '12-20' && today.slice(5) <= '12-26') {
    return { id: 'christmas', name: 'Christmas' };
  }
  return null;
}
