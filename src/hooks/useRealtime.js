import { useEffect, useRef, useState, useCallback } from 'react';
import { createObject, updateObject, deleteObject, subscribeToObjects, getCanvasState } from '../services/database';
import { CANVAS_ID } from '../utils/constants';

export function useRealtime(user) {
  const [objects, setObjects] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const unsubRef = useRef(null);

  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        const initial = await getCanvasState(CANVAS_ID);
        if (!mounted) return;
        setObjects(initial || {});
      } catch (e) {
        setError(e);
      } finally {
        setLoading(false);
      }
    })();

    unsubRef.current = subscribeToObjects(CANVAS_ID, (incoming) => {
      setObjects(incoming || {});
    });
    return () => {
      mounted = false;
      if (unsubRef.current) {
        unsubRef.current();
        unsubRef.current = null;
      }
    };
  }, []);

  const create = useCallback(async (objectId, data) => {
    await createObject(CANVAS_ID, objectId, {
      ...data,
      lastModifiedBy: user?.uid || 'unknown',
    });
  }, [user?.uid]);

  const update = useCallback(async (objectId, updates) => {
    await updateObject(CANVAS_ID, objectId, {
      ...updates,
      lastModifiedBy: user?.uid || 'unknown',
    });
  }, [user?.uid]);

  const remove = useCallback(async (objectId) => {
    await deleteObject(CANVAS_ID, objectId);
  }, []);

  return {
    objects,
    loading,
    error,
    create,
    update,
    remove,
  };
}


