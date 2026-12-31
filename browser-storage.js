// Lets the tracker run on any web host: entries and the savings goal are kept
// in this browser's localStorage, and CSV files download directly.
(() => {
  const PREFIX = 'finance-tracker:';
  const watchers = {};

  const read = path => JSON.parse(localStorage.getItem(PREFIX + path) || '{}');
  const notify = path => {
    const docs = Object.entries(read(path)).map(([id, data]) => ({ id, data: () => data }));
    (watchers[path] || []).forEach(fn => fn({ docs }));
  };
  const change = (path, edit) => {
    const all = read(path);
    edit(all);
    localStorage.setItem(PREFIX + path, JSON.stringify(all));
    notify(path);
  };

  const collection = path => ({
    doc: id => ({
      set: async data => change(path, all => { all[id] = data; }),
      delete: async () => change(path, all => { delete all[id]; })
    }),
    onSnapshot(fn, onError) {
      (watchers[path] ||= []).push(fn);
      setTimeout(() => { try { notify(path); } catch (e) { onError?.(e); } });
    }
  });

  // Keep other open tabs up to date
  addEventListener('storage', e => {
    if (e.key?.startsWith(PREFIX)) notify(e.key.slice(PREFIX.length));
  });

  const save = async ({ filename, data }) => {
    const link = document.createElement('a');
    link.href = URL.createObjectURL(new Blob([data], { type: 'text/csv;charset=utf-8' }));
    link.download = filename;
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 10000);
  };

  const services = { db: { collection }, user: { id: async () => 'me' }, downloads: { save } };
  window.claude = { use: async name => services[name] ?? null };
})();
