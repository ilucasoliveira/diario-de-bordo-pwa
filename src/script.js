'use strict';
const STORAGE_KEY = 'diario-de-bordo.entries.v1';
const form = document.querySelector('#entry-form');
const titleInput = document.querySelector('#title');
const descriptionInput = document.querySelector('#description');
const dateInput = document.querySelector('#date');
const list = document.querySelector('#entries-list');
const template = document.querySelector('#entry-template');
const feedback = document.querySelector('#feedback');
const installButton = document.querySelector('#install');
let entries = [];
let storageReadable = true;
let installPrompt = null;

function notify(message, error = false) {
  feedback.textContent = message;
  feedback.classList.toggle('error', error);
}
function today() {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
}
function loadEntries() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const parsed = raw === null ? [] : JSON.parse(raw);
    if (!Array.isArray(parsed) || !parsed.every(e => e && typeof e.id === 'string' && typeof e.title === 'string' && typeof e.description === 'string' && typeof e.date === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(e.date))) throw new Error('Dados inválidos');
    entries = parsed;
    storageReadable = true;
  } catch {
    storageReadable = false;
    notify('Não foi possível ler os registros. Os dados existentes não serão sobrescritos.', true);
  }
}
function persist(next) {
  if (!storageReadable) { notify('Armazenamento indisponível ou inválido. Não foi possível salvar.', true); return false; }
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(next)); entries = next; return true; }
  catch { notify('Não foi possível salvar. Verifique o espaço e as permissões do navegador.', true); return false; }
}
function render() {
  list.replaceChildren();
  document.querySelector('#empty').hidden = entries.length > 0;
  document.querySelector('#count').textContent = `${entries.length} ${entries.length === 1 ? 'registro' : 'registros'}`;
  const ordered = [...entries].sort((a, b) => b.date.localeCompare(a.date));
  for (const entry of ordered) {
    const node = template.content.cloneNode(true);
    node.querySelector('h3').textContent = entry.title;
    node.querySelector('p').textContent = entry.description;
    const time = node.querySelector('time');
    time.dateTime = entry.date;
    const [year, month, day] = entry.date.split('-');
    time.textContent = `${day}/${month}/${year}`;
    const button = node.querySelector('button');
    button.setAttribute('aria-label', `Remover entrada: ${entry.title}`);
    button.addEventListener('click', () => {
      if (!window.confirm(`Remover a entrada “${entry.title}”?`)) return;
      if (persist(entries.filter(e => e.id !== entry.id))) {
        render(); notify('Entrada removida.'); titleInput.focus();
      }
    });
    list.append(node);
  }
}
form.addEventListener('submit', event => {
  event.preventDefault();
  const title = titleInput.value.trim();
  const description = descriptionInput.value.trim();
  const date = dateInput.value;
  if (!title || !description || !date) { notify('Preencha todos os campos.', true); return; }
  const entry = { id: crypto.randomUUID(), title, description, date };
  if (persist([entry, ...entries])) {
    render(); form.reset(); dateInput.value = today(); notify('Entrada registrada!'); titleInput.focus();
  }
});
window.addEventListener('storage', event => {
  if (event.key === STORAGE_KEY || event.key === null) { loadEntries(); render(); }
});
function updateConnection() {
  const element = document.querySelector('#connection');
  element.textContent = navigator.onLine ? 'Online' : 'Offline';
  element.classList.toggle('offline', !navigator.onLine);
}
window.addEventListener('online', updateConnection);
window.addEventListener('offline', updateConnection);
window.addEventListener('beforeinstallprompt', event => {
  event.preventDefault(); installPrompt = event; installButton.hidden = false;
});
installButton.addEventListener('click', async () => {
  if (!installPrompt) return;
  const prompt = installPrompt;
  installPrompt = null; installButton.hidden = true;
  try { await prompt.prompt(); await prompt.userChoice; }
  catch { notify('Não foi possível abrir a instalação. Use o menu do navegador.', true); }
});
window.addEventListener('appinstalled', () => {
  installPrompt = null; installButton.hidden = true; notify('Aplicativo instalado!');
});
async function registerWorker() {
  const status = document.querySelector('#offline-ready');
  if (!('serviceWorker' in navigator)) { status.textContent = 'Acesso offline indisponível neste contexto.'; return; }
  try {
    await navigator.serviceWorker.register('./service-worker.js');
    await navigator.serviceWorker.ready;
    status.textContent = 'Disponível offline neste dispositivo.';
  } catch { status.textContent = 'Não foi possível preparar o acesso offline.'; }
}
dateInput.value = today(); loadEntries(); render(); updateConnection(); registerWorker();
