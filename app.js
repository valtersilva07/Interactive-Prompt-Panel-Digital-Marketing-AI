/* ============================================================
   NEXUS MARKETING INTELLIGENCE PANEL
   app.js — Interactions & Prompt Builder Logic
   ============================================================ */

'use strict';

/* ---------- State ---------- */
const chipSelections = {};

/* ---------- Tab Navigation ---------- */

/**
 * Switches the active section panel and highlights the
 * corresponding navigation tab.
 * @param {number} n - Section number (1–10)
 */
function switchTab(n) {
  document.querySelectorAll('.section-panel')
    .forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.tab-btn')
    .forEach(b => b.classList.remove('active'));

  document.getElementById('sec' + n).classList.add('active');
  document.querySelector('[data-sec="' + n + '"]').classList.add('active');
}

/* ---------- Clipboard ---------- */

/**
 * Copies the prompt text of a card to the clipboard and
 * shows a brief visual confirmation.
 * @param {HTMLElement} btn - The copy button that was clicked
 */
function copyPrompt(btn) {
  const text = btn.closest('.prompt-card')
    .querySelector('.prompt-text').innerText;

  navigator.clipboard.writeText(text).then(() => {
    btn.textContent = '✓ OK';
    btn.classList.add('copied');
    setTimeout(() => {
      btn.textContent = 'COPIAR';
      btn.classList.remove('copied');
    }, 2000);
    showToast();
  });
}

/**
 * Briefly shows the "copied" toast notification.
 */
function showToast() {
  const toast = document.getElementById('toast');
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 2500);
}

/* ---------- Chip Selector ---------- */

/**
 * Toggles a chip's selected state within its named group.
 * Multiple chips in the same group can be active simultaneously.
 * @param {HTMLElement} el    - The chip element clicked
 * @param {string}      group - Logical group name
 */
function toggleChip(el, group) {
  if (!chipSelections[group]) chipSelections[group] = new Set();

  const val = el.textContent.trim();

  if (chipSelections[group].has(val)) {
    chipSelections[group].delete(val);
    el.classList.remove('sel');
  } else {
    chipSelections[group].add(val);
    el.classList.add('sel');
  }
}

/* ---------- Builder Helpers ---------- */

/**
 * Clears the output area of a builder section.
 * @param {string} id - Element ID of the output area
 */
function clearBuilder(id) {
  document.getElementById(id).innerHTML =
    '<span class="output-empty">Selecione opções acima e clique em GERAR PROMPT...</span>';
}

/**
 * Reads selected chips for a given group and returns a
 * formatted string, or a placeholder if none are selected.
 * @param {string} group       - Chip group name
 * @param {string} placeholder - Fallback text
 * @returns {string}
 */
function getSelection(group, placeholder) {
  const sel = chipSelections[group];
  return (sel && sel.size > 0)
    ? [...sel].join(', ')
    : placeholder;
}

/* ---------- Prompt Builders ---------- */

/**
 * Section 1 — Trends prompt builder.
 * Assembles a structured prompt from the selected sector
 * and objective chips.
 */
function buildPrompt1() {
  const setor   = getSelection('setor',   '[SEU SETOR]');
  const objetivo = getSelection('objetivo', '[SEU OBJETIVO]');

  const prompt =
`Você é um estrategista sênior de marketing digital especializado em ${setor}.

Identifique as 5 principais tendências emergentes em marketing digital para este setor em 2025, com foco em: ${objetivo}.

Para cada tendência forneça:
1. Nome e descrição da tendência
2. Por que é relevante agora (janela de oportunidade)
3. Exemplos de marcas que já estão aplicando
4. Plano de ação prático para os próximos 30 dias
5. Métricas para medir sucesso

Seja específico, prático e orientado a resultados mensuráveis.`;

  document.getElementById('builder1-output').textContent = prompt;
}

/**
 * Section 10 — Resource search prompt builder.
 * Assembles a prompt to search for learning resources
 * based on type and experience level.
 */
function buildPrompt10() {
  const recurso = getSelection('recurso', 'recurso de aprendizado');
  const nivel   = getSelection('nivel',   'qualquer nível');

  const prompt =
`Recomende os melhores recursos de "${recurso}" para aprender IA aplicada ao Marketing Digital para nível "${nivel}".

Para cada recurso recomendado:
- Nome completo e link/plataforma
- Por que é um dos melhores para este nível
- Quanto tempo leva para completar
- O que você conseguirá fazer após completar
- Se é gratuito ou pago (e quanto custa)

Priorize recursos atualizados (2023-2025) e com alta reputação na comunidade.`;

  document.getElementById('builder10-output').textContent = prompt;
}
