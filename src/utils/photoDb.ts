const DB_NAME = 'greenstalk-photos-v1';
const STORE_NAME = 'photos';

function hasIndexedDb(): boolean {
  return typeof indexedDB !== 'undefined';
}

function openPhotoDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(DB_NAME, 1);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME);
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error ?? new Error('Failed to open photo database'));
  });
}

export async function savePhotoToDb(id: string, dataUrl: string): Promise<boolean> {
  if (!hasIndexedDb()) return false;
  try {
    const db = await openPhotoDb();
    return await new Promise((resolve) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      tx.objectStore(STORE_NAME).put(dataUrl, id);
      tx.oncomplete = () => {
        db.close();
        resolve(true);
      };
      tx.onerror = () => {
        db.close();
        resolve(false);
      };
    });
  } catch {
    return false;
  }
}

export async function deletePhotoFromDb(id: string): Promise<void> {
  if (!hasIndexedDb()) return;
  try {
    const db = await openPhotoDb();
    await new Promise<void>((resolve) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      tx.objectStore(STORE_NAME).delete(id);
      tx.oncomplete = () => {
        db.close();
        resolve();
      };
      tx.onerror = () => {
        db.close();
        resolve();
      };
    });
  } catch {
    // Ignore storage cleanup errors
  }
}

export async function loadAllPhotosFromDb(): Promise<Record<string, string>> {
  if (!hasIndexedDb()) return {};
  try {
    const db = await openPhotoDb();
    return await new Promise((resolve) => {
      const out: Record<string, string> = {};
      const tx = db.transaction(STORE_NAME, 'readonly');
      const store = tx.objectStore(STORE_NAME);
      const req = store.openCursor();
      req.onsuccess = () => {
        const cursor = req.result;
        if (cursor) {
          if (typeof cursor.key === 'string' && typeof cursor.value === 'string') {
            out[cursor.key] = cursor.value;
          }
          cursor.continue();
        } else {
          db.close();
          resolve(out);
        }
      };
      req.onerror = () => {
        db.close();
        resolve(out);
      };
    });
  } catch {
    return {};
  }
}
