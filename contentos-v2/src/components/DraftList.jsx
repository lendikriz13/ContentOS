import { useState } from 'react';

export default function DraftList({ drafts, onSelectDraft, onNavigate }) {
  const [filterStatus, setFilterStatus] = useState('all');

  const filteredDrafts = filterStatus === 'all'
    ? drafts
    : drafts.filter(draft => draft.status === filterStatus);

  const formatDate = (isoDate) => {
    if (!isoDate) return 'Not set';
    const date = new Date(isoDate);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  const getStatusColor = (status) => {
    const colors = {
      'draft': '#F59E0B',
      'approved': '#10B981',
      'posted': '#6B7280'
    };
    return colors[status] || '#6B7280';
  };

  return (
    <div className="draft-list-page">
      <div className="page-header">
        <h1>Your Drafts</h1>
        <button onClick={() => onNavigate('dashboard')} className="btn btn-secondary">
          Back to Dashboard
        </button>
      </div>

      <div className="filter-bar">
        <label>Filter by status:</label>
        <select value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)}>
          <option value="all">All Drafts ({drafts.length})</option>
          <option value="draft">Draft</option>
          <option value="approved">Approved</option>
          <option value="posted">Posted</option>
        </select>
      </div>

      {filteredDrafts.length === 0 ? (
        <div className="empty-state">
          <p>No drafts yet. Generate a draft from an idea!</p>
          <button onClick={() => onNavigate('ideas')} className="btn btn-primary">
            View Ideas
          </button>
        </div>
      ) : (
        <div className="drafts-grid">
          {filteredDrafts.map(draft => (
            <div key={draft.id} className="draft-card">
              <div className="draft-card-header">
                <span
                  className="status-badge"
                  style={{ backgroundColor: getStatusColor(draft.status) }}
                >
                  {draft.status}
                </span>
                <span className="draft-date">
                  {formatDate(draft.createdAt)}
                </span>
              </div>

              <div className="draft-preview">
                <p>{draft.content.substring(0, 200)}...</p>
              </div>

              {draft.scheduledFor && (
                <div className="draft-schedule">
                  Scheduled for: {formatDate(draft.scheduledFor)}
                </div>
              )}

              <div className="draft-actions">
                <button
                  onClick={() => onSelectDraft(draft)}
                  className="btn btn-primary"
                >
                  Edit Draft
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
