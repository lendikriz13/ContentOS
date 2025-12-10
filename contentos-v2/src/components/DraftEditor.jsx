import { useState, useEffect } from 'react';

export default function DraftEditor({
  draft,
  onSaveDraft,
  onRegenerateDraft,
  onMarkAsPosted,
  onNavigate,
  isRegenerating
}) {
  const [content, setContent] = useState(draft?.content || '');
  const [hasChanges, setHasChanges] = useState(false);

  useEffect(() => {
    if (draft) {
      setContent(draft.content);
      setHasChanges(false);
    }
  }, [draft]);

  const handleContentChange = (e) => {
    setContent(e.target.value);
    setHasChanges(true);
  };

  const handleSave = () => {
    onSaveDraft({ ...draft, content });
    setHasChanges(false);
  };

  const handleRegenerate = () => {
    if (window.confirm('This will replace your current draft. Continue?')) {
      onRegenerateDraft(draft);
    }
  };

  const handleCopyToClipboard = () => {
    navigator.clipboard.writeText(content);
    alert('Draft copied to clipboard!');
  };

  const handleMarkAsPosted = () => {
    if (window.confirm('Mark this post as published? This will move it to Posted status.')) {
      onMarkAsPosted(draft.id);
      alert('Post marked as published!');
      onNavigate('drafts');
    }
  };

  if (!draft) {
    return (
      <div className="page">
        <h1>Draft Editor</h1>
        <p>No draft selected. Generate a draft from an idea first.</p>
        <button onClick={() => onNavigate('ideas')} className="btn btn-primary">
          View Ideas
        </button>
      </div>
    );
  }

  return (
    <div className="draft-editor-page">
      <div className="page-header">
        <h1>Edit Draft</h1>
        <button onClick={() => onNavigate('drafts')} className="btn btn-secondary">
          Back to Drafts
        </button>
      </div>

      <div className="draft-editor-content">
        <div className="draft-info">
          <p className="draft-status">
            Status: <span className={`status-badge status-${draft.status}`}>{draft.status}</span>
          </p>
          <p className="draft-meta">
            Created: {new Date(draft.createdAt).toLocaleDateString()}
          </p>
        </div>

        <div className="editor-section">
          <label htmlFor="draft-content">Draft Content</label>
          <textarea
            id="draft-content"
            value={content}
            onChange={handleContentChange}
            rows="15"
            className="draft-textarea"
            placeholder="Your LinkedIn post content..."
          />
          <div className="char-count">
            {content.length} characters
          </div>
        </div>

        <div className="editor-actions">
          <button
            onClick={handleSave}
            disabled={!hasChanges}
            className="btn btn-primary"
          >
            {hasChanges ? 'Save Changes' : 'Saved'}
          </button>

          <button
            onClick={handleRegenerate}
            disabled={isRegenerating}
            className="btn btn-secondary"
          >
            {isRegenerating ? 'Regenerating...' : 'Regenerate'}
          </button>

          <button
            onClick={handleCopyToClipboard}
            className="btn btn-secondary"
          >
            Copy to Clipboard
          </button>

          {draft.status !== 'posted' && (
            <button
              onClick={handleMarkAsPosted}
              className="btn btn-success"
            >
              Mark as Posted
            </button>
          )}
        </div>

        {draft.status === 'draft' && (
          <div className="next-steps">
            <h3>Next Steps:</h3>
            <button onClick={() => onNavigate('calendar')} className="btn btn-primary">
              Schedule This Post
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
