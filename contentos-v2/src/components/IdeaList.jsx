import { useState } from 'react';

export default function IdeaList({ ideas, onGenerateDraft, onNavigate }) {
  const [selectedTag, setSelectedTag] = useState('all');
  const [expandedIdea, setExpandedIdea] = useState(null);

  const filteredIdeas = selectedTag === 'all'
    ? ideas
    : ideas.filter(idea => idea.tag === selectedTag);

  const formatDate = (isoDate) => {
    const date = new Date(isoDate);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  const getTagColor = (tag) => {
    const colors = {
      'build-update': '#06B6D4',
      'insight': '#10B981',
      'question': '#F59E0B',
      'story': '#8B5CF6',
      'tip': '#EF4444'
    };
    return colors[tag] || '#6B7280';
  };

  return (
    <div className="idea-list-page">
      <div className="page-header">
        <h1>Your Ideas</h1>
        <button onClick={() => onNavigate('dashboard')} className="btn btn-secondary">
          Back to Dashboard
        </button>
      </div>

      <div className="filter-bar">
        <label>Filter by tag:</label>
        <select value={selectedTag} onChange={(e) => setSelectedTag(e.target.value)}>
          <option value="all">All Tags ({ideas.length})</option>
          <option value="build-update">Build Update</option>
          <option value="insight">Insight</option>
          <option value="question">Question</option>
          <option value="story">Story</option>
          <option value="tip">Tip</option>
        </select>
      </div>

      {filteredIdeas.length === 0 ? (
        <div className="empty-state">
          <p>No ideas yet. Go capture some thoughts!</p>
          <button onClick={() => onNavigate('dashboard')} className="btn btn-primary">
            Capture Idea
          </button>
        </div>
      ) : (
        <div className="ideas-grid">
          {filteredIdeas.map(idea => (
            <div key={idea.id} className="idea-card">
              <div className="idea-card-header">
                <h3>{idea.title}</h3>
                <span
                  className="tag-badge"
                  style={{ backgroundColor: getTagColor(idea.tag) }}
                >
                  {idea.tag}
                </span>
              </div>

              <div className="idea-meta">
                <span className="idea-date">{formatDate(idea.createdAt)}</span>
              </div>

              <div className="idea-content">
                {expandedIdea === idea.id ? (
                  <div className="idea-full-text">
                    <p>{idea.rawThought}</p>
                    <button
                      onClick={() => setExpandedIdea(null)}
                      className="btn-text"
                    >
                      Show less
                    </button>
                  </div>
                ) : (
                  <div className="idea-preview">
                    <p>{idea.rawThought.substring(0, 150)}...</p>
                    <button
                      onClick={() => setExpandedIdea(idea.id)}
                      className="btn-text"
                    >
                      Read more
                    </button>
                  </div>
                )}
              </div>

              <div className="idea-actions">
                <button
                  onClick={() => onGenerateDraft(idea)}
                  className="btn btn-primary"
                >
                  Generate Draft
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
