// Standalone Base44 client — localStorage-backed mock SDK.
// Works fully offline. No account or platform connection needed.

const makeEntityStore = (name) => {
  const key = `cg_entity_${name}`;
  const load = () => { try { return JSON.parse(localStorage.getItem(key) || '[]'); } catch { return []; } };
  const save = (data) => localStorage.setItem(key, JSON.stringify(data));

  return {
    list: async (sort, limit) => { let rows = load(); if (limit) rows = rows.slice(0, limit); return rows; },
    filter: async (query) => load().filter(row => Object.entries(query).every(([k, v]) => row[k] === v)),
    create: async (data) => {
      const rows = load();
      const record = { ...data, id: crypto.randomUUID(), created_date: new Date().toISOString(), updated_date: new Date().toISOString() };
      rows.unshift(record); save(rows); return record;
    },
    bulkCreate: async (items) => {
      const rows = load();
      const created = items.map(d => ({ ...d, id: crypto.randomUUID(), created_date: new Date().toISOString(), updated_date: new Date().toISOString() }));
      rows.unshift(...created); save(rows); return created;
    },
    update: async (id, data) => {
      const rows = load();
      const idx = rows.findIndex(r => r.id === id);
      if (idx !== -1) { rows[idx] = { ...rows[idx], ...data, updated_date: new Date().toISOString() }; save(rows); return rows[idx]; }
      return null;
    },
    delete: async (id) => { save(load().filter(r => r.id !== id)); },
    schema: async () => ({}),
    subscribe: () => () => {},
  };
};

const buildEmpty = (schema) => {
  if (!schema || !schema.type) return null;
  if (schema.type === 'object') { const o = {}; for (const [k, v] of Object.entries(schema.properties || {})) o[k] = buildEmpty(v); return o; }
  if (schema.type === 'array') return [];
  if (schema.type === 'string') return schema.enum ? schema.enum[0] : 'Offline mode — connect Base44 for AI features.';
  if (schema.type === 'number') return 0;
  if (schema.type === 'boolean') return false;
  return null;
};

export const base44 = {
  entities: new Proxy({}, { get: (_, name) => makeEntityStore(name) }),
  auth: { me: async () => null, logout: () => {}, redirectToLogin: () => {}, isAuthenticated: async () => false, updateMe: async () => {} },
  integrations: {
    Core: {
      InvokeLLM: async ({ prompt, response_json_schema }) => response_json_schema ? buildEmpty(response_json_schema) : 'Offline mode — connect Base44 for AI features.',
      SendEmail: async () => ({ ok: true }),
      UploadFile: async () => ({ file_url: '' }),
      GenerateImage: async () => ({ url: '' }),
      GenerateSpeech: async () => ({ url: '' }),
      ExtractDataFromUploadedFile: async () => ({ status: 'error', details: 'Offline mode', output: null }),
    },
  },
  analytics: { track: () => {} },
  agents: {
    createConversation: async () => ({ id: crypto.randomUUID(), messages: [] }),
    listConversations: async () => [],
    getConversation: async () => ({ id: '', messages: [] }),
    updateConversation: async () => {},
    addMessage: async () => {},
    subscribeToConversation: () => () => {},
    getWhatsAppConnectURL: () => '#',
    getTelegramConnectURL: () => '#',
  },
  users: { inviteUser: async () => {} },
};
