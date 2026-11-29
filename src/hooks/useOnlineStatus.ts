import { useCallback, useEffect, useRef, useState } from 'react';

export function useOnlineStatus() {
  const [isOnline, setIsOnline] = useState<boolean>(() =>
    typeof navigator !== 'undefined' ? navigator.onLine : true
  );
  const [justDisconnected, setJustDisconnected] = useState(false);
  const [justReconnected, setJustReconnected] = useState(false);
  const prevOnlineRef = useRef<boolean>(isOnline);

  useEffect(() => {
    const handleOnline = () => {
      setIsOnline(true);
      if (!prevOnlineRef.current) {
        setJustDisconnected(false);
        setJustReconnected(true);
      }
      prevOnlineRef.current = true;
    };

    const handleOffline = () => {
      setIsOnline(false);
      if (prevOnlineRef.current) {
        setJustReconnected(false);
        setJustDisconnected(true);
      }
      prevOnlineRef.current = false;
    };

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  const dismissNotice = useCallback(() => {
    setJustDisconnected(false);
    setJustReconnected(false);
  }, []);

  return {
    isOnline,
    justDisconnected,
    justReconnected,
    dismissNotice,
  };
}
