export type StoredImage = {
  key: string;
  dataUrl: string;
  createdAt: string;
};

const DB_NAME = 'nava_paridhan_db';
const DB_VERSION = 1;
const STORE_NAME = 'product_images';

function openDB(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(DB_NAME, DB_VERSION);

    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME, { keyPath: 'key' });
      }
    };

    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

export async function saveImageDataUrls(dataUrls: string[]): Promise<string[]> {
  const db = await openDB();
  const keys: string[] = [];

  await new Promise<void>((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, 'readwrite');
    const store = tx.objectStore(STORE_NAME);

    for (const dataUrl of dataUrls) {
      const key = `img_${Date.now()}_${Math.random().toString(36).slice(2, 11)}`;
      const record: StoredImage = { key, dataUrl, createdAt: new Date().toISOString() };
      store.put(record);
      keys.push(key);
    }

    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });

  db.close();
  return keys;
}

export async function getImageDataUrls(keys: string[]): Promise<string[]> {
  if (!keys || keys.length === 0) return [];
  const db = await openDB();

  const results = await Promise.all(
    keys.map(
      (key) =>
        new Promise<string | null>((resolve) => {
          const tx = db.transaction(STORE_NAME, 'readonly');
          const store = tx.objectStore(STORE_NAME);
          const req = store.get(key);
          req.onsuccess = () => resolve((req.result as StoredImage | undefined)?.dataUrl ?? null);
          req.onerror = () => resolve(null);
        })
    )
  );

  db.close();
  return results.filter((x): x is string => typeof x === 'string');
}

export async function deleteImages(keys: string[]): Promise<void> {
  if (!keys || keys.length === 0) return;
  const db = await openDB();

  await new Promise<void>((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, 'readwrite');
    const store = tx.objectStore(STORE_NAME);

    for (const key of keys) store.delete(key);

    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });

  db.close();
}