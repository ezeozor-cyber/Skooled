import { useState } from 'react';
import { motion } from 'framer-motion';
import { format, startOfMonth, endOfMonth, eachDayOfInterval, isSameDay, isSameMonth, addMonths, subMonths } from 'date-fns';
import { ChevronLeft, ChevronRight, Calendar, Download } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { PortalHeader } from '@/components/layout/PortalHeader';
import { mockEvents } from '@/lib/mockData';
import { downloadICS } from '@/lib/utils';
import type { EventType } from '@/types';

const eventColors: Record<EventType, string> = {
  exam: '#E24B4A', sports: '#1D9E75', holiday: '#EF9F27',
  parent_evening: '#534AB7', trip: '#185FA5', general: '#6B6B8A', other: '#6B6B8A',
};

const eventBadgeVariant = (t: EventType): 'danger' | 'success' | 'warning' | 'info' | 'purple' | 'default' => {
  const m: Record<string, 'danger' | 'success' | 'warning' | 'info' | 'purple' | 'default'> = {
    exam: 'danger', sports: 'success', holiday: 'warning', parent_evening: 'purple', trip: 'info',
  };
  return m[t] || 'default';
};

export const ParentCalendar = () => {
  const [month, setMonth] = useState(new Date('2025-05-01'));
  const [selectedDate, setSelectedDate] = useState(new Date('2025-05-22'));

  const days = eachDayOfInterval({ start: startOfMonth(month), end: endOfMonth(month) });
  const firstDayOffset = (startOfMonth(month).getDay() + 6) % 7;

  const getEventsForDay = (day: Date) =>
    mockEvents.filter(e => isSameDay(new Date(e.start_at), day));

  const selectedEvents = getEventsForDay(selectedDate);

  return (
    <div className="pb-6">
      <PortalHeader color="#534AB7" title="School Calendar" />

      <div className="px-4 mt-4 space-y-4">
        <Card>
          {/* Month navigation */}
          <div className="flex items-center justify-between mb-4">
            <button onClick={() => setMonth(m => subMonths(m, 1))} className="p-1.5 rounded-lg hover:bg-gray-100">
              <ChevronLeft size={18} />
            </button>
            <h3 className="font-semibold text-brand-text-primary font-display">{format(month, 'MMMM yyyy')}</h3>
            <button onClick={() => setMonth(m => addMonths(m, 1))} className="p-1.5 rounded-lg hover:bg-gray-100">
              <ChevronRight size={18} />
            </button>
          </div>

          {/* Day headers */}
          <div className="grid grid-cols-7 mb-2">
            {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((d, i) => (
              <div key={i} className="text-center text-[10px] font-semibold text-brand-text-secondary py-1">{d}</div>
            ))}
          </div>

          {/* Days grid */}
          <div className="grid grid-cols-7 gap-0.5">
            {[...Array(firstDayOffset)].map((_, i) => <div key={`empty-${i}`} />)}
            {days.map(day => {
              const events = getEventsForDay(day);
              const isSelected = isSameDay(day, selectedDate);
              const isToday = isSameDay(day, new Date());
              return (
                <button key={day.toISOString()} onClick={() => setSelectedDate(day)}
                  className={`aspect-square flex flex-col items-center justify-center rounded-xl relative transition-all ${isSelected ? 'bg-brand-purple text-white' : isToday ? 'bg-[#F8F7FF] text-brand-purple font-semibold' : 'hover:bg-gray-50'}`}>
                  <span className="text-xs">{format(day, 'd')}</span>
                  {events.length > 0 && (
                    <div className="flex gap-0.5 mt-0.5">
                      {events.slice(0, 3).map(e => (
                        <span key={e.id} className="w-1 h-1 rounded-full"
                          style={{ backgroundColor: isSelected ? '#fff' : eventColors[e.event_type] }} />
                      ))}
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        </Card>

        {/* Legend */}
        <div className="flex flex-wrap gap-2">
          {Object.entries(eventColors).slice(0, 5).map(([type, color]) => (
            <div key={type} className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full" style={{ backgroundColor: color }} />
              <span className="text-[10px] text-brand-text-secondary capitalize">{type.replace('_', ' ')}</span>
            </div>
          ))}
        </div>

        {/* Selected day events */}
        <div>
          <h3 className="text-sm font-semibold text-brand-text-primary mb-2 font-display">
            {format(selectedDate, 'EEEE, d MMMM')}
            {selectedEvents.length === 0 && <span className="text-brand-text-secondary font-normal"> · No events</span>}
          </h3>
          {selectedEvents.length > 0 ? (
            <div className="space-y-2">
              {selectedEvents.map(e => (
                <motion.div key={e.id} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }}>
                  <Card padding="sm">
                    <div className="flex items-start gap-3">
                      <div className="w-2 h-full min-h-[40px] rounded-full flex-shrink-0" style={{ backgroundColor: eventColors[e.event_type] }} />
                      <div className="flex-1">
                        <p className="text-sm font-semibold text-brand-text-primary">{e.title}</p>
                        {e.description && <p className="text-xs text-brand-text-secondary mt-0.5">{e.description}</p>}
                        <div className="flex items-center gap-2 mt-1.5">
                          <Badge variant={eventBadgeVariant(e.event_type)} className="capitalize">{e.event_type.replace('_', ' ')}</Badge>
                          <span className="text-[10px] text-brand-text-secondary">{format(new Date(e.start_at), 'HH:mm')}</span>
                        </div>
                      </div>
                      <Button variant="ghost" size="sm" onClick={() => downloadICS(e.title, e.start_at, e.end_at, e.description)} aria-label="Add to calendar">
                        <Download size={14} />
                      </Button>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </div>
          ) : (
            <Card padding="sm">
              <div className="flex items-center gap-2 text-brand-text-secondary">
                <Calendar size={16} />
                <p className="text-sm">No events scheduled for this day</p>
              </div>
            </Card>
          )}
        </div>

        {/* Upcoming events */}
        <div>
          <h3 className="text-sm font-semibold text-brand-text-primary mb-2 font-display">Upcoming Events</h3>
          <div className="space-y-2">
            {mockEvents.sort((a, b) => new Date(a.start_at).getTime() - new Date(b.start_at).getTime()).map(e => (
              <Card key={e.id} padding="sm">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl flex flex-col items-center justify-center flex-shrink-0 text-white" style={{ backgroundColor: eventColors[e.event_type] }}>
                    <span className="text-xs font-bold">{format(new Date(e.start_at), 'd')}</span>
                    <span className="text-[8px]">{format(new Date(e.start_at), 'MMM')}</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-brand-text-primary truncate">{e.title}</p>
                    <p className="text-xs text-brand-text-secondary">{format(new Date(e.start_at), 'HH:mm')} {e.event_type === 'holiday' ? '· School closed' : ''}</p>
                  </div>
                  <Badge variant={eventBadgeVariant(e.event_type)} className="capitalize text-[10px]">{e.event_type.replace('_', ' ')}</Badge>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
