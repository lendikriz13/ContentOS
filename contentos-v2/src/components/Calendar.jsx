import { useState } from 'react';
import CalendarDay from './CalendarDay';
import {
  getWeekStart,
  getWeekDays,
  formatDateISO,
  formatDateFull,
  addWeeks
} from '../utils/dates';

export default function Calendar({ drafts, onScheduleDraft, onNavigate }) {
  const [currentWeekStart, setCurrentWeekStart] = useState(() => getWeekStart(new Date()));
  const [showScheduleModal, setShowScheduleModal] = useState(false);
  const [selectedDate, setSelectedDate] = useState(null);

  const weekDays = getWeekDays(currentWeekStart);

  // Get drafts for a specific date
  const getDraftsForDate = (date) => {
    const dateStr = formatDateISO(date);
    return drafts.filter(draft => draft.scheduledFor === dateStr);
  };

  // Get available drafts (not scheduled or posted)
  const availableDrafts = drafts.filter(
    draft => draft.status === 'draft' && !draft.scheduledFor
  );

  const handlePreviousWeek = () => {
    setCurrentWeekStart(prev => addWeeks(prev, -1));
  };

  const handleNextWeek = () => {
    setCurrentWeekStart(prev => addWeeks(prev, 1));
  };

  const handleToday = () => {
    setCurrentWeekStart(getWeekStart(new Date()));
  };

  const handleSelectDate = (date) => {
    setSelectedDate(date);
    setShowScheduleModal(true);
  };

  const handleScheduleDraft = (draftId) => {
    const dateStr = formatDateISO(selectedDate);
    onScheduleDraft(draftId, dateStr);
    setShowScheduleModal(false);
    setSelectedDate(null);
  };

  const handleCloseModal = () => {
    setShowScheduleModal(false);
    setSelectedDate(null);
  };

  return (
    <div className="calendar-page">
      <div className="page-header">
        <h1>Content Calendar</h1>
        <button onClick={() => onNavigate('dashboard')} className="btn btn-secondary">
          Back to Dashboard
        </button>
      </div>

      <div className="calendar-controls">
        <button onClick={handlePreviousWeek} className="btn btn-secondary">
          ← Previous Week
        </button>
        <button onClick={handleToday} className="btn btn-primary">
          Today
        </button>
        <button onClick={handleNextWeek} className="btn btn-secondary">
          Next Week →
        </button>
      </div>

      <div className="calendar-info">
        <p>Week of {formatDateFull(weekDays[0])}</p>
        <p className="available-drafts-count">
          {availableDrafts.length} draft(s) ready to schedule
        </p>
      </div>

      <div className="calendar-grid">
        {weekDays.map(day => (
          <CalendarDay
            key={formatDateISO(day)}
            date={day}
            drafts={getDraftsForDate(day)}
            onSelectDate={handleSelectDate}
          />
        ))}
      </div>

      {showScheduleModal && (
        <div className="modal-overlay" onClick={handleCloseModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h2>Schedule Post for {formatDateFull(selectedDate)}</h2>

            {availableDrafts.length === 0 ? (
              <div className="modal-empty">
                <p>No drafts available to schedule.</p>
                <button onClick={() => {
                  handleCloseModal();
                  onNavigate('drafts');
                }} className="btn btn-primary">
                  View Drafts
                </button>
              </div>
            ) : (
              <div className="draft-selection-list">
                {availableDrafts.map(draft => (
                  <div key={draft.id} className="draft-selection-item">
                    <div className="draft-selection-preview">
                      {draft.content.substring(0, 150)}...
                    </div>
                    <button
                      onClick={() => handleScheduleDraft(draft.id)}
                      className="btn btn-primary"
                    >
                      Schedule This
                    </button>
                  </div>
                ))}
              </div>
            )}

            <button onClick={handleCloseModal} className="btn btn-secondary modal-close">
              Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
