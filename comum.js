// Funções usadas pela página dos alunos e pela área do gestor.

/** Chama o servidor (Google Apps Script). Envia texto JSON simples, sem cabeçalhos especiais, para o navegador não bloquear.
 *  O Google às vezes deixa uma resposta presa: se não responder no tempo limite, tenta de novo sozinho (até 3 vezes).
 *  Todas as ações podem ser repetidas sem duplicar nada, menos as da lista SEM_REPETIR. */
var SEM_REPETIR = ['criarSenha', 'removerInscricao', 'trocarSenha'];
var TEMPO_LONGO = ['importarAlunos', 'salvarUnidades', 'painel'];
function api(acao, dados, tentativa) {
  var cfg = window.UD_CONFIG || {};
  tentativa = tentativa || 0;
  if (!cfg.api || /COLE_AQUI/.test(cfg.api)) return Promise.reject(new Error('O endereço do servidor ainda não foi configurado (arquivo config.js).'));
  var ctrl = window.AbortController ? new AbortController() : null;
  var limite = setTimeout(function () { if (ctrl) ctrl.abort(); }, TEMPO_LONGO.indexOf(acao) >= 0 ? 45000 : 20000);
  return fetch(cfg.api, { method: 'POST', body: JSON.stringify(Object.assign({ acao: acao }, dados || {})), signal: ctrl ? ctrl.signal : undefined })
    .then(function (r) {
      if (!r.ok) throw new Error('o servidor respondeu ' + r.status);
      return r.json();
    })
    .then(function (j) { clearTimeout(limite); return j; }, function (e) {
      clearTimeout(limite);
      if (tentativa < 3 && SEM_REPETIR.indexOf(acao) < 0)
        return new Promise(function (ok) { setTimeout(ok, 800 + Math.random() * 1200); }).then(function () { return api(acao, dados, tentativa + 1); });
      if (e && e.name === 'AbortError') throw new Error('O servidor do Google demorou demais para responder. Tente de novo.');
      throw e;
    });
}

/** Cria um elemento: h('div', {class:'x', text:'oi', onclick: f}, [filhos]) */
function h(tag, attrs, filhos) {
  var el = document.createElement(tag);
  Object.keys(attrs || {}).forEach(function (k) {
    var v = attrs[k];
    if (v === null || v === undefined || v === false) return;
    if (k.slice(0, 2) === 'on') el[k] = v;
    else if (k === 'text') el.textContent = v;
    else if (k === 'value' || k === 'checked' || k === 'disabled') el[k] = v;
    else el.setAttribute(k, v === true ? '' : v);
  });
  [].concat(filhos || []).forEach(function (f) { if (f) el.appendChild(typeof f === 'string' ? document.createTextNode(f) : f); });
  return el;
}

function porTitulo(a, b) { return a.titulo.localeCompare(b.titulo, 'pt-BR'); }
function semAcento(s) { return String(s == null ? '' : s).replace(/\s+/g, ' ').trim().normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase(); }

/** Cor de cada unidade, estável pelo código (mesma cor na vitrine, no detalhe e no PDF). */
var PALETA = ['#2f9e41', '#1f7a8c', '#7b4fa8', '#c2571a', '#b0306a', '#3c6fc9', '#8a6d1c', '#0f8a6b', '#a23b3b', '#4a5fb0', '#6d8a1c', '#c23f8f'];
function corUD(id) { var n = 0; String(id).split('').forEach(function (c) { n = (n * 31 + c.charCodeAt(0)) % 9973; }); return PALETA[n % PALETA.length]; }
function capaUD(id) { var c = corUD(id); return 'background:linear-gradient(135deg,' + c + ' 0%,' + c + 'cc 100%)'; }

/** ['1','2'] -> '1ª e 2ª séries'; [] -> 'Todas as séries' */
function textoSeries(ss) {
  if (!ss || !ss.length) return 'Todas as séries';
  var t = ss.map(function (s) { return s + 'ª'; });
  return (t.length > 1 ? t.slice(0, -1).join(', ') + ' e ' + t[t.length - 1] : t[0]) + ' série' + (t.length > 1 ? 's' : '');
}
function publicoUD(u) { return textoSeries(u.series) + (u.cursos && u.cursos.length ? ' · ' + u.cursos.join(', ') : ''); }

/** Entrega um arquivo ao usuário (download). */
function baixar(blob, nome) {
  var a = h('a', { href: URL.createObjectURL(blob), download: nome });
  document.body.appendChild(a); a.click();
  setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 2000);
}
