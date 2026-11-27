// Utility for managing browser-based memory storage & uploaded files
// Allows uploading files in the browser that persist locally across sessions via localStorage/IndexedDB

const DB_NAME = 'onederful_year_db';
const DB_VERSION = 1;
const STORE_NAME = 'media_store';

function openDB(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof window === 'undefined' || !window.indexedDB) {
      reject(new Error('IndexedDB not supported'));
      return;
    }
    const request = indexedDB.open(DB_NAME, DB_VERSION);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME);
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

export async function saveMediaItem(key: string, dataUrlOrBlob: string): Promise<void> {
  try {
    const db = await openDB();
    const tx = db.transaction(STORE_NAME, 'readwrite');
    const store = tx.objectStore(STORE_NAME);
    store.put(dataUrlOrBlob, key);
    return new Promise((res, rej) => {
      tx.oncomplete = () => res();
      tx.onerror = () => rej(tx.error);
    });
  } catch (e) {
    console.warn('Fallback to localStorage:', e);
    try {
      localStorage.setItem(`media_${key}`, dataUrlOrBlob);
    } catch (err) {
      console.error('Storage quota exceeded:', err);
    }
  }
}

export async function getMediaItem(key: string): Promise<string | null> {
  try {
    const db = await openDB();
    const tx = db.transaction(STORE_NAME, 'readonly');
    const store = tx.objectStore(STORE_NAME);
    const req = store.get(key);
    return new Promise((res) => {
      req.onsuccess = () => res(req.result || localStorage.getItem(`media_${key}`));
      req.onerror = () => res(localStorage.getItem(`media_${key}`));
    });
  } catch (e) {
    return localStorage.getItem(`media_${key}`);
  }
}

export async function getAllSavedMedia(): Promise<Record<string, string>> {
  try {
    const db = await openDB();
    const tx = db.transaction(STORE_NAME, 'readonly');
    const store = tx.objectStore(STORE_NAME);
    return new Promise((resolve) => {
      const result: Record<string, string> = {};
      const cursorReq = store.openCursor();
      cursorReq.onsuccess = (e: any) => {
        const cursor = e.target.result;
        if (cursor) {
          result[cursor.key as string] = cursor.value;
          cursor.continue();
        } else {
          // Merge with any localStorage items
          for (let i = 0; i < localStorage.length; i++) {
            const k = localStorage.key(i);
            if (k && k.startsWith('media_')) {
              const cleanKey = k.replace('media_', '');
              if (!result[cleanKey]) {
                result[cleanKey] = localStorage.getItem(k) || '';
              }
            }
          }
          resolve(result);
        }
      };
      cursorReq.onerror = () => resolve({});
    });
  } catch (err) {
    const result: Record<string, string> = {};
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      if (k && k.startsWith('media_')) {
        result[k.replace('media_', '')] = localStorage.getItem(k) || '';
      }
    }
    return result;
  }
}

export async function removeMediaItem(key: string): Promise<void> {
  try {
    const db = await openDB();
    const tx = db.transaction(STORE_NAME, 'readwrite');
    tx.objectStore(STORE_NAME).delete(key);
    localStorage.removeItem(`media_${key}`);
  } catch (e) {
    localStorage.removeItem(`media_${key}`);
  }
}

// Convert uploaded file to data URL
export function fileToDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}
