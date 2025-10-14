import { db } from './firebase';
import {
  ref,
  set,
  update,
  remove,
  onValue,
  off,
  get,
  onDisconnect,
  serverTimestamp,
} from 'firebase/database';

export async function createObject(canvasId, objectId, objectData) {
  if (!db) return;
  const objectRef = ref(db, `canvases/${canvasId}/objects/${objectId}`);
  await set(objectRef, {
    ...objectData,
    lastModified: serverTimestamp(),
  });
}

export async function updateObject(canvasId, objectId, updates) {
  if (!db) return;
  const objectRef = ref(db, `canvases/${canvasId}/objects/${objectId}`);
  await update(objectRef, { ...updates, lastModified: serverTimestamp() });
}

export async function deleteObject(canvasId, objectId) {
  if (!db) return;
  const objectRef = ref(db, `canvases/${canvasId}/objects/${objectId}`);
  await remove(objectRef);
}

export function subscribeToObjects(canvasId, callback) {
  if (!db) return () => {};
  const objectsRef = ref(db, `canvases/${canvasId}/objects`);
  const handler = (snapshot) => {
    const data = snapshot.val() || {};
    callback(data);
  };
  onValue(objectsRef, handler);
  return () => off(objectsRef, 'value', handler);
}

export async function getCanvasState(canvasId) {
  if (!db) return {};
  const objectsRef = ref(db, `canvases/${canvasId}/objects`);
  const snap = await get(objectsRef);
  return snap.exists() ? snap.val() : {};
}

// Cursor APIs
export async function updateCursorPosition(canvasId, userId, x, y, displayName) {
  if (!db) return;
  const cursorRef = ref(db, `cursors/${canvasId}/${userId}`);
  await set(cursorRef, {
    x,
    y,
    userName: displayName || 'Anonymous',
    timestamp: serverTimestamp(),
  });
}

export function subscribeToCursors(canvasId, callback) {
  if (!db) return () => {};
  const cursorsRef = ref(db, `cursors/${canvasId}`);
  const handler = (snapshot) => {
    callback(snapshot.val() || {});
  };
  onValue(cursorsRef, handler);
  return () => off(cursorsRef, 'value', handler);
}

export function removeCursorOnDisconnect(canvasId, userId) {
  if (!db) return;
  const cursorRef = ref(db, `cursors/${canvasId}/${userId}`);
  onDisconnect(cursorRef).remove();
}


