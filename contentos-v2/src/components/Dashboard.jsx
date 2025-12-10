import IdeaCapture from './IdeaCapture';

export default function Dashboard({ ideas, drafts, onSaveIdea, onNavigate }) {
  const ideaCount = ideas.length;
  const draftCount = drafts ? drafts.filter(d => d.status !== 'posted').length : 0;
  const scheduledCount = drafts ? drafts.filter(d => d.scheduledFor && d.status !== 'posted').length : 0;
  const postedCount = drafts ? drafts.filter(d => d.status === 'posted').length : 0;

  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <h1>ContentOS v2</h1>
        <p className="tagline">Your LinkedIn content command center</p>
      </header>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-number">{ideaCount}</div>
          <div className="stat-label">Ideas</div>
        </div>
        <div className="stat-card">
          <div className="stat-number">{draftCount}</div>
          <div className="stat-label">Drafts</div>
        </div>
        <div className="stat-card">
          <div className="stat-number">{scheduledCount}</div>
          <div className="stat-label">Scheduled</div>
        </div>
        <div className="stat-card">
          <div className="stat-number">{postedCount}</div>
          <div className="stat-label">Posted</div>
        </div>
      </div>

      <div className="dashboard-grid">
        <div className="dashboard-section">
          <IdeaCapture onSaveIdea={onSaveIdea} />
        </div>

        <div className="dashboard-section">
          <h2>Quick Actions</h2>
          <div className="quick-actions">
            <button onClick={() => onNavigate('ideas')} className="btn btn-secondary">
              View All Ideas ({ideaCount})
            </button>
            <button onClick={() => onNavigate('drafts')} className="btn btn-secondary">
              View Drafts
            </button>
            <button onClick={() => onNavigate('calendar')} className="btn btn-secondary">
              View Calendar
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
