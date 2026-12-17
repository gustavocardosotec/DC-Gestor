// Tema claro/escuro, tela de abertura, animação de troca de tela e aviso de nova versão.
import { VERSAO_APP } from '../version.js';

const CHAVE = 'dcg:tema';
const raiz = document.documentElement;
const meta = document.querySelector('meta[name="theme-color"]');
const COR = { escuro: '#0A1020', claro: '#F4F6FA' };

function aplicar(tema) {
  raiz.dataset.tema = tema;
  if (meta) meta.setAttribute('content', COR[tema]);
  const b = document.getElementById('btn-tema');
  if (b) { b.textContent = tema === 'escuro' ? '☀️' : '🌙'; b.setAttribute('aria-label', tema === 'escuro' ? 'Usar tema claro' : 'Usar tema escuro'); }
}
let atual = 'escuro';
try { atual = localStorage.getItem(CHAVE) || 'escuro'; } catch { /* sem armazenamento */ }
aplicar(atual);

document.addEventListener('click', (ev) => {
  const alvo = ev.target instanceof Element ? ev.target : null;
  if (!alvo) return;
  if (alvo.closest('#btn-tema')) {
    atual = atual === 'escuro' ? 'claro' : 'escuro';
    try { localStorage.setItem(CHAVE, atual); } catch { /* ignora */ }
    aplicar(atual);
    return;
  }
  if (alvo.closest('[data-acao="aba"]')) {
    const c = document.getElementById('conteudo');
    if (!c) return;
    c.classList.remove('troca');
    void c.offsetWidth;
    c.classList.add('troca');
  }
  if (alvo.closest('#btn-atualizar')) {
    (async () => {
      try { for (const n of await caches.keys()) if (n.startsWith('dc-gestor-')) await caches.delete(n); } catch { /* ignora */ }
      location.reload();
    })();
  }
});

// Tela de abertura: some assim que o app (ou o login) aparece
const splash = document.getElementById('splash');
function esconderSplash() {
  if (!splash || splash.classList.contains('some')) return;
  splash.classList.add('some');
  setTimeout(() => splash.remove(), 320);
  aplicar(atual);
}
const vigiar = () => ['app', 'tela-login'].some((id) => { const e = document.getElementById(id); return e && !e.classList.contains('hidden'); });
if (splash) {
  const obs = new MutationObserver(() => { if (vigiar()) { obs.disconnect(); esconderSplash(); } });
  obs.observe(document.body, { subtree: true, attributes: true, attributeFilter: ['class'] });
  setTimeout(esconderSplash, 4000);
}

// Aviso de nova versão (compara version.json do servidor com a versão carregada)
async function checarVersao() {
  try {
    const r = await fetch('version.json?t=' + Date.now(), { cache: 'no-store' });
    if (!r.ok) return;
    const { version } = await r.json();
    if (version && version !== VERSAO_APP && !document.getElementById('aviso-versao')) {
      const d = document.createElement('div');
      d.id = 'aviso-versao';
      d.innerHTML = '<span>✨ Nova versão disponível</span><button id="btn-atualizar" type="button">Atualizar</button>';
      document.body.appendChild(d);
    }
  } catch { /* offline */ }
}
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') checarVersao(); });
setTimeout(checarVersao, 3000);
