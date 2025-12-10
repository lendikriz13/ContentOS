import { useState, useEffect } from 'react';
import { useLocalStorage } from './hooks/useLocalStorage';
import { useAnthropic } from './hooks/useAnthropic';
import { useNotifications } from './hooks/useNotifications';
import { generateDraftPrompt } from './utils/prompts';
import Dashboard from './components/Dashboard';
import IdeaList from './components/IdeaList';
import DraftList from './components/DraftList';
import DraftEditor from './components/DraftEditor';
import Calendar from './components/Calendar';
import Settings from './components/Settings';
import './styles/app.css';

function App() {
  const [currentPage, setCurrentPage] = useState('dashboard');
  const [ideas, setIdeas] = useLocalStorage('contentos_ideas', []);
  const [drafts, setDrafts] = useLocalStorage('contentos_drafts', []);
  const [settings, setSettings] = useLocalStorage('contentos_settings', {
    apiKey: '',
    notificationsEnabled: true,
    preferredDays: {
      monday: true,
      tuesday: true,
      wednesday: true,
      thursday: true,
      friday: true
    }
  });
  const [selectedDraft, setSelectedDraft] = useState(null);
  const { generateDraft, loading, error } = useAnthropic();
  const {
    permission: notificationPermission,
    requestPermission,
    checkScheduledPosts
  } = useNotifications();

  // Check for scheduled posts on app load
  useEffect(() => {
    if (settings.notificationsEnabled && notificationPermission === 'granted') {
      checkScheduledPosts(drafts);
    }
  }, []); // Only run on mount

  const handleSaveIdea = (newIdea) => {
    setIdeas(prevIdeas => [...prevIdeas, newIdea]);
  };

  const handleNavigate = (page) => {
    setCurrentPage(page);
  };

  const handleGenerateDraft = async (idea) => {
    try {
      const prompt = generateDraftPrompt(idea);
      const content = await generateDraft(prompt);

      const newDraft = {
        id: crypto.randomUUID(),
        ideaId: idea.id,
        content,
        status: 'draft',
        scheduledFor: null,
        createdAt: new Date().toISOString(),
        postedAt: null
      };

      setDrafts(prevDrafts => [...prevDrafts, newDraft]);
      setSelectedDraft(newDraft);
      setCurrentPage('draft-editor');

      console.log('Draft created:', newDraft);
    } catch (err) {
      alert(`Failed to generate draft: ${err.message}`);
    }
  };

  const handleSaveDraft = (updatedDraft) => {
    setDrafts(prevDrafts =>
      prevDrafts.map(d => d.id === updatedDraft.id ? updatedDraft : d)
    );
    setSelectedDraft(updatedDraft);
    console.log('Draft saved:', updatedDraft);
  };

  const handleRegenerateDraft = async (draft) => {
    const idea = ideas.find(i => i.id === draft.ideaId);
    if (!idea) {
      alert('Original idea not found');
      return;
    }

    try {
      const prompt = generateDraftPrompt(idea);
      const content = await generateDraft(prompt);

      const updatedDraft = { ...draft, content };
      handleSaveDraft(updatedDraft);
    } catch (err) {
      alert(`Failed to regenerate draft: ${err.message}`);
    }
  };

  const handleSelectDraft = (draft) => {
    setSelectedDraft(draft);
    setCurrentPage('draft-editor');
  };

  const handleScheduleDraft = (draftId, dateStr) => {
    setDrafts(prevDrafts =>
      prevDrafts.map(d =>
        d.id === draftId
          ? { ...d, scheduledFor: dateStr, status: 'approved' }
          : d
      )
    );
    console.log(`Draft ${draftId} scheduled for ${dateStr}`);
  };

  const handleSaveSettings = (newSettings) => {
    setSettings(newSettings);
    console.log('Settings saved:', newSettings);
  };

  const handleMarkAsPosted = (draftId) => {
    setDrafts(prevDrafts =>
      prevDrafts.map(d =>
        d.id === draftId
          ? { ...d, status: 'posted', postedAt: new Date().toISOString() }
          : d
      )
    );
    console.log(`Draft ${draftId} marked as posted`);
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return (
          <Dashboard
            ideas={ideas}
            drafts={drafts}
            onSaveIdea={handleSaveIdea}
            onNavigate={handleNavigate}
          />
        );
      case 'ideas':
        return (
          <IdeaList
            ideas={ideas}
            onGenerateDraft={handleGenerateDraft}
            onNavigate={handleNavigate}
          />
        );
      case 'drafts':
        return (
          <DraftList
            drafts={drafts}
            onSelectDraft={handleSelectDraft}
            onNavigate={handleNavigate}
          />
        );
      case 'draft-editor':
        return (
          <DraftEditor
            draft={selectedDraft}
            onSaveDraft={handleSaveDraft}
            onRegenerateDraft={handleRegenerateDraft}
            onMarkAsPosted={handleMarkAsPosted}
            onNavigate={handleNavigate}
            isRegenerating={loading}
          />
        );
      case 'calendar':
        return (
          <Calendar
            drafts={drafts}
            onScheduleDraft={handleScheduleDraft}
            onNavigate={handleNavigate}
          />
        );
      case 'settings':
        return (
          <Settings
            settings={settings}
            onSaveSettings={handleSaveSettings}
            onNavigate={handleNavigate}
            notificationPermission={notificationPermission}
            onRequestNotificationPermission={requestPermission}
          />
        );
      default:
        return (
          <Dashboard
            ideas={ideas}
            drafts={drafts}
            onSaveIdea={handleSaveIdea}
            onNavigate={handleNavigate}
          />
        );
    }
  };

  return (
    <div className="app">
      <nav className="main-nav">
        <div className="nav-brand">ContentOS</div>
        <div className="nav-links">
          <button
            className={currentPage === 'dashboard' ? 'active' : ''}
            onClick={() => handleNavigate('dashboard')}
          >
            Dashboard
          </button>
          <button
            className={currentPage === 'ideas' ? 'active' : ''}
            onClick={() => handleNavigate('ideas')}
          >
            Ideas
          </button>
          <button
            className={currentPage === 'drafts' ? 'active' : ''}
            onClick={() => handleNavigate('drafts')}
          >
            Drafts
          </button>
          <button
            className={currentPage === 'calendar' ? 'active' : ''}
            onClick={() => handleNavigate('calendar')}
          >
            Calendar
          </button>
          <button
            className={currentPage === 'settings' ? 'active' : ''}
            onClick={() => handleNavigate('settings')}
          >
            Settings
          </button>
        </div>
      </nav>

      <main className="main-content">
        {renderPage()}
      </main>
    </div>
  );
}

export default App;
