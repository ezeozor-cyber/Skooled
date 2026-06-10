import { format, formatDistanceToNow, isToday, isTomorrow, isPast } from 'date-fns';

export const cn = (...classes: (string | undefined | null | false)[]): string =>
  classes.filter(Boolean).join(' ');

export const formatCurrency = (amount: number): string =>
  `R ${amount.toLocaleString('en-ZA', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

export const formatDate = (dateStr: string): string =>
  format(new Date(dateStr), 'dd MMM yyyy');

export const formatTime = (dateStr: string): string =>
  format(new Date(dateStr), 'HH:mm');

export const formatDateTime = (dateStr: string): string =>
  format(new Date(dateStr), 'dd MMM yyyy, HH:mm');

export const timeAgo = (dateStr: string): string =>
  formatDistanceToNow(new Date(dateStr), { addSuffix: true });

export const getDueDateLabel = (dueDateStr: string): { label: string; color: string } => {
  const due = new Date(dueDateStr);
  if (isPast(due)) return { label: 'Overdue', color: 'text-brand-danger bg-red-50' };
  if (isToday(due)) return { label: 'Due today', color: 'text-orange-600 bg-orange-50' };
  if (isTomorrow(due)) return { label: 'Due tomorrow', color: 'text-brand-amber bg-amber-50' };
  return { label: `Due ${format(due, 'dd MMM')}`, color: 'text-brand-teal bg-emerald-50' };
};

export const getScoreColor = (percentage: number): string => {
  if (percentage >= 80) return 'text-brand-teal';
  if (percentage >= 60) return 'text-blue-600';
  if (percentage >= 50) return 'text-brand-amber';
  return 'text-brand-danger';
};

export const getScoreBg = (percentage: number): string => {
  if (percentage >= 80) return 'bg-emerald-50 border-emerald-200';
  if (percentage >= 60) return 'bg-blue-50 border-blue-200';
  if (percentage >= 50) return 'bg-amber-50 border-amber-200';
  return 'bg-red-50 border-red-200';
};

export const getScoreBarColor = (percentage: number): string => {
  if (percentage >= 80) return '#1D9E75';
  if (percentage >= 60) return '#185FA5';
  if (percentage >= 50) return '#EF9F27';
  return '#E24B4A';
};

export const getInitials = (name: string): string => {
  return name
    .split(' ')
    .map(n => n[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();
};

export const getGradeSymbol = (percentage: number): string => {
  if (percentage >= 80) return 'Distinction';
  if (percentage >= 70) return 'Merit';
  if (percentage >= 60) return 'Adequate';
  if (percentage >= 50) return 'Pass';
  return 'Not Yet Achieved';
};

export const generateICS = (title: string, start: string, end?: string, description?: string): string => {
  const formatICSDate = (d: string) => new Date(d).toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';
  return [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Skooled//School App//EN',
    'BEGIN:VEVENT',
    `DTSTART:${formatICSDate(start)}`,
    `DTEND:${formatICSDate(end || start)}`,
    `SUMMARY:${title}`,
    description ? `DESCRIPTION:${description}` : '',
    'END:VEVENT',
    'END:VCALENDAR',
  ].filter(Boolean).join('\r\n');
};

export const downloadICS = (title: string, start: string, end?: string, description?: string) => {
  const ics = generateICS(title, start, end, description);
  const blob = new Blob([ics], { type: 'text/calendar' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${title.replace(/[^a-z0-9]/gi, '_')}.ics`;
  a.click();
  URL.revokeObjectURL(url);
};

export const portalColors: Record<string, { primary: string; light: string; text: string }> = {
  parent: { primary: '#534AB7', light: '#F8F7FF', text: '#534AB7' },
  teacher: { primary: '#1D9E75', light: '#f0fdf9', text: '#1D9E75' },
  student: { primary: '#D85A30', light: '#fff7f5', text: '#D85A30' },
  management: { primary: '#185FA5', light: '#f0f7ff', text: '#185FA5' },
};
