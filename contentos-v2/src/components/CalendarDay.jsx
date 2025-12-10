import { formatDateDisplay, isToday, isPast } from '../utils/dates';

export default function CalendarDay({ date, drafts, onSelectDate }) {
  const isCurrentDay = isToday(date);
  const isPastDay = isPast(date);

  const handleClick = () => {
    onSelectDate(date);
  };

  return (
    <div
      className={`calendar-day ${isCurrentDay ? 'is-today' : ''} ${isPastDay ? 'is-past' : ''}`}
      onClick={handleClick}
    >
      <div className="calendar-day-header">
        <span className="calendar-day-date">{formatDateDisplay(date)}</span>
      </div>

      <div className="calendar-day-content">
        {drafts.length === 0 ? (
          <div className="calendar-empty-slot">
            <span className="empty-slot-text">No post scheduled</span>
            <button className="btn-add-post">+ Schedule</button>
          </div>
        ) : (
          <div className="calendar-posts">
            {drafts.map(draft => (
              <div key={draft.id} className="calendar-post">
                <div className="calendar-post-preview">
                  {draft.content.substring(0, 80)}...
                </div>
                <span className={`calendar-post-status status-${draft.status}`}>
                  {draft.status}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
