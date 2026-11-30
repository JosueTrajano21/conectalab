/* ============================================================================
   Conecta Lab · Paulista — Camada de persistência local (IndexedDB + fallback)
   Mantém contas, sessão ativa, negócios, vagas, mensagens, avaliações e relatórios.
   ============================================================================ */

const LabDB = (() => {
  const DB_NAME = 'conecta-lab-paulista-v2';
  const DB_VERSION = 1;
  const STORES = ['accounts', 'businesses', 'opportunities', 'records', 'studyLogs', 'messages', 'meta'];
  const LS_PREFIX = 'cl2_';
  let dbPromise = null;

  function lsRead(key, fallback) {
    try {
      const raw = localStorage.getItem(LS_PREFIX + key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function lsWrite(key, value) {
    try {
      localStorage.setItem(LS_PREFIX + key, JSON.stringify(value));
    } catch {
      /* ignore quota errors */
    }
  }

  function open() {
    if (!('indexedDB' in window)) return Promise.reject(new Error('IndexedDB indisponível'));
    if (!dbPromise) {
      dbPromise = new Promise((resolve, reject) => {
        const req = indexedDB.open(DB_NAME, DB_VERSION);
        req.onupgradeneeded = () => {
          const db = req.result;
          for (const store of STORES) {
            if (!db.objectStoreNames.contains(store)) {
              db.createObjectStore(store, { keyPath: 'id' });
            }
          }
        };
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => reject(req.error);
      });
    }
    return dbPromise;
  }

  async function getAll(storeName) {
    try {
      const db = await open();
      return await new Promise((resolve, reject) => {
        const req = db.transaction(storeName, 'readonly').objectStore(storeName).getAll();
        req.onsuccess = () => resolve(req.result || []);
        req.onerror = () => reject(req.error);
      });
    } catch {
      return lsRead('store_' + storeName, []);
    }
  }

  async function putItem(storeName, item) {
    const cached = lsRead('store_' + storeName, []);
    const idx = cached.findIndex(x => x.id === item.id);
    if (idx >= 0) cached[idx] = item;
    else cached.push(item);
    lsWrite('store_' + storeName, cached);

    try {
      const db = await open();
      await new Promise((resolve, reject) => {
        const tx = db.transaction(storeName, 'readwrite');
        tx.objectStore(storeName).put(item);
        tx.oncomplete = () => resolve(item);
        tx.onerror = () => reject(tx.error);
      });
    } catch {
      /* fallback already saved in localStorage */
    }
    return item;
  }

  async function deleteItem(storeName, id) {
    const cached = lsRead('store_' + storeName, []).filter(x => x.id !== id);
    lsWrite('store_' + storeName, cached);

    try {
      const db = await open();
      await new Promise((resolve, reject) => {
        const tx = db.transaction(storeName, 'readwrite');
        tx.objectStore(storeName).delete(id);
        tx.oncomplete = () => resolve();
        tx.onerror = () => reject(tx.error);
      });
    } catch {
      /* fallback updated */
    }
  }

  async function putMany(storeName, items) {
    for (const item of items) {
      await putItem(storeName, item);
    }
  }

  async function getMeta(id, fallback = null) {
    try {
      const db = await open();
      const row = await new Promise((resolve, reject) => {
        const req = db.transaction('meta', 'readonly').objectStore('meta').get(id);
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => reject(req.error);
      });
      return row ? row.value : lsRead('meta_' + id, fallback);
    } catch {
      return lsRead('meta_' + id, fallback);
    }
  }

  async function setMeta(id, value) {
    lsWrite('meta_' + id, value);
    try {
      const db = await open();
      await new Promise((resolve, reject) => {
        const tx = db.transaction('meta', 'readwrite');
        tx.objectStore('meta').put({ id, value });
        tx.oncomplete = () => resolve();
        tx.onerror = () => reject(tx.error);
      });
    } catch {
      /* saved to ls */
    }
  }

  async function bootstrap() {
    const seeded = await getMeta('seeded_v2', false);
    if (!seeded) {
      await putMany('accounts', CLData.SEED_ACCOUNTS);
      await putMany('businesses', CLData.BUSINESSES);
      await putMany('opportunities', CLData.OPPORTUNITIES);
      await putMany('records', CLData.DEFAULT_COMPANY_RECORDS);
      await putMany('studyLogs', CLData.DEFAULT_CLIENT_STUDY_LOGS);
      await putItem('messages', {
        id: 'msg-welcome-padaria',
        businessId: 'padaria',
        senderRole: 'company',
        senderName: 'Padaria Aurora',
        text: 'Olá! Seja bem-vindo à Padaria Aurora. Como podemos ajudar com seu pedido ou kit de café?',
        timestamp: 'Hoje · 09:15'
      });
      await setMeta('seeded_v2', true);
    }

    const [accounts, businesses, opportunities, records, studyLogs, messages, sessionId] = await Promise.all([
      getAll('accounts'),
      getAll('businesses'),
      getAll('opportunities'),
      getAll('records'),
      getAll('studyLogs'),
      getAll('messages'),
      getMeta('sessionAccountId', null)
    ]);

    return {
      accounts: accounts.length ? accounts : [...CLData.SEED_ACCOUNTS],
      businesses: businesses.length ? businesses : [...CLData.BUSINESSES],
      opportunities: opportunities.length ? opportunities : [...CLData.OPPORTUNITIES],
      records: records.length ? records : [...CLData.DEFAULT_COMPANY_RECORDS],
      studyLogs: studyLogs.length ? studyLogs : [...CLData.DEFAULT_CLIENT_STUDY_LOGS],
      messages,
      sessionAccountId: sessionId
    };
  }

  return {
    bootstrap,
    getAll,
    putItem,
    deleteItem,
    getMeta,
    setMeta
  };
})();
