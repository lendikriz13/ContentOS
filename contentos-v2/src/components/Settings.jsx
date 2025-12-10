import { useState, useEffect } from 'react';

export default function Settings({
  settings,
  onSaveSettings,
  onNavigate,
  notificationPermission,
  onRequestNotificationPermission
}) {
  const [apiKey, setApiKey] = useState('');
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [preferredDays, setPreferredDays] = useState({
    monday: true,
    tuesday: true,
    wednesday: true,
    thursday: true,
    friday: true
  });
  const [showSuccess, setShowSuccess] = useState(false);

  useEffect(() => {
    if (settings) {
      setApiKey(settings.apiKey || '');
      setNotificationsEnabled(settings.notificationsEnabled ?? true);
      setPreferredDays(settings.preferredDays || {
        monday: true,
        tuesday: true,
        wednesday: true,
        thursday: true,
        friday: true
      });
    }
  }, [settings]);

  const handleSave = () => {
    const newSettings = {
      apiKey,
      notificationsEnabled,
      preferredDays
    };

    onSaveSettings(newSettings);

    // Update .env file message
    if (apiKey) {
      console.log('API Key saved to localStorage. Remember to also update your .env file!');
    }

    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 2000);
  };

  const handleDayToggle = (day) => {
    setPreferredDays(prev => ({
      ...prev,
      [day]: !prev[day]
    }));
  };

  const handleEnableNotifications = async () => {
    const granted = await onRequestNotificationPermission();
    if (granted) {
      setNotificationsEnabled(true);
    }
  };

  const maskApiKey = (key) => {
    if (!key || key.length < 8) return key;
    return key.substring(0, 8) + '...' + key.substring(key.length - 4);
  };

  return (
    <div className="settings-page">
      <div className="page-header">
        <h1>Settings</h1>
        <button onClick={() => onNavigate('dashboard')} className="btn btn-secondary">
          Back to Dashboard
        </button>
      </div>

      {showSuccess && (
        <div className="success-message">
          Settings saved successfully!
        </div>
      )}

      <div className="settings-content">
        {/* API Key Section */}
        <div className="settings-section">
          <h2>Anthropic API Key</h2>
          <p className="settings-description">
            Your API key is used to generate LinkedIn post drafts with Claude AI.
          </p>

          <div className="form-group">
            <label htmlFor="apiKey">API Key</label>
            <input
              type="password"
              id="apiKey"
              value={apiKey}
              onChange={(e) => setApiKey(e.target.value)}
              placeholder="sk-ant-..."
            />
            {apiKey && (
              <p className="settings-hint">
                Current key: {maskApiKey(apiKey)}
              </p>
            )}
          </div>

          <div className="settings-info">
            <p><strong>Note:</strong> For the API key to work in development, you must also add it to your <code>.env</code> file:</p>
            <pre>VITE_ANTHROPIC_API_KEY=your_api_key_here</pre>
            <p>Then restart your dev server.</p>
          </div>
        </div>

        {/* Notifications Section */}
        <div className="settings-section">
          <h2>Notifications</h2>
          <p className="settings-description">
            Get notified when you have posts scheduled for today.
          </p>

          <div className="notification-status">
            <p>
              Browser Permission:
              <span className={`permission-badge ${notificationPermission}`}>
                {notificationPermission}
              </span>
            </p>

            {notificationPermission !== 'granted' && (
              <button
                onClick={handleEnableNotifications}
                className="btn btn-primary"
              >
                Enable Notifications
              </button>
            )}
          </div>

          <div className="form-group checkbox-group">
            <label>
              <input
                type="checkbox"
                checked={notificationsEnabled}
                onChange={(e) => setNotificationsEnabled(e.target.checked)}
                disabled={notificationPermission !== 'granted'}
              />
              Enable daily post reminders
            </label>
          </div>
        </div>

        {/* Preferred Posting Days */}
        <div className="settings-section">
          <h2>Preferred Posting Days</h2>
          <p className="settings-description">
            Select which days you typically post content.
          </p>

          <div className="day-checkboxes">
            {['monday', 'tuesday', 'wednesday', 'thursday', 'friday'].map(day => (
              <label key={day} className="day-checkbox">
                <input
                  type="checkbox"
                  checked={preferredDays[day]}
                  onChange={() => handleDayToggle(day)}
                />
                {day.charAt(0).toUpperCase() + day.slice(1)}
              </label>
            ))}
          </div>
        </div>

        {/* Save Button */}
        <div className="settings-actions">
          <button onClick={handleSave} className="btn btn-primary">
            Save Settings
          </button>
        </div>
      </div>
    </div>
  );
}
