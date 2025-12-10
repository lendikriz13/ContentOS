import { useState } from 'react';

export default function IdeaCapture({ onSaveIdea }) {
  const [title, setTitle] = useState('');
  const [rawThought, setRawThought] = useState('');
  const [tag, setTag] = useState('insight');
  const [showSuccess, setShowSuccess] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!title.trim() || !rawThought.trim()) {
      alert('Please fill in both title and thought');
      return;
    }

    const newIdea = {
      id: crypto.randomUUID(),
      title: title.trim(),
      rawThought: rawThought.trim(),
      tag,
      createdAt: new Date().toISOString(),
      status: 'idea'
    };

    onSaveIdea(newIdea);

    // Clear form
    setTitle('');
    setRawThought('');
    setTag('insight');

    // Show success feedback
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 2000);

    console.log('Idea saved:', newIdea);
  };

  return (
    <div className="idea-capture">
      <h2>Capture New Idea</h2>

      {showSuccess && (
        <div className="success-message">
          Idea saved successfully!
        </div>
      )}

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="title">Title</label>
          <input
            type="text"
            id="title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Quick description of your idea"
            maxLength="100"
          />
        </div>

        <div className="form-group">
          <label htmlFor="rawThought">Your Thought</label>
          <textarea
            id="rawThought"
            value={rawThought}
            onChange={(e) => setRawThought(e.target.value)}
            placeholder="Dump your raw thought here... don't overthink it"
            rows="6"
          />
        </div>

        <div className="form-group">
          <label htmlFor="tag">Tag</label>
          <select
            id="tag"
            value={tag}
            onChange={(e) => setTag(e.target.value)}
          >
            <option value="build-update">Build Update</option>
            <option value="insight">Insight</option>
            <option value="question">Question</option>
            <option value="story">Story</option>
            <option value="tip">Tip</option>
          </select>
        </div>

        <button type="submit" className="btn btn-primary">
          Save Idea
        </button>
      </form>
    </div>
  );
}
