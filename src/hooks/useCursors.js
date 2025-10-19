import { useEffect, useMemo, useRef, useState } from 'react';
import { subscribeToCursors, updateCursorPosition, removeCursorOnDisconnect } from '../services/database';
import { throttle } from '../utils/throttle';

export function useCursors(canvasId, user) {
  const [cursorsByUser, setCursorsByUser] = useState({});
  const unsubRef = useRef(null);
  const throttledUpdateRef = useRef(null);

  useEffect(() => {
    unsubRef.current = subscribeToCursors(canvasId, (data) => setCursorsByUser(data));
    if (user?.uid) removeCursorOnDisconnect(canvasId, user.uid);
    return () => {
      if (unsubRef.current) unsubRef.current();
    };
  }, [canvasId, user?.uid]);

  useEffect(() => {
    throttledUpdateRef.current = throttle((x, y) => {
      if (user?.uid) updateCursorPosition(canvasId, user.uid, x, y, user.displayName || user.email);
    }, 33); // ~30 updates/sec
  }, [canvasId, user?.uid, user?.displayName, user?.email]);

  const send = (x, y) => {
    if (throttledUpdateRef.current) throttledUpdateRef.current(x, y);
  };

  const cursors = useMemo(() => {
    return Object.entries(cursorsByUser)
      .filter(([uid]) => uid !== user?.uid)
      .map(([uid, c]) => ({ uid, ...c }));
  }, [cursorsByUser, user?.uid]);

  return { cursors, send };
}




