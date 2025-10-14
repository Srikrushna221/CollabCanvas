import { auth, googleProvider } from './firebase';
import { onAuthStateChanged as firebaseOnAuthStateChanged, signInWithPopup, signOut as firebaseSignOut } from 'firebase/auth';

export const signInWithGoogle = async () => {
  return signInWithPopup(auth, googleProvider);
};

export const signOut = async () => {
  return firebaseSignOut(auth);
};

export const onAuthStateChanged = (callback) => {
  return firebaseOnAuthStateChanged(auth, callback);
};


