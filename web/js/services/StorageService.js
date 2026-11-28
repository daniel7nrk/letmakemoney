// Offline Storage Service with IndexedDB and localStorage Fallback
import { DEFAULT_CATEGORIES, INITIAL_TRANSACTIONS, INITIAL_SCAM_ALERTS } from '../models/DefaultData.js';

class StorageService {
  constructor() {
    this.dbName = 'PromptPayWebDB';
    this.version = 1;
    this.db = null;
    this.ready = this.init();
  }

  async init() {
    if (!window.indexedDB) {
      console.warn('IndexedDB not supported, falling back to localStorage');
      this.initLocalStorageDefaults();
      return;
    }

    return new Promise((resolve, reject) => {
      const request = indexedDB.open(this.dbName, this.version);

      request.onupgradeneeded = (e) => {
        const db = e.target.result;
        if (!db.objectStoreNames.contains('transactions')) {
          db.createObjectStore('transactions', { keyPath: 'id' });
        }
        if (!db.objectStoreNames.contains('categories')) {
          db.createObjectStore('categories', { keyPath: 'id' });
        }
        if (!db.objectStoreNames.contains('scam_alerts')) {
          db.createObjectStore('scam_alerts', { keyPath: 'id' });
        }
        if (!db.objectStoreNames.contains('settings')) {
          db.createObjectStore('settings', { keyPath: 'key' });
        }
      };

      request.onsuccess = async (e) => {
        this.db = e.target.result;
        await this.seedInitialDataIfEmpty();
        resolve();
      };

      request.onerror = (e) => {
        console.error('IndexedDB open error:', e);
        this.initLocalStorageDefaults();
        resolve();
      };
    });
  }

  initLocalStorageDefaults() {
    if (!localStorage.getItem('promptpay_categories')) {
      localStorage.setItem('promptpay_categories', JSON.stringify(DEFAULT_CATEGORIES));
    }
    if (!localStorage.getItem('promptpay_transactions')) {
      localStorage.setItem('promptpay_transactions', JSON.stringify([]));
    }
    if (!localStorage.getItem('promptpay_scam_alerts')) {
      localStorage.setItem('promptpay_scam_alerts', JSON.stringify([]));
    }
    if (!localStorage.getItem('promptpay_profile')) {
      localStorage.setItem('promptpay_profile', JSON.stringify({
        name: '',
        countryCode: 'RWANDA',
        currencyCode: 'RWF',
        scamFilteringEnabled: true,
        languageCode: 'en',
        lockMode: 'NONE',
        pinHash: ''
      }));
    }
  }

  async seedInitialDataIfEmpty() {
    const cats = await this.getAll('categories');
    if (cats.length === 0) {
      for (const cat of DEFAULT_CATEGORIES) {
        await this.put('categories', cat);
      }
    }

    const profile = await this.get('settings', 'user_profile');
    if (!profile) {
      await this.put('settings', {
        key: 'user_profile',
        name: '',
        countryCode: 'RWANDA',
        currencyCode: 'RWF',
        scamFilteringEnabled: true,
        languageCode: 'en',
        lockMode: 'NONE',
        pinHash: ''
      });
    }
  }

  // Generic IndexedDB operations
  async getAll(storeName) {
    if (!this.db) {
      const data = localStorage.getItem(`promptpay_${storeName}`);
      return data ? JSON.parse(data) : [];
    }
    return new Promise((resolve) => {
      const tx = this.db.transaction(storeName, 'readonly');
      const store = tx.objectStore(storeName);
      const req = store.getAll();
      req.onsuccess = () => resolve(req.result || []);
      req.onerror = () => resolve([]);
    });
  }

  async get(storeName, key) {
    if (!this.db) {
      const all = await this.getAll(storeName);
      return all.find(item => (item.id || item.key) === key) || null;
    }
    return new Promise((resolve) => {
      const tx = this.db.transaction(storeName, 'readonly');
      const store = tx.objectStore(storeName);
      const req = store.get(key);
      req.onsuccess = () => resolve(req.result || null);
      req.onerror = () => resolve(null);
    });
  }

  async put(storeName, item) {
    if (!this.db) {
      const all = await this.getAll(storeName);
      const idx = all.findIndex(x => (x.id || x.key) === (item.id || item.key));
      if (idx >= 0) all[idx] = item;
      else all.push(item);
      localStorage.setItem(`promptpay_${storeName}`, JSON.stringify(all));
      return item;
    }
    return new Promise((resolve, reject) => {
      const tx = this.db.transaction(storeName, 'readwrite');
      const store = tx.objectStore(storeName);
      const req = store.put(item);
      req.onsuccess = () => resolve(item);
      req.onerror = () => reject(req.error);
    });
  }

  async delete(storeName, key) {
    if (!this.db) {
      const all = await this.getAll(storeName);
      const filtered = all.filter(x => (x.id || x.key) !== key);
      localStorage.setItem(`promptpay_${storeName}`, JSON.stringify(filtered));
      return true;
    }
    return new Promise((resolve) => {
      const tx = this.db.transaction(storeName, 'readwrite');
      const store = tx.objectStore(storeName);
      const req = store.delete(key);
      req.onsuccess = () => resolve(true);
      req.onerror = () => resolve(false);
    });
  }

  // High-level accessors
  async getTransactions() {
    const list = await this.getAll('transactions');
    return list.sort((a, b) => b.dateEpochMillis - a.dateEpochMillis);
  }

  async addTransaction(tx) {
    return this.put('transactions', tx);
  }

  async updateTransaction(tx) {
    return this.put('transactions', tx);
  }

  async deleteTransaction(id) {
    return this.delete('transactions', id);
  }

  async clearTransactions() {
    if (!this.db) {
      localStorage.setItem('promptpay_transactions', JSON.stringify([]));
      return;
    }
    return new Promise((resolve) => {
      const tx = this.db.transaction('transactions', 'readwrite');
      const store = tx.objectStore('transactions');
      const req = store.clear();
      req.onsuccess = () => resolve();
      req.onerror = () => resolve();
    });
  }

  async clearAllUserData() {
    if (this.ready) {
      try {
        await this.ready;
      } catch (e) {}
    }
    if (this.db) {
      const stores = ['transactions', 'scam_alerts'];
      for (const s of stores) {
        if (this.db.objectStoreNames.contains(s)) {
          await new Promise((resolve) => {
            try {
              const tx = this.db.transaction(s, 'readwrite');
              const req = tx.objectStore(s).clear();
              req.onsuccess = () => resolve();
              req.onerror = () => resolve();
            } catch (e) {
              resolve();
            }
          });
        }
      }
    }
    try {
      localStorage.setItem('promptpay_transactions', JSON.stringify([]));
      localStorage.removeItem('promptpay_scam_alerts');
      localStorage.removeItem('promptpay:loans');
      localStorage.removeItem('rapport:notifications');
      localStorage.removeItem('rapport:supabase_family_users');
    } catch (e) {}
  }

  async getCategories() {
    return this.getAll('categories');
  }

  async saveCategory(cat) {
    return this.put('categories', cat);
  }

  async deleteCategory(id) {
    return this.delete('categories', id);
  }

  async getScamAlerts() {
    const list = await this.getAll('scam_alerts');
    return list.sort((a, b) => b.dateEpochMillis - a.dateEpochMillis);
  }

  async addScamAlert(alert) {
    return this.put('scam_alerts', alert);
  }

  async deleteScamAlert(id) {
    return this.delete('scam_alerts', id);
  }

  async getUserProfile() {
    const profile = await this.get('settings', 'user_profile');
    if (!profile) {
      return {
        name: '',
        countryCode: 'RWANDA',
        currencyCode: 'RWF',
        scamFilteringEnabled: true,
        languageCode: 'en',
        lockMode: 'NONE',
        pinHash: ''
      };
    }
    return {
      ...profile,
      languageCode: profile.languageCode || 'en',
      lockMode: profile.lockMode || 'NONE',
      pinHash: profile.pinHash || ''
    };
  }

  async saveUserProfile(profile) {
    return this.put('settings', { ...profile, key: 'user_profile' });
  }

  // Backup & Restore
  async exportBackup() {
    const transactions = await this.getTransactions();
    const categories = await this.getCategories();
    const scamAlerts = await this.getScamAlerts();
    const profile = await this.getUserProfile();

    const data = {
      version: 1,
      timestamp: Date.now(),
      profile,
      categories,
      transactions,
      scamAlerts
    };

    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `PromptPay_Backup_${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(a);
    a.click();
    setTimeout(() => {
      if (a.parentNode) a.parentNode.removeChild(a);
      URL.revokeObjectURL(url);
    }, 250);
  }

  parseCsvLine(line) {
    const result = [];
    let current = '';
    let inQuotes = false;
    for (let i = 0; i < line.length; i++) {
      const ch = line[i];
      if (ch === '"') {
        if (inQuotes && line[i + 1] === '"') {
          current += '"';
          i++;
        } else {
          inQuotes = !inQuotes;
        }
      } else if (ch === ',' && !inQuotes) {
        result.push(current);
        current = '';
      } else {
        current += ch;
      }
    }
    result.push(current);
    return result;
  }

  parseDateToEpoch(dateStr) {
    if (!dateStr) return Date.now();
    const trimmed = String(dateStr).trim();
    if (/^\d+$/.test(trimmed)) return Number(trimmed);
    // Handle "YYYY-MM-DD HH:mm:ss" by converting space to T for reliable parsing
    const normalized = /^\d{4}-\d{2}-\d{2} \d{2}:\d{2}/.test(trimmed)
      ? trimmed.replace(' ', 'T')
      : trimmed;
    const ms = Date.parse(normalized);
    return Number.isNaN(ms) ? Date.now() : ms;
  }

  normalizeImportedTx(raw) {
    const rawId = raw.id ?? raw.ID;
    const id = rawId !== undefined && rawId !== null && String(rawId).trim() !== ''
      ? (/^\d+$/.test(String(rawId).trim()) ? Number(String(rawId).trim()) : String(rawId).trim())
      : ('tx_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6));

    const dateEpochMillis = raw.dateEpochMillis
      ? Number(raw.dateEpochMillis)
      : this.parseDateToEpoch(raw.date || raw.Date);

    const rawType = String(raw.type ?? raw.Type ?? raw['type of the transaction'] ?? '').trim().toLowerCase();
    const isInflowType = rawType.includes('inflow') || rawType.includes('in flow') || rawType.includes('credit');
    let category = String(raw.category ?? raw.Category ?? 'Uncategorized').trim();
    if (isInflowType && (category === '' || category.toLowerCase() === 'uncategorized')) {
      category = 'Cash Inflow';
    }

    return {
      id,
      dateEpochMillis,
      updatedAtEpochMillis: Date.now(),
      merchant: String(raw.merchant ?? raw.Merchant ?? 'Unknown').trim(),
      description: String(raw.description ?? raw.Description ?? raw.merchant ?? raw.Merchant ?? '').trim(),
      category,
      type: isInflowType ? 'INFLOW' : undefined,
      source: String(raw.source ?? raw.Source ?? 'MANUAL').trim().toUpperCase(),
      status: String(raw.status ?? raw.Status ?? 'CONFIRMED').trim().toUpperCase(),
      amount: Number(raw.amount ?? raw.Amount ?? 0) || 0,
      currency: String(raw.currency ?? raw.Currency ?? 'RWF').trim(),
      fee: Number(raw.fee ?? raw.Fee ?? 0) || 0,
      feeCategory: String(raw.feeCategory ?? raw.FeeCategory ?? raw.fee_category ?? 'Transaction Fee').trim(),
      notes: String(raw.notes ?? raw.Notes ?? ''),
      paymentMethod: String(raw.paymentMethod ?? raw.payment_method ?? 'Mobile Money'),
      isSynced: false
    };
  }

  async importCsv(csvText) {
    try {
      const cleanText = String(csvText || '').replace(/^\uFEFF/, '');
      const lines = cleanText.split(/\r?\n/).filter(l => l.trim().length > 0);
      if (lines.length < 2) return { success: false, count: 0 };

      const headers = this.parseCsvLine(lines[0]).map(h => h.trim().toLowerCase());
      let importedCount = 0;

      for (let i = 1; i < lines.length; i++) {
        const cols = this.parseCsvLine(lines[i]);
        if (cols.length === 0 || cols.every(c => c.trim() === '')) continue;

        const rowObj = {};
        headers.forEach((h, idx) => {
          rowObj[h] = cols[idx] !== undefined ? cols[idx].trim() : '';
        });

        const tx = this.normalizeImportedTx({
          id: rowObj.id,
          date: rowObj.date,
          merchant: rowObj.merchant || rowObj['merchant / description'] || rowObj.description,
          description: rowObj.description || rowObj.merchant,
          category: rowObj.category,
          source: rowObj.source,
          status: rowObj.status,
          amount: rowObj.amount,
          currency: rowObj.currency,
          fee: rowObj.fee,
          feeCategory: rowObj.feecategory || rowObj.fee_category
        });

        await this.put('transactions', tx);
        importedCount++;
      }

      return { success: importedCount > 0, count: importedCount };
    } catch (err) {
      console.error('Import CSV error:', err);
      return { success: false, count: 0 };
    }
  }

  async importBackup(fileContent) {
    try {
      const trimmed = String(fileContent || '').replace(/^\uFEFF/, '').trim();
      if (!trimmed) return false;

      // Auto-detect CSV vs JSON
      if (!trimmed.startsWith('{') && !trimmed.startsWith('[')) {
        const res = await this.importCsv(trimmed);
        return res.success;
      }

      const data = JSON.parse(trimmed);

      // Android JSON export is a top-level array of transactions
      if (Array.isArray(data)) {
        for (const item of data) {
          const tx = this.normalizeImportedTx(item);
          await this.put('transactions', tx);
        }
        return true;
      }

      if (data.categories) {
        for (const c of data.categories) await this.put('categories', c);
      }
      if (data.transactions) {
        for (const t of data.transactions) {
          await this.put('transactions', this.normalizeImportedTx(t));
        }
      }
      if (data.scamAlerts) {
        for (const s of data.scamAlerts) await this.put('scam_alerts', s);
      }
      if (data.profile) {
        await this.saveUserProfile(data.profile);
      }
      return true;
    } catch (err) {
      console.error('Import backup error:', err);
      return false;
    }
  }
}

export const storage = new StorageService();
