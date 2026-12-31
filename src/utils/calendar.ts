import type { WeddingConfig } from '../data/wedding';

function toIcsUtc(date: Date): string {
  return date.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}Z$/, 'Z');
}

function escapeIcsText(value: string): string {
  return value.replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\n/g, '\\n');
}

export function downloadWeddingCalendar(data: WeddingConfig): void {
  const start = new Date(data.date.iso);
  if (Number.isNaN(start.getTime())) return;

  const end = new Date(start.getTime() + data.date.durationHours * 3_600_000);
  const hasPartnerOne = Boolean(data.partnerOne.firstName.trim());
  const displayNames = hasPartnerOne
    ? `${data.partnerOne.firstName} & ${data.partnerTwo.firstName}`
    : data.partnerTwo.firstName;
  const fullNames = data.partnerOne.fullName.trim()
    ? `${data.partnerOne.fullName} & ${data.partnerTwo.fullName}`
    : data.partnerTwo.fullName;
  const title = `Engagement of ${displayNames}`;
  const description = [
    fullNames,
    data.requestLine,
    '',
    data.venue.subline,
  ].join('\n');

  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Invitation Template//Engagement Suite//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    `UID:${start.getTime()}@invitation-card.local`,
    `DTSTAMP:${toIcsUtc(new Date())}`,
    `DTSTART:${toIcsUtc(start)}`,
    `DTEND:${toIcsUtc(end)}`,
    `SUMMARY:${escapeIcsText(title)}`,
    `DESCRIPTION:${escapeIcsText(description)}`,
    `LOCATION:${escapeIcsText(data.venue.fullAddress)}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ];

  const blob = new Blob([lines.join('\r\n')], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  const filenamePrefix = hasPartnerOne
    ? `${data.partnerOne.firstName}-${data.partnerTwo.firstName}`
    : data.partnerTwo.firstName.replace(/\s+/g, '-');
  anchor.download = `${filenamePrefix}-Engagement.ics`.toLowerCase();
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  URL.revokeObjectURL(url);
}
