import { useState, useEffect } from 'react';

export function useNotifications() {
  const [permission, setPermission] = useState(
    typeof Notification !== 'undefined' ? Notification.permission : 'denied'
  );

  useEffect(() => {
    if (typeof Notification !== 'undefined') {
      setPermission(Notification.permission);
    }
  }, []);

  const requestPermission = async () => {
    if (typeof Notification === 'undefined') {
      console.log('Notifications not supported');
      return false;
    }

    if (Notification.permission === 'granted') {
      return true;
    }

    if (Notification.permission !== 'denied') {
      const result = await Notification.requestPermission();
      setPermission(result);
      return result === 'granted';
    }

    return false;
  };

  const showNotification = (title, options = {}) => {
    if (typeof Notification === 'undefined') {
      console.log('Notifications not supported');
      return;
    }

    if (Notification.permission === 'granted') {
      const notification = new Notification(title, {
        icon: '/vite.svg',
        badge: '/vite.svg',
        ...options
      });

      notification.onclick = () => {
        window.focus();
        notification.close();
      };

      return notification;
    } else {
      console.log('Notification permission not granted');
    }
  };

  const checkScheduledPosts = (drafts) => {
    const today = new Date().toISOString().split('T')[0];
    const todaysPosts = drafts.filter(
      draft => draft.scheduledFor === today && draft.status !== 'posted'
    );

    if (todaysPosts.length > 0) {
      showNotification('ContentOS: Posts Scheduled Today!', {
        body: `You have ${todaysPosts.length} post(s) scheduled for today. Ready to publish?`,
        tag: 'scheduled-posts',
        requireInteraction: false
      });
    }

    return todaysPosts;
  };

  return {
    permission,
    requestPermission,
    showNotification,
    checkScheduledPosts,
    isSupported: typeof Notification !== 'undefined',
    isGranted: permission === 'granted'
  };
}
