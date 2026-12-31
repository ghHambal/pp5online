// หน้าจอฝั่งนักเรียน: ประเมินการสอนและร้องเรียนครูผู้สอน (Mobile-first App Shell)
import { showToast } from './ui.js'
import {
  TFB_PRIVACY_LABELS,
  TFB_STATUSES,
  TFB_TOPICS,
  formatTfbError,
  getTfbStudentHome,
  submitTfbComplaint,
  submitTfbEvaluation,
} from './teacher-feedback-api.js'

const _esc = value => String(value ?? '').replace(/[&<>"']/g, ch => ({
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#39;',
}[ch]))

const _fmtDate = iso => {
  if (!iso) return '—'
  try {
    return new Date(iso).toLocaleDateString('th-TH', { dateStyle: 'medium' })
  } catch {
    return String(iso)
  }
}

const _SCORE_LABELS = {
  1: 'ควรปรับปรุง',
  2: 'พอใช้',
  3: 'ปานกลาง',
  4: 'ดี',
  5: 'ดีมาก',
}

const _STATUS_STEPS = [
  { key: 'received', label: 'รับเรื่อง' },
  { key: 'reviewing', label: 'ตรวจสอบ' },
  { key: 'action_taken', label: 'ดำเนินการ' },
  { key: 'closed', label: 'ปิดเรื่อง' },
]

const _STATUS_META = {
  received: { color: '#0369A1', bg: '#E0F2FE', border: '#BAE6FD', step: 0 },
  reviewing: { color: '#B45309', bg: '#FFFBEB', border: '#FDE68A', step: 1 },
  action_taken: { color: '#0F766E', bg: '#F0FDFA', border: '#99F6E4', step: 2 },
  closed: { color: '#065F46', bg: '#ECFDF5', border: '#A7F3D0', step: 3 },
}

const _icon = (paths, size = 20, strokeWidth = 1.75) =>
  `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${strokeWidth}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths}</svg>`

const _ICONS = {
  back: _icon('<path d="m15 18-6-6 6-6"/>', 22, 2),
  chevron: _icon('<path d="m9 18 6-6-6-6"/>', 18, 2),
  shield: _icon('<path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z"/><path d="m9 12 2 2 4-4"/>', 18),
  lock: _icon('<rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 1 1 8 0v3"/>', 16),
  eyeOff: _icon('<path d="M9.88 9.88a3 3 0 1 0 4.24 4.24"/><path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68"/><path d="M6.61 6.61A13.53 13.53 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61"/><line x1="2" x2="22" y1="2" y2="22"/>', 18),
  book: _icon('<path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/>', 19),
  check: _icon('<path d="m5 12 5 5L20 7"/>', 16, 2.4),
  checkCircle: _icon('<circle cx="12" cy="12" r="9"/><path d="m8.5 12.5 2.5 2.5 4.5-5"/>', 30, 1.9),
  plus: _icon('<path d="M12 5v14M5 12h14"/>', 19, 2.2),
  copy: _icon('<rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>', 16),
  message: _icon('<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>', 20),
  clock: _icon('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>', 18),
  clipboard: _icon('<rect x="8" y="3" width="8" height="4" rx="1"/><path d="M16 5h2a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h2"/><path d="M9 12h6M9 16h4"/>', 18),
  users: _icon('<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>', 18),
  alert: _icon('<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><path d="M12 9v4M12 17h.01"/>', 18),
  heartOff: _icon('<path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z"/><path d="M12 8v4M12 16h.01"/>', 18),
  more: _icon('<circle cx="12" cy="12" r="9"/><path d="M8 12h.01M12 12h.01M16 12h.01"/>', 18),
  inbox: _icon('<polyline points="22 12 16 12 14 15 10 15 8 12 2 12"/><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/>', 28, 1.6),
  flag: _icon('<path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/><line x1="4" x2="4" y1="22" y2="15"/>', 16),
}

const _TOPIC_ICONS = {
  teaching_time: _ICONS.clock,
  teaching_grading: _ICONS.clipboard,
  treatment: _ICONS.users,
  bullying: _ICONS.alert,
  safety: _ICONS.heartOff,
  other: _ICONS.more,
}

function _injectStyles() {
  if (document.getElementById('tfb-student-styles')) return
  const style = document.createElement('style')
  style.id = 'tfb-student-styles'
  style.textContent = `
    .tfb-root {
      --tfb-bg: #F4F6F8;
      --tfb-surface: #FFFFFF;
      --tfb-line: #E5E7EB;
      --tfb-line-strong: #CBD5E1;
      --tfb-ink: #0F172A;
      --tfb-muted: #475569;
      --tfb-subtle: #64748B;
      --tfb-brand: #0D7A5F;
      --tfb-brand-dark: #095D48;
      --tfb-brand-soft: #ECFDF5;
      --tfb-brand-line: #A7F3D0;
      --tfb-amber: #B45309;
      --tfb-amber-soft: #FFFBEB;
      --tfb-amber-line: #FDE68A;
      --tfb-red: #DC2626;
      --tfb-red-soft: #FEF2F2;
      --tfb-red-line: #FECACA;
      font-family: 'Noto Sans Thai', 'Sarabun', -apple-system, BlinkMacSystemFont, sans-serif;
      background: var(--tfb-bg);
      color: var(--tfb-ink);
      min-height: 100%;
      display: flex;
      flex-direction: column;
      font-variant-numeric: tabular-nums;
      -webkit-tap-highlight-color: transparent;
    }
    .tfb-root ::selection { background: #A7F3D0; color: #064E3B; }
    .tfb-root { caret-color: var(--tfb-brand); }
    .tfb-root * { box-sizing: border-box; }
    .tfb-root button, .tfb-root input, .tfb-root textarea { font-family: inherit; }
    .tfb-root button:focus-visible, .tfb-root textarea:focus-visible, .tfb-root input:focus-visible {
      outline: 2.5px solid var(--tfb-brand);
      outline-offset: 2px;
    }
    .tfb-topbar {
      position: sticky;
      top: 0;
      z-index: 20;
      background: rgba(255,255,255,0.96);
      backdrop-filter: blur(10px);
      -webkit-backdrop-filter: blur(10px);
      border-bottom: 1px solid var(--tfb-line);
    }
    .tfb-topbar-inner {
      max-width: 640px;
      margin: 0 auto;
      padding: 6px 12px;
      min-height: 54px;
      display: flex;
      align-items: center;
      gap: 6px;
    }
    .tfb-icon-btn {
      width: 44px;
      height: 44px;
      margin-left: -6px;
      border-radius: 12px;
      border: 0;
      background: transparent;
      color: var(--tfb-ink);
      display: inline-flex;
      align-items: center;
      justify-content: center;
      flex: none;
      cursor: pointer;
      transition: background 150ms ease;
    }
    .tfb-icon-btn:active { background: #E2E8F0; }
    .tfb-top-titles { flex: 1; min-width: 0; }
    .tfb-top-title { font-size: 16px; font-weight: 700; line-height: 1.25; color: var(--tfb-ink); margin: 0; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .tfb-top-sub { font-size: 12px; color: var(--tfb-subtle); margin: 1px 0 0; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .tfb-top-action {
      min-height: 36px;
      padding: 0 12px;
      border-radius: 999px;
      border: 1px solid var(--tfb-amber-line);
      background: var(--tfb-amber-soft);
      color: var(--tfb-amber);
      font-size: 12px;
      font-weight: 600;
      display: inline-flex;
      align-items: center;
      gap: 5px;
      white-space: nowrap;
      flex: none;
      cursor: pointer;
    }
    .tfb-top-badge {
      padding: 3px 9px;
      border-radius: 999px;
      background: var(--tfb-brand-soft);
      color: #065F46;
      border: 1px solid var(--tfb-brand-line);
      font-size: 11px;
      font-weight: 600;
      flex: none;
    }
    .tfb-body {
      flex: 1;
      width: 100%;
      max-width: 640px;
      margin: 0 auto;
      padding: 14px 16px 28px;
    }
    .tfb-body.has-sticky-bar {
      padding-bottom: calc(96px + env(safe-area-inset-bottom));
    }
    .tfb-view { animation: tfbFade 180ms cubic-bezier(.2,.8,.2,1); }
    @keyframes tfbFade { from { opacity: .6; transform: translateY(4px); } to { opacity: 1; transform: none; } }

    .tfb-segmented {
      display: grid;
      grid-template-columns: 1fr 1fr;
      background: #E2E8F0;
      padding: 4px;
      border-radius: 14px;
      gap: 4px;
      margin-bottom: 14px;
    }
    .tfb-seg-btn {
      min-height: 44px;
      border: 0;
      border-radius: 10px;
      background: transparent;
      color: var(--tfb-muted);
      font-size: 14px;
      font-weight: 600;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 6px;
      cursor: pointer;
      transition: background 150ms ease, color 150ms ease;
    }
    .tfb-seg-btn.is-active {
      background: var(--tfb-surface);
      color: var(--tfb-ink);
      box-shadow: 0 1px 3px rgba(15,23,42,.08);
    }
    .tfb-seg-count {
      min-width: 22px;
      height: 20px;
      padding: 0 6px;
      border-radius: 999px;
      font-size: 11px;
      font-weight: 700;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      background: rgba(15,23,42,.08);
      color: var(--tfb-muted);
    }
    .tfb-seg-btn.is-active .tfb-seg-count { background: var(--tfb-brand-soft); color: #065F46; }
    .tfb-seg-count.is-alert { background: var(--tfb-amber); color: #FFFFFF; }

    .tfb-summary-strip {
      background: var(--tfb-surface);
      border: 1px solid var(--tfb-line);
      border-radius: 16px;
      padding: 14px 16px;
      margin-bottom: 14px;
    }
    .tfb-summary-row { display: flex; align-items: baseline; justify-content: space-between; gap: 10px; }
    .tfb-summary-title { font-size: 14px; font-weight: 700; color: var(--tfb-ink); margin: 0; }
    .tfb-summary-num { font-size: 13px; font-weight: 700; color: var(--tfb-brand); }
    .tfb-bar { height: 6px; background: #E2E8F0; border-radius: 999px; overflow: hidden; margin-top: 10px; }
    .tfb-bar > span { display: block; height: 100%; background: var(--tfb-brand); border-radius: 999px; transition: width 220ms ease-out; }
    .tfb-privacy-inline {
      display: flex;
      align-items: center;
      gap: 7px;
      margin-top: 10px;
      padding-top: 10px;
      border-top: 1px solid #F1F5F9;
      font-size: 12px;
      color: var(--tfb-muted);
      line-height: 1.45;
    }
    .tfb-privacy-inline svg { color: var(--tfb-brand); flex: none; }

    .tfb-section-title { font-size: 14px; font-weight: 700; color: var(--tfb-ink); margin: 18px 0 8px 2px; }
    .tfb-group-list {
      background: var(--tfb-surface);
      border: 1px solid var(--tfb-line);
      border-radius: 16px;
      overflow: hidden;
    }
    .tfb-row {
      width: 100%;
      min-height: 64px;
      padding: 12px 14px;
      border: 0;
      border-bottom: 1px solid #F1F5F9;
      background: transparent;
      display: flex;
      align-items: center;
      gap: 12px;
      text-align: left;
      cursor: pointer;
      transition: background 140ms ease;
    }
    .tfb-row:last-child { border-bottom: 0; }
    .tfb-row:active { background: #F1F5F9; }
    .tfb-row-icon {
      width: 40px;
      height: 40px;
      border-radius: 12px;
      background: #F1F5F9;
      color: var(--tfb-muted);
      display: grid;
      place-items: center;
      flex: none;
    }
    .tfb-row-icon.is-done { background: var(--tfb-brand-soft); color: var(--tfb-brand); }
    .tfb-row-icon.is-warn { background: var(--tfb-amber-soft); color: var(--tfb-amber); }
    .tfb-row-main { flex: 1; min-width: 0; }
    .tfb-row-title {
      display: -webkit-box;
      -webkit-line-clamp: 2;
      -webkit-box-orient: vertical;
      overflow: hidden;
      font-size: 14.5px;
      font-weight: 600;
      line-height: 1.35;
      color: var(--tfb-ink);
    }
    .tfb-row-sub {
      display: block;
      font-size: 12px;
      line-height: 1.4;
      color: var(--tfb-subtle);
      margin-top: 2px;
      overflow-wrap: anywhere;
    }
    .tfb-row-trail { display: inline-flex; align-items: center; gap: 4px; flex: none; color: #94A3B8; }
    .tfb-pill {
      display: inline-flex;
      align-items: center;
      gap: 4px;
      padding: 3px 9px;
      border-radius: 999px;
      font-size: 11.5px;
      font-weight: 600;
      white-space: nowrap;
      border: 1px solid transparent;
    }
    .tfb-pill.is-done { background: var(--tfb-brand-soft); color: #065F46; border-color: var(--tfb-brand-line); }
    .tfb-pill.is-pending { background: #F1F5F9; color: var(--tfb-muted); }

    .tfb-cta-card {
      width: 100%;
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 14px 16px;
      border-radius: 16px;
      border: 1px solid var(--tfb-amber-line);
      background: var(--tfb-amber-soft);
      color: #78350F;
      text-align: left;
      cursor: pointer;
      transition: transform 140ms ease, background 140ms ease;
    }
    .tfb-cta-card:active { transform: scale(0.99); }
    .tfb-cta-icon {
      width: 42px;
      height: 42px;
      border-radius: 12px;
      background: #FFFFFF;
      color: var(--tfb-amber);
      display: grid;
      place-items: center;
      flex: none;
    }

    .tfb-eval-progress-head {
      position: sticky;
      top: 54px;
      z-index: 10;
      background: rgba(244,246,248,0.96);
      backdrop-filter: blur(8px);
      -webkit-backdrop-filter: blur(8px);
      border-bottom: 1px solid rgba(229,231,235,0.85);
      padding: 10px 16px 10px;
      margin: -14px -16px 12px;
    }
    .tfb-q-list { display: grid; gap: 12px; }
    .tfb-q-card {
      background: var(--tfb-surface);
      border: 1px solid var(--tfb-line);
      border-radius: 16px;
      padding: 16px;
    }
    .tfb-q-text { font-size: 15px; font-weight: 600; line-height: 1.5; color: var(--tfb-ink); margin: 0 0 12px; }
    .tfb-scale { display: grid; grid-template-columns: repeat(5, 1fr); gap: 8px; }
    .tfb-scale-btn {
      min-height: 48px;
      border-radius: 12px;
      border: 1px solid var(--tfb-line-strong);
      background: var(--tfb-surface);
      color: var(--tfb-ink);
      font-size: 16px;
      font-weight: 700;
      cursor: pointer;
      transition: background 140ms ease, border-color 140ms ease, color 140ms ease, transform 120ms ease;
    }
    .tfb-scale-btn:active { transform: scale(0.95); }
    .tfb-scale-btn.is-selected {
      background: var(--tfb-brand);
      border-color: var(--tfb-brand);
      color: #FFFFFF;
    }
    .tfb-q-foot {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      margin-top: 10px;
      min-height: 36px;
    }
    .tfb-scale-meaning { font-size: 12.5px; color: var(--tfb-subtle); font-weight: 500; }
    .tfb-scale-meaning.is-set { color: var(--tfb-brand); font-weight: 600; }
    .tfb-na-btn {
      min-height: 36px;
      padding: 0 12px;
      border-radius: 999px;
      border: 1px solid var(--tfb-line);
      background: #F8FAFC;
      color: var(--tfb-muted);
      font-size: 12px;
      font-weight: 600;
      cursor: pointer;
      transition: background 140ms ease, border-color 140ms ease, color 140ms ease;
    }
    .tfb-na-btn.is-selected {
      background: #E2E8F0;
      border-color: #94A3B8;
      color: var(--tfb-ink);
    }

    .tfb-field { margin-top: 16px; }
    .tfb-label-row { display: flex; justify-content: space-between; align-items: baseline; gap: 8px; margin-bottom: 8px; }
    .tfb-label { font-size: 14px; font-weight: 700; color: var(--tfb-ink); }
    .tfb-counter { font-size: 12px; color: var(--tfb-subtle); }
    .tfb-textarea {
      width: 100%;
      min-height: 112px;
      border-radius: 14px;
      border: 1px solid var(--tfb-line-strong);
      background: var(--tfb-surface);
      padding: 12px 14px;
      font-size: 16px;
      line-height: 1.5;
      color: var(--tfb-ink);
      resize: vertical;
    }
    .tfb-textarea::placeholder { color: #94A3B8; }
    .tfb-helper { font-size: 12px; color: var(--tfb-subtle); margin-top: 6px; line-height: 1.45; }

    .tfb-topic-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px; }
    .tfb-topic-card {
      min-height: 60px;
      padding: 10px 11px;
      border-radius: 14px;
      border: 1px solid var(--tfb-line);
      background: var(--tfb-surface);
      color: var(--tfb-ink);
      display: flex;
      align-items: center;
      gap: 9px;
      text-align: left;
      font-size: 12.5px;
      font-weight: 600;
      line-height: 1.32;
      cursor: pointer;
      transition: border-color 140ms ease, background 140ms ease;
    }
    .tfb-topic-text { display: flex; flex-direction: column; min-width: 0; }
    .tfb-topic-text strong { font-weight: 600; color: inherit; }
    .tfb-topic-text small { font-size: 11.5px; font-weight: 500; color: var(--tfb-subtle); margin-top: 1px; }
    .tfb-topic-card.is-selected .tfb-topic-text small { color: #047857; }
    .tfb-topic-card svg { color: var(--tfb-subtle); flex: none; }
    .tfb-topic-card.is-selected {
      border-color: var(--tfb-brand);
      background: var(--tfb-brand-soft);
      color: #065F46;
    }
    .tfb-topic-card.is-selected svg { color: var(--tfb-brand); }

    .tfb-chips { display: flex; gap: 8px; overflow-x: auto; padding-bottom: 4px; scrollbar-width: none; }
    .tfb-chips::-webkit-scrollbar { display: none; }
    .tfb-chip {
      flex: none;
      min-height: 40px;
      padding: 0 14px;
      border-radius: 999px;
      border: 1px solid var(--tfb-line-strong);
      background: var(--tfb-surface);
      color: var(--tfb-muted);
      font-size: 13px;
      font-weight: 600;
      white-space: nowrap;
      cursor: pointer;
    }
    .tfb-chip.is-selected {
      background: var(--tfb-ink);
      border-color: var(--tfb-ink);
      color: #FFFFFF;
    }

    .tfb-choice-list { display: grid; gap: 8px; }
    .tfb-choice-card {
      display: flex;
      align-items: flex-start;
      gap: 12px;
      padding: 13px 14px;
      border-radius: 14px;
      border: 1px solid var(--tfb-line);
      background: var(--tfb-surface);
      cursor: pointer;
      transition: border-color 140ms ease, background 140ms ease;
    }
    .tfb-choice-card.is-selected { border-color: var(--tfb-brand); background: var(--tfb-brand-soft); }
    .tfb-choice-card input { accent-color: var(--tfb-brand); width: 18px; height: 18px; margin-top: 2px; flex: none; }
    .tfb-choice-card strong { display: block; font-size: 14px; color: var(--tfb-ink); }
    .tfb-choice-card small { display: block; font-size: 12.5px; color: var(--tfb-muted); line-height: 1.45; margin-top: 2px; }

    .tfb-switch-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      padding: 14px;
      border-radius: 14px;
      border: 1px solid var(--tfb-line);
      background: var(--tfb-surface);
      cursor: pointer;
    }
    .tfb-switch-row.is-urgent { border-color: var(--tfb-red-line); background: var(--tfb-red-soft); }
    .tfb-switch-track {
      width: 48px;
      height: 28px;
      border-radius: 999px;
      background: #CBD5E1;
      padding: 3px;
      flex: none;
      transition: background 180ms ease;
      display: flex;
      align-items: center;
    }
    .tfb-switch-track.is-on { background: var(--tfb-red); }
    .tfb-switch-knob {
      width: 22px;
      height: 22px;
      border-radius: 50%;
      background: #FFFFFF;
      box-shadow: 0 1px 2px rgba(15,23,42,.2);
      transition: transform 180ms ease;
    }
    .tfb-switch-track.is-on .tfb-switch-knob { transform: translateX(20px); }

    .tfb-alert-box {
      display: flex;
      gap: 10px;
      padding: 12px 14px;
      border-radius: 14px;
      border: 1px solid var(--tfb-red-line);
      background: var(--tfb-red-soft);
      color: #991B1B;
      font-size: 12.5px;
      line-height: 1.5;
      margin-top: 10px;
    }
    .tfb-alert-box svg { flex: none; margin-top: 2px; }

    .tfb-sticky-bar {
      position: fixed;
      left: 0;
      right: 0;
      bottom: 0;
      z-index: 40;
      background: rgba(255,255,255,0.96);
      backdrop-filter: blur(10px);
      -webkit-backdrop-filter: blur(10px);
      border-top: 1px solid var(--tfb-line);
      padding: 10px 16px calc(12px + env(safe-area-inset-bottom));
    }
    .tfb-sticky-inner { max-width: 640px; margin: 0 auto; display: flex; flex-direction: column; gap: 6px; }
    .tfb-btn {
      width: 100%;
      min-height: 50px;
      padding: 0 18px;
      border-radius: 14px;
      border: 1px solid transparent;
      font-size: 15px;
      font-weight: 700;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      cursor: pointer;
      transition: background 150ms ease, transform 120ms ease, opacity 150ms ease;
    }
    .tfb-btn:active { transform: scale(0.99); }
    .tfb-btn:disabled { opacity: 0.55; cursor: not-allowed; }
    .tfb-btn.primary { background: var(--tfb-brand); color: #FFFFFF; }
    .tfb-btn.primary:hover:not(:disabled) { background: var(--tfb-brand-dark); }
    .tfb-btn.secondary { background: var(--tfb-surface); color: var(--tfb-ink); border-color: var(--tfb-line-strong); }

    .tfb-stepper { display: grid; grid-template-columns: repeat(4, 1fr); gap: 6px; margin-top: 14px; }
    .tfb-step { text-align: center; }
    .tfb-step-bar { height: 5px; border-radius: 999px; background: #E2E8F0; margin-bottom: 6px; }
    .tfb-step.is-done .tfb-step-bar { background: var(--tfb-brand); }
    .tfb-step.is-current .tfb-step-bar { background: var(--tfb-brand); }
    .tfb-step-label { font-size: 11px; font-weight: 600; color: var(--tfb-subtle); }
    .tfb-step.is-done .tfb-step-label, .tfb-step.is-current .tfb-step-label { color: var(--tfb-ink); }

    .tfb-ticket-card {
      background: var(--tfb-surface);
      border: 1px solid var(--tfb-line);
      border-radius: 16px;
      padding: 16px;
    }
    .tfb-code-row { display: flex; align-items: center; justify-content: space-between; gap: 8px; flex-wrap: wrap; }
    .tfb-code { font-family: ui-monospace, SFMono-Regular, Menlo, monospace; font-size: 14px; font-weight: 700; color: var(--tfb-ink); }
    .tfb-copy-btn {
      min-height: 36px;
      padding: 0 11px;
      border-radius: 10px;
      border: 1px solid var(--tfb-line);
      background: #F8FAFC;
      color: var(--tfb-muted);
      font-size: 12px;
      font-weight: 600;
      display: inline-flex;
      align-items: center;
      gap: 5px;
      cursor: pointer;
    }
    .tfb-timeline { margin-top: 16px; padding-left: 16px; border-left: 2px solid #E2E8F0; display: grid; gap: 12px; }
    .tfb-tl-item { position: relative; font-size: 13.5px; color: var(--tfb-ink); line-height: 1.5; }
    .tfb-tl-item::before {
      content: "";
      position: absolute;
      left: -22px;
      top: 6px;
      width: 10px;
      height: 10px;
      border-radius: 50%;
      background: var(--tfb-brand);
      box-shadow: 0 0 0 3px var(--tfb-brand-soft);
    }
    .tfb-tl-date { font-size: 11.5px; color: var(--tfb-subtle); margin-top: 2px; }

    .tfb-empty {
      background: var(--tfb-surface);
      border: 1px dashed var(--tfb-line-strong);
      border-radius: 16px;
      padding: 32px 20px;
      text-align: center;
      color: var(--tfb-subtle);
    }
    .tfb-empty svg { margin: 0 auto 10px; color: #94A3B8; }
    .tfb-empty strong { display: block; font-size: 15px; color: var(--tfb-ink); margin-bottom: 4px; }
    .tfb-empty p { font-size: 13px; margin: 0; line-height: 1.5; }

    .tfb-success {
      background: var(--tfb-surface);
      border: 1px solid var(--tfb-line);
      border-radius: 20px;
      padding: 32px 20px 24px;
      text-align: center;
      margin-top: 10px;
    }
    .tfb-success-icon {
      width: 64px;
      height: 64px;
      margin: 0 auto 14px;
      border-radius: 50%;
      background: var(--tfb-brand-soft);
      color: var(--tfb-brand);
      display: grid;
      place-items: center;
    }
    .tfb-skeleton {
      background: linear-gradient(90deg, #E2E8F0 25%, #F1F5F9 50%, #E2E8F0 75%);
      background-size: 200% 100%;
      animation: tfbShim 1.2s ease-in-out infinite;
      border-radius: 14px;
    }
    @keyframes tfbShim { from { background-position: 200% 0; } to { background-position: -200% 0; } }
    @media (max-width: 360px) {
      .tfb-scale { gap: 5px; }
      .tfb-topic-grid { grid-template-columns: 1fr; }
    }
    @media (prefers-reduced-motion: reduce) {
      .tfb-view, .tfb-skeleton { animation: none !important; }
      .tfb-root *, .tfb-root *::before, .tfb-root *::after { transition: none !important; }
    }
  `
  document.head.appendChild(style)
}

function _copyText(text) {
  if (navigator.clipboard?.writeText) {
    return navigator.clipboard.writeText(text).then(() => true).catch(() => false)
  }
  return Promise.resolve(false)
}

function _vibrate(ms = 8) {
  try { navigator.vibrate?.(ms) } catch {}
}

function _setPortalBottomNavHidden(hidden) {
  const nav = document.getElementById('stu-bottom-nav')?.closest('nav')
  if (nav) nav.classList.toggle('hidden', hidden)
}

export async function renderStudentTeacherFeedback(student, { initialClassId = null, initialIntent = null } = {}) {
  _injectStyles()
  const host = document.getElementById('stu-content')
  if (!host) return

  host.innerHTML = `<div class="tfb-root">
    <div class="tfb-topbar"><div class="tfb-topbar-inner">
      <div class="tfb-skeleton" style="width:36px;height:36px;border-radius:10px"></div>
      <div class="tfb-skeleton" style="height:18px;width:55%"></div>
    </div></div>
    <div class="tfb-body" style="display:grid;gap:12px">
      <div class="tfb-skeleton" style="height:48px"></div>
      <div class="tfb-skeleton" style="height:92px"></div>
      <div class="tfb-skeleton" style="height:190px"></div>
    </div>
  </div>`

  let data
  const reload = async () => {
    data = await getTfbStudentHome()
    window._pp5TfbAccess = data.access
  }

  try {
    await reload()
  } catch (error) {
    _setPortalBottomNavHidden(false)
    host.innerHTML = `<div class="tfb-root">
      <div class="tfb-topbar"><div class="tfb-topbar-inner">
        <button type="button" class="tfb-icon-btn" id="tfb-go-portal" aria-label="กลับหน้าภาพรวม">${_ICONS.back}</button>
        <div class="tfb-top-titles"><h1 class="tfb-top-title">ประเมินการสอนและแจ้งเรื่อง</h1></div>
      </div></div>
      <div class="tfb-body">
        <div class="tfb-empty" style="border-style:solid">
          ${_ICONS.alert}
          <strong>เปิดหน้านี้ยังไม่สำเร็จ</strong>
          <p>${_esc(formatTfbError(error))}</p>
        </div>
      </div>
    </div>`
    host.querySelector('#tfb-go-portal')?.addEventListener('click', () => window._stuNav?.('overview'))
    return
  }

  const access0 = data.access ?? {}
  const state = {
    screen: 'home', // home | evaluation | complaint | ticket | success
    activeTab: access0.evaluation_enabled ? 'eval' : 'complaint',
    selectedClassId: initialClassId ? Number(initialClassId) : null,
    selectedTicketCode: null,
    previousScreen: 'home',
    lastSuccess: null,
    draftAnswers: {},
    draftComment: '',
    cClassId: initialClassId ? String(initialClassId) : '',
    cTopic: '',
    cDetail: '',
    cPrivacy: 'confidential',
    cUrgent: false,
  }

  const getAccess = () => data.access ?? {}
  const getClass = id => (data.classes ?? []).find(c => Number(c.class_id) === Number(id)) || null
  const getNextUnevaluated = (excludeId = null) =>
    (data.classes ?? []).find(c => !c.evaluated_at && Number(c.class_id) !== Number(excludeId)) || null

  const initEvalDraft = cls => {
    const existing = cls?.answers && typeof cls.answers === 'object' ? cls.answers : {}
    const draft = {}
    for (const q of data.questions ?? []) {
      const k = String(q.id)
      if (Object.prototype.hasOwnProperty.call(existing, k)) {
        draft[k] = existing[k] === null ? 'NA' : Number(existing[k])
      }
    }
    state.draftAnswers = draft
    state.draftComment = cls?.comment || ''
  }

  // Deep-link support from subject detail page
  if (initialClassId && getClass(initialClassId)) {
    const cls = getClass(initialClassId)
    state.selectedClassId = cls.class_id
    state.cClassId = String(cls.class_id)
    if (initialIntent === 'complaint' && getAccess().complaint_enabled) {
      state.screen = 'complaint'
      state.activeTab = 'complaint'
    } else if (getAccess().evaluation_enabled) {
      initEvalDraft(cls)
      state.screen = 'evaluation'
      state.activeTab = 'eval'
    }
  } else if (initialIntent === 'complaint' && getAccess().complaint_enabled) {
    state.activeTab = 'complaint'
    state.screen = 'complaint'
  }

  const statusPill = status => {
    const st = _STATUS_META[status] || { color: '#475569', bg: '#F1F5F9', border: '#E2E8F0' }
    return `<span class="tfb-pill" style="color:${st.color};background:${st.bg};border-color:${st.border}">${_esc(TFB_STATUSES[status] || status)}</span>`
  }

  const go = screen => {
    state.screen = screen
    render()
    const scroller = document.getElementById('stu-content')
    if (scroller) scroller.scrollTop = 0
  }

  const backToPortal = () => {
    _setPortalBottomNavHidden(false)
    window._stuNav?.('overview')
  }

  const renderTopbar = () => {
    const access = getAccess()
    const term = data.term ?? {}
    if (state.screen === 'home') {
      return `<div class="tfb-topbar"><div class="tfb-topbar-inner">
        <button type="button" class="tfb-icon-btn" data-act="portal" aria-label="กลับหน้าภาพรวม">${_ICONS.back}</button>
        <div class="tfb-top-titles">
          <h1 class="tfb-top-title">ประเมินและแจ้งเรื่อง</h1>
          <p class="tfb-top-sub">ภาคเรียนที่ ${_esc(term.semester ?? '—')}/${_esc(term.academic_year ?? '—')}</p>
        </div>
        ${access.is_test_student ? `<span class="tfb-top-badge">โหมดทดสอบ</span>` : ''}
      </div></div>`
    }
    if (state.screen === 'evaluation') {
      const cls = getClass(state.selectedClassId)
      return `<div class="tfb-topbar"><div class="tfb-topbar-inner">
        <button type="button" class="tfb-icon-btn" data-act="home" aria-label="กลับ">${_ICONS.back}</button>
        <div class="tfb-top-titles">
          <h1 class="tfb-top-title">${_esc(cls?.subject_name || cls?.class_name || 'ประเมินการสอน')}</h1>
          <p class="tfb-top-sub">${_esc(cls?.teacher_name || 'ไม่ระบุครูผู้สอน')} · ${_esc(cls?.class_name || '')}</p>
        </div>
        ${access.complaint_enabled ? `<button type="button" class="tfb-top-action" data-act="complaint-for-class">${_ICONS.flag}<span>แจ้งเรื่อง</span></button>` : ''}
      </div></div>`
    }
    if (state.screen === 'complaint') {
      return `<div class="tfb-topbar"><div class="tfb-topbar-inner">
        <button type="button" class="tfb-icon-btn" data-act="back-from-complaint" aria-label="กลับ">${_ICONS.back}</button>
        <div class="tfb-top-titles">
          <h1 class="tfb-top-title">แจ้งเรื่อง / ขอความช่วยเหลือ</h1>
          <p class="tfb-top-sub">ครูผู้ถูกร้องเรียนจะไม่เห็นเรื่องนี้</p>
        </div>
      </div></div>`
    }
    if (state.screen === 'ticket') {
      return `<div class="tfb-topbar"><div class="tfb-topbar-inner">
        <button type="button" class="tfb-icon-btn" data-act="home-complaint" aria-label="กลับ">${_ICONS.back}</button>
        <div class="tfb-top-titles">
          <h1 class="tfb-top-title">ติดตามสถานะเรื่อง</h1>
          <p class="tfb-top-sub">${_esc(state.selectedTicketCode || '')}</p>
        </div>
      </div></div>`
    }
    return `<div class="tfb-topbar"><div class="tfb-topbar-inner">
      <button type="button" class="tfb-icon-btn" data-act="home" aria-label="กลับหน้าหลัก">${_ICONS.back}</button>
      <div class="tfb-top-titles"><h1 class="tfb-top-title">ส่งข้อมูลเรียบร้อย</h1></div>
    </div></div>`
  }

  const renderHomeBody = () => {
    const access = getAccess()
    const classes = data.classes ?? []
    const complaints = data.complaints ?? []
    const doneCount = classes.filter(c => c.evaluated_at).length
    const openTickets = complaints.filter(c => c.status !== 'closed').length
    const evalPct = classes.length ? Math.round((doneCount / classes.length) * 100) : 0

    const showSegmented = access.evaluation_enabled || access.complaint_enabled || complaints.length > 0
    const segmented = showSegmented ? `<div class="tfb-segmented" role="tablist" aria-label="เลือกหมวดหมู่">
      <button type="button" role="tab" aria-selected="${state.activeTab === 'eval'}" class="tfb-seg-btn ${state.activeTab === 'eval' ? 'is-active' : ''}" data-tab="eval">
        <span>ประเมินการสอน</span>
        ${classes.length ? `<span class="tfb-seg-count">${doneCount}/${classes.length}</span>` : ''}
      </button>
      <button type="button" role="tab" aria-selected="${state.activeTab === 'complaint'}" class="tfb-seg-btn ${state.activeTab === 'complaint' ? 'is-active' : ''}" data-tab="complaint">
        <span>ร้องเรียน / ติดตาม</span>
        ${complaints.length ? `<span class="tfb-seg-count ${openTickets > 0 ? 'is-alert' : ''}">${openTickets || complaints.length}</span>` : ''}
      </button>
    </div>` : ''

    if (state.activeTab === 'eval') {
      if (!access.evaluation_enabled) {
        return `${segmented}
          <div class="tfb-empty">
            ${_ICONS.lock}
            <strong>ขณะนี้ปิดรับแบบประเมินการสอน</strong>
            <p>สลับไปที่แท็บ “ร้องเรียน / ติดตาม” เพื่อแจ้งเรื่องหรือดูสถานะเรื่องที่เคยส่งไว้ได้</p>
          </div>`
      }
      return `${segmented}
        <div class="tfb-summary-strip">
          <div class="tfb-summary-row">
            <p class="tfb-summary-title">${doneCount === classes.length && classes.length > 0 ? 'ประเมินครบทุกรายวิชาแล้ว' : 'ความคืบหน้าการประเมิน'}</p>
            <span class="tfb-summary-num">${doneCount} จาก ${classes.length} วิชา</span>
          </div>
          <div class="tfb-bar"><span style="width:${evalPct}%"></span></div>
          <div class="tfb-privacy-inline">
            ${_ICONS.lock}
            <span>คำตอบเป็นความลับ ครูเห็นเฉพาะผลเฉลี่ยภาพรวมเมื่อมีผู้ตอบครบเกณฑ์</span>
          </div>
        </div>

        <h2 class="tfb-section-title">รายวิชาในภาคเรียนนี้</h2>
        ${classes.length ? `<div class="tfb-group-list">
          ${classes.map(cls => {
            const done = !!cls.evaluated_at
            return `<button type="button" class="tfb-row" data-pick-class="${cls.class_id}">
              <span class="tfb-row-icon ${done ? 'is-done' : ''}">${done ? _ICONS.check : _ICONS.book}</span>
              <span class="tfb-row-main">
                <span class="tfb-row-title">${_esc(cls.subject_name || cls.class_name)}</span>
                <span class="tfb-row-sub">${_esc(cls.teacher_name || 'ไม่ระบุครูผู้สอน')} · ${_esc(cls.class_name)}</span>
              </span>
              <span class="tfb-row-trail">
                <span class="tfb-pill ${done ? 'is-done' : 'is-pending'}">${done ? 'ประเมินแล้ว' : 'รอประเมิน'}</span>
                ${_ICONS.chevron}
              </span>
            </button>`
          }).join('')}
        </div>` : `<div class="tfb-empty">
          ${_ICONS.book}
          <strong>ยังไม่มีรายวิชาในภาคเรียนนี้</strong>
          <p>เมื่อลงทะเบียนรายวิชาแล้ว รายชื่อวิชาจะแสดงที่นี่</p>
        </div>`}`
    }

    // Complaint & tracking tab
    return `${segmented}
      ${access.complaint_enabled ? `<button type="button" class="tfb-cta-card" id="tfb-new-complaint">
        <span class="tfb-cta-icon">${_ICONS.plus}</span>
        <span style="flex:1;min-width:0">
          <strong style="display:block;font-size:15px;color:#78350F">แจ้งเรื่องร้องเรียน / ขอความช่วยเหลือ</strong>
          <span style="display:block;font-size:12.5px;color:#92400E;margin-top:2px">เลือกแบบปกปิดตัวตนหรือไม่ระบุตัวตนได้</span>
        </span>
        ${_ICONS.chevron}
      </button>` : `<div class="tfb-summary-strip" style="font-size:13px;color:var(--tfb-muted)">ขณะนี้ปิดรับเรื่องใหม่ คุณยังติดตามสถานะเรื่องที่เคยแจ้งไว้ได้ด้านล่าง</div>`}

      <h2 class="tfb-section-title">เรื่องที่คุณแจ้งไว้</h2>
      ${complaints.length ? `<div class="tfb-group-list">
        ${complaints.map(c => `<button type="button" class="tfb-row" data-open-ticket="${_esc(c.ticket_code)}">
          <span class="tfb-row-icon ${c.status === 'closed' ? 'is-done' : 'is-warn'}">${_TOPIC_ICONS[c.topic] || _ICONS.message}</span>
          <span class="tfb-row-main">
            <span class="tfb-row-title">${_esc(TFB_TOPICS[c.topic] || c.topic)}</span>
            <span class="tfb-row-sub">${_esc(c.ticket_code)} · ${_esc(c.subject_name || 'เรื่องทั่วไป')}<br>${_esc(_fmtDate(c.created_at))}</span>
          </span>
          <span class="tfb-row-trail">
            ${statusPill(c.status)}
            ${_ICONS.chevron}
          </span>
        </button>`).join('')}
      </div>` : `<div class="tfb-empty">
        ${_ICONS.inbox}
        <strong>ยังไม่มีเรื่องที่แจ้งไว้</strong>
        <p>เมื่อคุณส่งเรื่องร้องเรียนหรือขอความช่วยเหลือ จะมีเลขรับเรื่องให้ติดตามความคืบหน้าที่นี่</p>
      </div>`}`
  }

  const renderEvaluationBody = () => {
    const cls = getClass(state.selectedClassId)
    const questions = data.questions ?? []
    if (!cls) return renderHomeBody()
    const answered = questions.filter(q => state.draftAnswers[String(q.id)] !== undefined).length
    const pct = questions.length ? Math.round((answered / questions.length) * 100) : 0

    return `<div class="tfb-eval-progress-head">
      <div class="tfb-summary-row">
        <span style="font-size:12.5px;font-weight:600;color:var(--tfb-muted)">ตอบแล้ว <strong id="tfb-eval-count" style="color:var(--tfb-ink)">${answered}/${questions.length}</strong> ข้อ</span>
        <span style="font-size:12px;color:var(--tfb-subtle)">1 = ควรปรับปรุง · 5 = ดีมาก</span>
      </div>
      <div class="tfb-bar" style="margin-top:6px"><span id="tfb-eval-bar" style="width:${pct}%"></span></div>
    </div>

    ${cls.evaluated_at ? `<div style="display:flex;align-items:center;gap:6px;font-size:12.5px;font-weight:600;color:#065F46;background:#ECFDF5;border:1px solid #A7F3D0;border-radius:12px;padding:9px 12px;margin-bottom:12px">${_ICONS.check}<span>เคยส่งเมื่อ ${_esc(_fmtDate(cls.evaluated_at))} — แก้ไขแล้วส่งใหม่ได้</span></div>` : ''}

    <div class="tfb-q-list">
      ${questions.map(q => {
        const k = String(q.id)
        const val = state.draftAnswers[k]
        const meaning = val === 'NA' ? 'เลือกแล้ว: ยังประเมินไม่ได้' : val ? `${val} · ${_SCORE_LABELS[val]}` : 'แตะเลือก 1–5'
        return `<div class="tfb-q-card" data-q="${_esc(k)}">
          <p class="tfb-q-text">${_esc(q.text)}</p>
          <div class="tfb-scale" role="group" aria-label="${_esc(q.text)}">
            ${[1, 2, 3, 4, 5].map(n => `<button type="button" data-q-score="${n}" class="tfb-scale-btn ${val === n ? 'is-selected' : ''}" aria-pressed="${val === n}" aria-label="ระดับ ${n} ${_SCORE_LABELS[n]}">${n}</button>`).join('')}
          </div>
          <div class="tfb-q-foot">
            <span class="tfb-scale-meaning ${val !== undefined ? 'is-set' : ''}" data-q-meaning>${meaning}</span>
            <button type="button" class="tfb-na-btn ${val === 'NA' ? 'is-selected' : ''}" data-q-na aria-pressed="${val === 'NA'}">ยังประเมินไม่ได้</button>
          </div>
        </div>`
      }).join('')}
    </div>

    <div class="tfb-field">
      <div class="tfb-label-row">
        <label class="tfb-label" for="tfb-eval-comment">ข้อเสนอแนะเพิ่มเติม <span style="font-weight:400;color:var(--tfb-subtle)">(ไม่บังคับ)</span></label>
        <span class="tfb-counter" id="tfb-comment-count">${state.draftComment.length}/1000</span>
      </div>
      <textarea class="tfb-textarea" id="tfb-eval-comment" maxlength="1000" placeholder="เขียนข้อเสนอแนะที่เป็นประโยชน์ โดยไม่ระบุชื่อส่วนตัว">${_esc(state.draftComment)}</textarea>
      <p class="tfb-helper">ระบบไม่แสดงชื่อของคุณคู่กับคะแนนหรือข้อเสนอแนะ</p>
    </div>`
  }

  const renderComplaintBody = () => {
    const classes = data.classes ?? []
    const len = state.cDetail.trim().length
    return `<div class="tfb-field" style="margin-top:2px">
      <div class="tfb-label-row"><span class="tfb-label">หัวข้อเรื่องที่ต้องการแจ้ง</span></div>
      <div class="tfb-topic-grid" role="group" aria-label="หัวข้อเรื่องร้องเรียน">
        ${Object.entries(TFB_TOPICS).map(([key, label]) => {
          const [primary, secondary] = String(label).split(' / ')
          return `<button type="button" class="tfb-topic-card ${state.cTopic === key ? 'is-selected' : ''}" data-c-topic="${key}" aria-pressed="${state.cTopic === key}">
            ${_TOPIC_ICONS[key] || _ICONS.more}
            <span class="tfb-topic-text"><strong>${_esc(primary)}</strong>${secondary ? `<small>${_esc(secondary)}</small>` : ''}</span>
          </button>`
        }).join('')}
      </div>
    </div>

    <div class="tfb-field">
      <div class="tfb-label-row"><span class="tfb-label">เกี่ยวข้องกับรายวิชาใด</span></div>
      <div class="tfb-chips" role="group" aria-label="เลือกรายวิชา">
        <button type="button" class="tfb-chip ${state.cClassId === '' ? 'is-selected' : ''}" data-c-class="">เรื่องทั่วไป</button>
        ${classes.map(c => `
          <button type="button" class="tfb-chip ${state.cClassId === String(c.class_id) ? 'is-selected' : ''}" data-c-class="${c.class_id}">
            ${_esc(c.subject_name || c.class_name)}
          </button>`).join('')}
      </div>
    </div>

    <div class="tfb-field">
      <div class="tfb-label-row">
        <label class="tfb-label" for="tfb-c-detail">เล่าเหตุการณ์เท่าที่สะดวก</label>
        <span class="tfb-counter" id="tfb-detail-count">${len}/3000</span>
      </div>
      <textarea class="tfb-textarea" id="tfb-c-detail" maxlength="3000" placeholder="เกิดอะไรขึ้น โดยประมาณเมื่อไร และอยากให้โรงเรียนช่วยอย่างไร">${_esc(state.cDetail)}</textarea>
      <p class="tfb-helper" id="tfb-detail-hint" style="${len > 0 && len < 10 ? 'color:#B45309;font-weight:600' : ''}">${len > 0 && len < 10 ? `กรุณาพิมพ์เพิ่มอีก ${10 - len} ตัวอักษร` : 'อย่างน้อย 10 ตัวอักษร'}</p>
    </div>

    <div class="tfb-field">
      <div class="tfb-label-row"><span class="tfb-label">วิธีส่งเรื่อง</span></div>
      <div class="tfb-choice-list">
        <label class="tfb-choice-card ${state.cPrivacy === 'confidential' ? 'is-selected' : ''}">
          <input type="radio" name="tfb-privacy" value="confidential" ${state.cPrivacy === 'confidential' ? 'checked' : ''} />
          <span>
            <strong>${_esc(TFB_PRIVACY_LABELS.confidential)}</strong>
            <small>ผู้รับผิดชอบเห็นข้อมูลเพื่อติดต่อสอบถามเพิ่มเติมได้ แต่ครูผู้ถูกร้องเรียนไม่เห็น</small>
          </span>
        </label>
        <label class="tfb-choice-card ${state.cPrivacy === 'anonymous' ? 'is-selected' : ''}">
          <input type="radio" name="tfb-privacy" value="anonymous" ${state.cPrivacy === 'anonymous' ? 'checked' : ''} />
          <span>
            <strong>${_esc(TFB_PRIVACY_LABELS.anonymous)}</strong>
            <small>ไม่ส่งชื่อผู้แจ้งออกไปให้ผู้รับผิดชอบ (การติดตามรายละเอียดอาจทำได้จำกัด)</small>
          </span>
        </label>
      </div>
    </div>

    <div class="tfb-field">
      <div role="switch" tabindex="0" aria-checked="${state.cUrgent}" class="tfb-switch-row ${state.cUrgent ? 'is-urgent' : ''}" id="tfb-urgent-toggle">
        <div style="min-width:0">
          <strong style="display:block;font-size:14px;color:${state.cUrgent ? '#991B1B' : 'var(--tfb-ink)'}">เรื่องนี้ต้องการความช่วยเหลือเร่งด่วน</strong>
          <span style="display:block;font-size:12px;color:${state.cUrgent ? '#B91C1C' : 'var(--tfb-subtle)'};margin-top:2px">ส่งสัญญาณให้ผู้รับผิดชอบตรวจสอบเป็นลำดับแรก</span>
        </div>
        <span class="tfb-switch-track ${state.cUrgent ? 'is-on' : ''}"><span class="tfb-switch-knob"></span></span>
      </div>
      ${state.cUrgent ? `<div class="tfb-alert-box">${_ICONS.alert}<span>หากมีอันตรายหรือกังวลเรื่องความปลอดภัยตอนนี้ กรุณาแจ้งครูที่ไว้ใจได้หรือผู้ปกครองโดยตรงควบคู่กันด้วย</span></div>` : ''}
    </div>`
  }

  const renderTicketBody = () => {
    const c = (data.complaints ?? []).find(x => x.ticket_code === state.selectedTicketCode)
    if (!c) return renderHomeBody()
    const meta = _STATUS_META[c.status] || { step: 0 }
    const updates = c.updates ?? []

    return `<div class="tfb-ticket-card">
      <div class="tfb-code-row">
        <span class="tfb-code">${_esc(c.ticket_code)}</span>
        <button type="button" class="tfb-copy-btn" data-copy-code="${_esc(c.ticket_code)}">${_ICONS.copy}<span>คัดลอก</span></button>
      </div>
      <div style="margin-top:10px;display:flex;align-items:center;gap:8px;flex-wrap:wrap">
        ${statusPill(c.status)}
        <span style="font-size:12px;color:var(--tfb-subtle)">ส่งเมื่อ ${_esc(_fmtDate(c.created_at))}</span>
      </div>
      <p style="font-size:16px;font-weight:700;margin:10px 0 2px;color:var(--tfb-ink)">${_esc(TFB_TOPICS[c.topic] || c.topic)}</p>
      <p style="font-size:13px;color:var(--tfb-muted);margin:0">${_esc(c.subject_name ? `${c.subject_name}${c.teacher_name ? ` · ${c.teacher_name}` : ''}` : 'เรื่องทั่วไป')}</p>

      <div class="tfb-stepper" aria-label="ขั้นตอนดำเนินการ">
        ${_STATUS_STEPS.map((st, idx) => `<div class="tfb-step ${idx < meta.step ? 'is-done' : ''} ${idx === meta.step ? 'is-current' : ''}">
          <div class="tfb-step-bar"></div>
          <div class="tfb-step-label">${st.label}</div>
        </div>`).join('')}
      </div>

      <div class="tfb-timeline">
        ${updates.map(u => `<div class="tfb-tl-item">
          <div>${u.status ? `<strong>${_esc(TFB_STATUSES[u.status] || u.status)}</strong>` : ''}${u.status && u.message ? ' — ' : ''}${u.message ? _esc(u.message) : ''}</div>
          <div class="tfb-tl-date">${_esc(_fmtDate(u.created_at))}</div>
        </div>`).join('')}
      </div>
    </div>

    <div class="tfb-summary-strip" style="margin-top:12px">
      <div class="tfb-privacy-inline" style="margin-top:0;padding-top:0;border-top:0">
        ${_ICONS.lock}
        <span>หน้านี้แสดงเฉพาะความคืบหน้าสำหรับคุณ ครูผู้ถูกร้องเรียนไม่สามารถเข้าถึงเรื่องนี้ได้</span>
      </div>
    </div>`
  }

  const renderSuccessBody = () => {
    const info = state.lastSuccess ?? { type: 'evaluation' }
    if (info.type === 'complaint') {
      return `<div class="tfb-success">
        <div class="tfb-success-icon">${_ICONS.checkCircle}</div>
        <h2 style="font-size:20px;font-weight:700;margin:0 0 6px">ส่งเรื่องเรียบร้อยแล้ว</h2>
        <p style="font-size:13.5px;color:var(--tfb-muted);margin:0 0 18px;line-height:1.5">ผู้รับผิดชอบจะตรวจสอบและอัปเดตสถานะให้ติดตามได้ในแอป</p>
        ${info.ticketCode ? `<div style="background:#F8FAFC;border:1px solid var(--tfb-line);border-radius:14px;padding:14px;margin-bottom:18px">
          <span style="display:block;font-size:12px;color:var(--tfb-subtle);margin-bottom:4px">เลขรับเรื่องของคุณ</span>
          <div style="display:flex;align-items:center;justify-content:center;gap:10px;flex-wrap:wrap">
            <span class="tfb-code" style="font-size:18px">${_esc(info.ticketCode)}</span>
            <button type="button" class="tfb-copy-btn" data-copy-code="${_esc(info.ticketCode)}">${_ICONS.copy}<span>คัดลอก</span></button>
          </div>
        </div>` : ''}
        <div style="display:grid;gap:8px">
          <button type="button" class="tfb-btn primary" id="tfb-succ-track">ดูสถานะเรื่องนี้</button>
          <button type="button" class="tfb-btn secondary" data-act="home-complaint">กลับหน้ารายการเรื่อง</button>
        </div>
      </div>`
    }

    const nextCls = getNextUnevaluated(state.selectedClassId)
    return `<div class="tfb-success">
      <div class="tfb-success-icon">${_ICONS.checkCircle}</div>
      <h2 style="font-size:20px;font-weight:700;margin:0 0 6px">ส่งแบบประเมินเรียบร้อยแล้ว</h2>
      <p style="font-size:13.5px;color:var(--tfb-muted);margin:0 0 20px;line-height:1.5">ขอบคุณที่ช่วยสะท้อนการเรียน คำตอบของคุณจะแสดงเป็นภาพรวมตามเกณฑ์ความเป็นส่วนตัว</p>
      <div style="display:grid;gap:8px">
        ${nextCls ? `<button type="button" class="tfb-btn primary" id="tfb-succ-next">ประเมินวิชาถัดไป: ${_esc(nextCls.subject_name || nextCls.class_name)}</button>` : ''}
        <button type="button" class="tfb-btn ${nextCls ? 'secondary' : 'primary'}" data-act="home">กลับหน้ารายวิชาทั้งหมด</button>
      </div>
    </div>`
  }

  const renderStickyBar = () => {
    if (state.screen === 'evaluation') {
      return `<div class="tfb-sticky-bar"><div class="tfb-sticky-inner">
        <button type="button" class="tfb-btn primary" id="tfb-submit-eval">ส่งแบบประเมิน</button>
      </div></div>`
    }
    if (state.screen === 'complaint') {
      return `<div class="tfb-sticky-bar"><div class="tfb-sticky-inner">
        <button type="button" class="tfb-btn primary" id="tfb-submit-complaint">ส่งเรื่องร้องเรียน</button>
      </div></div>`
    }
    return ''
  }

  const render = () => {
    const hasStickyBar = state.screen === 'evaluation' || state.screen === 'complaint'
    _setPortalBottomNavHidden(hasStickyBar)

    let body = ''
    if (state.screen === 'home') body = renderHomeBody()
    else if (state.screen === 'evaluation') body = renderEvaluationBody()
    else if (state.screen === 'complaint') body = renderComplaintBody()
    else if (state.screen === 'ticket') body = renderTicketBody()
    else if (state.screen === 'success') body = renderSuccessBody()

    host.innerHTML = `<div class="tfb-root">
      ${renderTopbar()}
      <div class="tfb-body tfb-view ${hasStickyBar ? 'has-sticky-bar' : ''}">${body}</div>
      ${renderStickyBar()}
    </div>`

    // Shared navigation handlers
    host.querySelector('[data-act="portal"]')?.addEventListener('click', backToPortal)
    host.querySelectorAll('[data-act="home"]').forEach(btn => btn.addEventListener('click', () => {
      state.activeTab = 'eval'
      go('home')
    }))
    host.querySelectorAll('[data-act="home-complaint"]').forEach(btn => btn.addEventListener('click', () => {
      state.activeTab = 'complaint'
      go('home')
    }))
    host.querySelector('[data-act="back-from-complaint"]')?.addEventListener('click', () => {
      if (state.previousScreen === 'evaluation' && getClass(state.selectedClassId)) go('evaluation')
      else { state.activeTab = 'complaint'; go('home') }
    })
    host.querySelector('[data-act="complaint-for-class"]')?.addEventListener('click', () => {
      state.cClassId = state.selectedClassId ? String(state.selectedClassId) : ''
      state.previousScreen = 'evaluation'
      go('complaint')
    })

    // Copy ticket code buttons
    host.querySelectorAll('[data-copy-code]').forEach(btn => {
      btn.addEventListener('click', async () => {
        const ok = await _copyText(btn.dataset.copyCode)
        showToast(ok ? 'คัดลอกเลขรับเรื่องแล้ว' : `เลขรับเรื่อง: ${btn.dataset.copyCode}`, ok ? 'success' : 'info')
      })
    })

    // Home tabs & actions
    if (state.screen === 'home') {
      host.querySelectorAll('[data-tab]').forEach(btn => {
        btn.addEventListener('click', () => {
          state.activeTab = btn.dataset.tab
          render()
        })
      })
      host.querySelectorAll('[data-pick-class]').forEach(btn => {
        btn.addEventListener('click', () => {
          const cls = getClass(btn.dataset.pickClass)
          if (!cls) return
          state.selectedClassId = cls.class_id
          initEvalDraft(cls)
          go('evaluation')
        })
      })
      host.querySelector('#tfb-new-complaint')?.addEventListener('click', () => {
        state.cClassId = ''
        state.previousScreen = 'home'
        go('complaint')
      })
      host.querySelectorAll('[data-open-ticket]').forEach(btn => {
        btn.addEventListener('click', () => {
          state.selectedTicketCode = btn.dataset.openTicket
          go('ticket')
        })
      })
    }

    // Evaluation handlers
    if (state.screen === 'evaluation') {
      const updateProgress = () => {
        const total = (data.questions ?? []).length
        const done = (data.questions ?? []).filter(q => state.draftAnswers[String(q.id)] !== undefined).length
        const bar = host.querySelector('#tfb-eval-bar')
        const cnt = host.querySelector('#tfb-eval-count')
        if (bar) bar.style.width = `${total ? Math.round((done / total) * 100) : 0}%`
        if (cnt) cnt.textContent = `${done}/${total}`
      }
      host.querySelectorAll('[data-q]').forEach(qEl => {
        const qKey = qEl.dataset.q
        const meaningEl = qEl.querySelector('[data-q-meaning]')
        const naBtn = qEl.querySelector('[data-q-na]')
        const scoreBtns = [...qEl.querySelectorAll('[data-q-score]')]
        scoreBtns.forEach(btn => {
          btn.addEventListener('click', () => {
            const score = Number(btn.dataset.qScore)
            _vibrate(8)
            state.draftAnswers[qKey] = score
            scoreBtns.forEach(b => {
              const sel = Number(b.dataset.qScore) === score
              b.classList.toggle('is-selected', sel)
              b.setAttribute('aria-pressed', String(sel))
            })
            naBtn?.classList.remove('is-selected')
            naBtn?.setAttribute('aria-pressed', 'false')
            if (meaningEl) {
              meaningEl.textContent = `${score} · ${_SCORE_LABELS[score]}`
              meaningEl.classList.add('is-set')
            }
            updateProgress()
          })
        })
        naBtn?.addEventListener('click', () => {
          _vibrate(6)
          if (state.draftAnswers[qKey] === 'NA') {
            delete state.draftAnswers[qKey]
            naBtn.classList.remove('is-selected')
            naBtn.setAttribute('aria-pressed', 'false')
            if (meaningEl) { meaningEl.textContent = 'แตะเลือก 1–5'; meaningEl.classList.remove('is-set') }
          } else {
            state.draftAnswers[qKey] = 'NA'
            scoreBtns.forEach(b => { b.classList.remove('is-selected'); b.setAttribute('aria-pressed', 'false') })
            naBtn.classList.add('is-selected')
            naBtn.setAttribute('aria-pressed', 'true')
            if (meaningEl) { meaningEl.textContent = 'เลือกแล้ว: ยังประเมินไม่ได้'; meaningEl.classList.add('is-set') }
          }
          updateProgress()
        })
      })
      const commentEl = host.querySelector('#tfb-eval-comment')
      const commentCount = host.querySelector('#tfb-comment-count')
      commentEl?.addEventListener('input', () => {
        state.draftComment = commentEl.value
        if (commentCount) commentCount.textContent = `${commentEl.value.length}/1000`
      })
      host.querySelector('#tfb-submit-eval')?.addEventListener('click', async e => {
        const btn = e.currentTarget
        const payloadAnswers = {}
        let hasAny = false
        for (const q of data.questions ?? []) {
          const k = String(q.id)
          if (state.draftAnswers[k] === 'NA') payloadAnswers[k] = null
          else if (typeof state.draftAnswers[k] === 'number') { payloadAnswers[k] = state.draftAnswers[k]; hasAny = true }
        }
        if (!hasAny && !state.draftComment.trim()) {
          showToast('กรุณาให้คะแนนอย่างน้อย 1 ข้อ หรือเขียนข้อเสนอแนะ', 'warning')
          return
        }
        btn.disabled = true
        btn.textContent = 'กำลังส่งแบบประเมิน...'
        try {
          await submitTfbEvaluation({ classId: state.selectedClassId, answers: payloadAnswers, comment: state.draftComment })
          _vibrate(14)
          await reload()
          state.lastSuccess = { type: 'evaluation' }
          go('success')
        } catch (error) {
          showToast(formatTfbError(error), 'error')
          btn.disabled = false
          btn.textContent = 'ส่งแบบประเมิน'
        }
      })
    }

    // Complaint handlers
    if (state.screen === 'complaint') {
      host.querySelectorAll('[data-c-topic]').forEach(btn => {
        btn.addEventListener('click', () => {
          _vibrate(6)
          state.cTopic = btn.dataset.cTopic
          host.querySelectorAll('[data-c-topic]').forEach(b => {
            const sel = b.dataset.cTopic === state.cTopic
            b.classList.toggle('is-selected', sel)
            b.setAttribute('aria-pressed', String(sel))
          })
        })
      })
      host.querySelectorAll('[data-c-class]').forEach(btn => {
        btn.addEventListener('click', () => {
          state.cClassId = btn.dataset.cClass
          host.querySelectorAll('[data-c-class]').forEach(b => b.classList.toggle('is-selected', b.dataset.cClass === state.cClassId))
        })
      })
      const detailEl = host.querySelector('#tfb-c-detail')
      const detailCount = host.querySelector('#tfb-detail-count')
      const detailHint = host.querySelector('#tfb-detail-hint')
      detailEl?.addEventListener('input', () => {
        state.cDetail = detailEl.value
        const len = detailEl.value.trim().length
        if (detailCount) detailCount.textContent = `${detailEl.value.length}/3000`
        if (detailHint) {
          if (len > 0 && len < 10) {
            detailHint.textContent = `กรุณาพิมพ์เพิ่มอีก ${10 - len} ตัวอักษร`
            detailHint.style.color = '#B45309'
            detailHint.style.fontWeight = '600'
          } else {
            detailHint.textContent = 'อย่างน้อย 10 ตัวอักษร'
            detailHint.style.color = ''
            detailHint.style.fontWeight = ''
          }
        }
      })
      host.querySelectorAll('input[name="tfb-privacy"]').forEach(input => {
        input.addEventListener('change', () => {
          state.cPrivacy = input.value
          host.querySelectorAll('.tfb-choice-card').forEach(card => {
            const radio = card.querySelector('input')
            card.classList.toggle('is-selected', !!radio?.checked)
          })
        })
      })
      const toggleUrgent = () => {
        state.cUrgent = !state.cUrgent
        _vibrate(8)
        render()
      }
      const urgentEl = host.querySelector('#tfb-urgent-toggle')
      urgentEl?.addEventListener('click', toggleUrgent)
      urgentEl?.addEventListener('keydown', e => {
        if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); toggleUrgent() }
      })
      host.querySelector('#tfb-submit-complaint')?.addEventListener('click', async e => {
        const btn = e.currentTarget
        if (!state.cTopic) { showToast('กรุณาเลือกหัวข้อเรื่องที่ต้องการแจ้ง', 'warning'); return }
        if (state.cDetail.trim().length < 10) { showToast('กรุณาเล่าเหตุการณ์อย่างน้อย 10 ตัวอักษร', 'warning'); detailEl?.focus(); return }
        btn.disabled = true
        btn.textContent = 'กำลังส่งเรื่อง...'
        try {
          const res = await submitTfbComplaint({
            classId: state.cClassId || null,
            topic: state.cTopic,
            detail: state.cDetail.trim(),
            privacy: state.cPrivacy,
            isUrgent: state.cUrgent,
          })
          _vibrate(14)
          state.cTopic = ''
          state.cDetail = ''
          state.cUrgent = false
          state.cPrivacy = 'confidential'
          await reload()
          state.lastSuccess = { type: 'complaint', ticketCode: res.ticket_code }
          go('success')
        } catch (error) {
          showToast(formatTfbError(error), 'error')
          btn.disabled = false
          btn.textContent = 'ส่งเรื่องร้องเรียน'
        }
      })
    }

    // Success handlers
    if (state.screen === 'success') {
      host.querySelector('#tfb-succ-track')?.addEventListener('click', () => {
        state.selectedTicketCode = state.lastSuccess?.ticketCode
        go('ticket')
      })
      host.querySelector('#tfb-succ-next')?.addEventListener('click', () => {
        const nextCls = getNextUnevaluated(state.selectedClassId)
        if (!nextCls) { go('home'); return }
        state.selectedClassId = nextCls.class_id
        initEvalDraft(nextCls)
        go('evaluation')
      })
    }
  }

  render()
}
