import{a as T}from"./ui-CUsAEER3.js";import{f as P,n as ot,o as it,q as nt,h as U,t as Z,T as K}from"./teacher-feedback-api-IUAJO8g1.js";import"./supabase-BV-W2lsh.js";const r=v=>String(v??"").replace(/[&<>"']/g,p=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[p]),M=v=>{if(!v)return"—";try{return new Date(v).toLocaleDateString("th-TH",{dateStyle:"medium"})}catch{return String(v)}},H={1:"ควรปรับปรุง",2:"พอใช้",3:"ปานกลาง",4:"ดี",5:"ดีมาก"},ct=[{key:"received",label:"รับเรื่อง"},{key:"reviewing",label:"ตรวจสอบ"},{key:"action_taken",label:"ดำเนินการ"},{key:"closed",label:"ปิดเรื่อง"}],X={received:{color:"#0369A1",bg:"#E0F2FE",border:"#BAE6FD",step:0},reviewing:{color:"#B45309",bg:"#FFFBEB",border:"#FDE68A",step:1},action_taken:{color:"#0F766E",bg:"#F0FDFA",border:"#99F6E4",step:2},closed:{color:"#065F46",bg:"#ECFDF5",border:"#A7F3D0",step:3}},m=(v,p=20,C=1.75)=>`<svg width="${p}" height="${p}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${C}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${v}</svg>`,l={back:m('<path d="m15 18-6-6 6-6"/>',22,2),chevron:m('<path d="m9 18 6-6-6-6"/>',18,2),lock:m('<rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 1 1 8 0v3"/>',16),book:m('<path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/>',19),check:m('<path d="m5 12 5 5L20 7"/>',16,2.4),checkCircle:m('<circle cx="12" cy="12" r="9"/><path d="m8.5 12.5 2.5 2.5 4.5-5"/>',30,1.9),plus:m('<path d="M12 5v14M5 12h14"/>',19,2.2),copy:m('<rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>',16),message:m('<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',20),clock:m('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',18),clipboard:m('<rect x="8" y="3" width="8" height="4" rx="1"/><path d="M16 5h2a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h2"/><path d="M9 12h6M9 16h4"/>',18),users:m('<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>',18),alert:m('<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><path d="M12 9v4M12 17h.01"/>',18),heartOff:m('<path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z"/><path d="M12 8v4M12 16h.01"/>',18),more:m('<circle cx="12" cy="12" r="9"/><path d="M8 12h.01M12 12h.01M16 12h.01"/>',18),inbox:m('<polyline points="22 12 16 12 14 15 10 15 8 12 2 12"/><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/>',28,1.6),flag:m('<path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/><line x1="4" x2="4" y1="22" y2="15"/>',16)},G={teaching_time:l.clock,teaching_grading:l.clipboard,treatment:l.users,bullying:l.alert,safety:l.heartOff,other:l.more};function lt(){if(document.getElementById("tfb-student-styles"))return;const v=document.createElement("style");v.id="tfb-student-styles",v.textContent=`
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
  `,document.head.appendChild(v)}function dt(v){var p;return(p=navigator.clipboard)!=null&&p.writeText?navigator.clipboard.writeText(v).then(()=>!0).catch(()=>!1):Promise.resolve(!1)}function z(v=8){var p;try{(p=navigator.vibrate)==null||p.call(navigator,v)}catch{}}function O(v){var C;const p=(C=document.getElementById("stu-bottom-nav"))==null?void 0:C.closest("nav");p&&p.classList.toggle("hidden",v)}async function gt(v,{initialClassId:p=null,initialIntent:C=null}={}){var W;lt();const n=document.getElementById("stu-content");if(!n)return;n.innerHTML=`<div class="tfb-root">
    <div class="tfb-topbar"><div class="tfb-topbar-inner">
      <div class="tfb-skeleton" style="width:36px;height:36px;border-radius:10px"></div>
      <div class="tfb-skeleton" style="height:18px;width:55%"></div>
    </div></div>
    <div class="tfb-body" style="display:grid;gap:12px">
      <div class="tfb-skeleton" style="height:48px"></div>
      <div class="tfb-skeleton" style="height:92px"></div>
      <div class="tfb-skeleton" style="height:190px"></div>
    </div>
  </div>`;let x;const j=async()=>{x=await ot(),window._pp5TfbAccess=x.access};try{await j()}catch(e){O(!1),n.innerHTML=`<div class="tfb-root">
      <div class="tfb-topbar"><div class="tfb-topbar-inner">
        <button type="button" class="tfb-icon-btn" id="tfb-go-portal" aria-label="กลับหน้าภาพรวม">${l.back}</button>
        <div class="tfb-top-titles"><h1 class="tfb-top-title">ประเมินการสอนและแจ้งเรื่อง</h1></div>
      </div></div>
      <div class="tfb-body">
        <div class="tfb-empty" style="border-style:solid">
          ${l.alert}
          <strong>เปิดหน้านี้ยังไม่สำเร็จ</strong>
          <p>${r(P(e))}</p>
        </div>
      </div>
    </div>`,(W=n.querySelector("#tfb-go-portal"))==null||W.addEventListener("click",()=>{var a;return(a=window._stuNav)==null?void 0:a.call(window,"overview")});return}const t={screen:"home",activeTab:(x.access??{}).evaluation_enabled?"eval":"complaint",selectedClassId:p?Number(p):null,selectedTicketCode:null,previousScreen:"home",lastSuccess:null,draftAnswers:{},draftComment:"",cClassId:p?String(p):"",cTopic:"",cDetail:"",cPrivacy:"confidential",cUrgent:!1},q=()=>x.access??{},A=e=>(x.classes??[]).find(a=>Number(a.class_id)===Number(e))||null,V=(e=null)=>(x.classes??[]).find(a=>!a.evaluated_at&&Number(a.class_id)!==Number(e))||null,D=e=>{const a=e!=null&&e.answers&&typeof e.answers=="object"?e.answers:{},s={};for(const b of x.questions??[]){const f=String(b.id);Object.prototype.hasOwnProperty.call(a,f)&&(s[f]=a[f]===null?"NA":Number(a[f]))}t.draftAnswers=s,t.draftComment=(e==null?void 0:e.comment)||""};if(p&&A(p)){const e=A(p);t.selectedClassId=e.class_id,t.cClassId=String(e.class_id),C==="complaint"&&q().complaint_enabled?(t.screen="complaint",t.activeTab="complaint"):q().evaluation_enabled&&(D(e),t.screen="evaluation",t.activeTab="eval")}else C==="complaint"&&q().complaint_enabled&&(t.activeTab="complaint",t.screen="complaint");const R=e=>{const a=X[e]||{color:"#475569",bg:"#F1F5F9",border:"#E2E8F0"};return`<span class="tfb-pill" style="color:${a.color};background:${a.bg};border-color:${a.border}">${r(K[e]||e)}</span>`},y=e=>{t.screen=e,L();const a=document.getElementById("stu-content");a&&(a.scrollTop=0)},J=()=>{var e;O(!1),(e=window._stuNav)==null||e.call(window,"overview")},Q=()=>{const e=q(),a=x.term??{};if(t.screen==="home")return`<div class="tfb-topbar"><div class="tfb-topbar-inner">
        <button type="button" class="tfb-icon-btn" data-act="portal" aria-label="กลับหน้าภาพรวม">${l.back}</button>
        <div class="tfb-top-titles">
          <h1 class="tfb-top-title">ประเมินและแจ้งเรื่อง</h1>
          <p class="tfb-top-sub">ภาคเรียนที่ ${r(a.semester??"—")}/${r(a.academic_year??"—")}</p>
        </div>
        ${e.is_test_student?'<span class="tfb-top-badge">โหมดทดสอบ</span>':""}
      </div></div>`;if(t.screen==="evaluation"){const s=A(t.selectedClassId);return`<div class="tfb-topbar"><div class="tfb-topbar-inner">
        <button type="button" class="tfb-icon-btn" data-act="home" aria-label="กลับ">${l.back}</button>
        <div class="tfb-top-titles">
          <h1 class="tfb-top-title">${r((s==null?void 0:s.subject_name)||(s==null?void 0:s.class_name)||"ประเมินการสอน")}</h1>
          <p class="tfb-top-sub">${r((s==null?void 0:s.teacher_name)||"ไม่ระบุครูผู้สอน")} · ${r((s==null?void 0:s.class_name)||"")}</p>
        </div>
        ${e.complaint_enabled?`<button type="button" class="tfb-top-action" data-act="complaint-for-class">${l.flag}<span>แจ้งเรื่อง</span></button>`:""}
      </div></div>`}return t.screen==="complaint"?`<div class="tfb-topbar"><div class="tfb-topbar-inner">
        <button type="button" class="tfb-icon-btn" data-act="back-from-complaint" aria-label="กลับ">${l.back}</button>
        <div class="tfb-top-titles">
          <h1 class="tfb-top-title">แจ้งเรื่อง / ขอความช่วยเหลือ</h1>
          <p class="tfb-top-sub">ครูผู้ถูกร้องเรียนจะไม่เห็นเรื่องนี้</p>
        </div>
      </div></div>`:t.screen==="ticket"?`<div class="tfb-topbar"><div class="tfb-topbar-inner">
        <button type="button" class="tfb-icon-btn" data-act="home-complaint" aria-label="กลับ">${l.back}</button>
        <div class="tfb-top-titles">
          <h1 class="tfb-top-title">ติดตามสถานะเรื่อง</h1>
          <p class="tfb-top-sub">${r(t.selectedTicketCode||"")}</p>
        </div>
      </div></div>`:`<div class="tfb-topbar"><div class="tfb-topbar-inner">
      <button type="button" class="tfb-icon-btn" data-act="home" aria-label="กลับหน้าหลัก">${l.back}</button>
      <div class="tfb-top-titles"><h1 class="tfb-top-title">ส่งข้อมูลเรียบร้อย</h1></div>
    </div></div>`},I=()=>{const e=q(),a=x.classes??[],s=x.complaints??[],b=a.filter(d=>d.evaluated_at).length,f=s.filter(d=>d.status!=="closed").length,F=a.length?Math.round(b/a.length*100):0,E=e.evaluation_enabled||e.complaint_enabled||s.length>0?`<div class="tfb-segmented" role="tablist" aria-label="เลือกหมวดหมู่">
      <button type="button" role="tab" aria-selected="${t.activeTab==="eval"}" class="tfb-seg-btn ${t.activeTab==="eval"?"is-active":""}" data-tab="eval">
        <span>ประเมินการสอน</span>
        ${a.length?`<span class="tfb-seg-count">${b}/${a.length}</span>`:""}
      </button>
      <button type="button" role="tab" aria-selected="${t.activeTab==="complaint"}" class="tfb-seg-btn ${t.activeTab==="complaint"?"is-active":""}" data-tab="complaint">
        <span>ร้องเรียน / ติดตาม</span>
        ${s.length?`<span class="tfb-seg-count ${f>0?"is-alert":""}">${f||s.length}</span>`:""}
      </button>
    </div>`:"";return t.activeTab==="eval"?e.evaluation_enabled?`${E}
        <div class="tfb-summary-strip">
          <div class="tfb-summary-row">
            <p class="tfb-summary-title">${b===a.length&&a.length>0?"ประเมินครบทุกรายวิชาแล้ว":"ความคืบหน้าการประเมิน"}</p>
            <span class="tfb-summary-num">${b} จาก ${a.length} วิชา</span>
          </div>
          <div class="tfb-bar"><span style="width:${F}%"></span></div>
          <div class="tfb-privacy-inline">
            ${l.lock}
            <span>คำตอบเป็นความลับ ครูเห็นเฉพาะผลเฉลี่ยภาพรวมเมื่อมีผู้ตอบครบเกณฑ์</span>
          </div>
        </div>

        <h2 class="tfb-section-title">รายวิชาในภาคเรียนนี้</h2>
        ${a.length?`<div class="tfb-group-list">
          ${a.map(d=>{const _=!!d.evaluated_at;return`<button type="button" class="tfb-row" data-pick-class="${d.class_id}">
              <span class="tfb-row-icon ${_?"is-done":""}">${_?l.check:l.book}</span>
              <span class="tfb-row-main">
                <span class="tfb-row-title">${r(d.subject_name||d.class_name)}</span>
                <span class="tfb-row-sub">${r(d.teacher_name||"ไม่ระบุครูผู้สอน")} · ${r(d.class_name)}</span>
              </span>
              <span class="tfb-row-trail">
                <span class="tfb-pill ${_?"is-done":"is-pending"}">${_?"ประเมินแล้ว":"รอประเมิน"}</span>
                ${l.chevron}
              </span>
            </button>`}).join("")}
        </div>`:`<div class="tfb-empty">
          ${l.book}
          <strong>ยังไม่มีรายวิชาในภาคเรียนนี้</strong>
          <p>เมื่อลงทะเบียนรายวิชาแล้ว รายชื่อวิชาจะแสดงที่นี่</p>
        </div>`}`:`${E}
          <div class="tfb-empty">
            ${l.lock}
            <strong>ขณะนี้ปิดรับแบบประเมินการสอน</strong>
            <p>สลับไปที่แท็บ “ร้องเรียน / ติดตาม” เพื่อแจ้งเรื่องหรือดูสถานะเรื่องที่เคยส่งไว้ได้</p>
          </div>`:`${E}
      ${e.complaint_enabled?`<button type="button" class="tfb-cta-card" id="tfb-new-complaint">
        <span class="tfb-cta-icon">${l.plus}</span>
        <span style="flex:1;min-width:0">
          <strong style="display:block;font-size:15px;color:#78350F">แจ้งเรื่องร้องเรียน / ขอความช่วยเหลือ</strong>
          <span style="display:block;font-size:12.5px;color:#92400E;margin-top:2px">เลือกแบบปกปิดตัวตนหรือไม่ระบุตัวตนได้</span>
        </span>
        ${l.chevron}
      </button>`:'<div class="tfb-summary-strip" style="font-size:13px;color:var(--tfb-muted)">ขณะนี้ปิดรับเรื่องใหม่ คุณยังติดตามสถานะเรื่องที่เคยแจ้งไว้ได้ด้านล่าง</div>'}

      <h2 class="tfb-section-title">เรื่องที่คุณแจ้งไว้</h2>
      ${s.length?`<div class="tfb-group-list">
        ${s.map(d=>`<button type="button" class="tfb-row" data-open-ticket="${r(d.ticket_code)}">
          <span class="tfb-row-icon ${d.status==="closed"?"is-done":"is-warn"}">${G[d.topic]||l.message}</span>
          <span class="tfb-row-main">
            <span class="tfb-row-title">${r(U[d.topic]||d.topic)}</span>
            <span class="tfb-row-sub">${r(d.ticket_code)} · ${r(d.subject_name||"เรื่องทั่วไป")}<br>${r(M(d.created_at))}</span>
          </span>
          <span class="tfb-row-trail">
            ${R(d.status)}
            ${l.chevron}
          </span>
        </button>`).join("")}
      </div>`:`<div class="tfb-empty">
        ${l.inbox}
        <strong>ยังไม่มีเรื่องที่แจ้งไว้</strong>
        <p>เมื่อคุณส่งเรื่องร้องเรียนหรือขอความช่วยเหลือ จะมีเลขรับเรื่องให้ติดตามความคืบหน้าที่นี่</p>
      </div>`}`},tt=()=>{const e=A(t.selectedClassId),a=x.questions??[];if(!e)return I();const s=a.filter(f=>t.draftAnswers[String(f.id)]!==void 0).length,b=a.length?Math.round(s/a.length*100):0;return`<div class="tfb-eval-progress-head">
      <div class="tfb-summary-row">
        <span style="font-size:12.5px;font-weight:600;color:var(--tfb-muted)">ตอบแล้ว <strong id="tfb-eval-count" style="color:var(--tfb-ink)">${s}/${a.length}</strong> ข้อ</span>
        <span style="font-size:12px;color:var(--tfb-subtle)">1 = ควรปรับปรุง · 5 = ดีมาก</span>
      </div>
      <div class="tfb-bar" style="margin-top:6px"><span id="tfb-eval-bar" style="width:${b}%"></span></div>
    </div>

    ${e.evaluated_at?`<div style="display:flex;align-items:center;gap:6px;font-size:12.5px;font-weight:600;color:#065F46;background:#ECFDF5;border:1px solid #A7F3D0;border-radius:12px;padding:9px 12px;margin-bottom:12px">${l.check}<span>เคยส่งเมื่อ ${r(M(e.evaluated_at))} — แก้ไขแล้วส่งใหม่ได้</span></div>`:""}

    <div class="tfb-q-list">
      ${a.map(f=>{const F=String(f.id),k=t.draftAnswers[F],E=k==="NA"?"เลือกแล้ว: ยังประเมินไม่ได้":k?`${k} · ${H[k]}`:"แตะเลือก 1–5";return`<div class="tfb-q-card" data-q="${r(F)}">
          <p class="tfb-q-text">${r(f.text)}</p>
          <div class="tfb-scale" role="group" aria-label="${r(f.text)}">
            ${[1,2,3,4,5].map(d=>`<button type="button" data-q-score="${d}" class="tfb-scale-btn ${k===d?"is-selected":""}" aria-pressed="${k===d}" aria-label="ระดับ ${d} ${H[d]}">${d}</button>`).join("")}
          </div>
          <div class="tfb-q-foot">
            <span class="tfb-scale-meaning ${k!==void 0?"is-set":""}" data-q-meaning>${E}</span>
            <button type="button" class="tfb-na-btn ${k==="NA"?"is-selected":""}" data-q-na aria-pressed="${k==="NA"}">ยังประเมินไม่ได้</button>
          </div>
        </div>`}).join("")}
    </div>

    <div class="tfb-field">
      <div class="tfb-label-row">
        <label class="tfb-label" for="tfb-eval-comment">ข้อเสนอแนะเพิ่มเติม <span style="font-weight:400;color:var(--tfb-subtle)">(ไม่บังคับ)</span></label>
        <span class="tfb-counter" id="tfb-comment-count">${t.draftComment.length}/1000</span>
      </div>
      <textarea class="tfb-textarea" id="tfb-eval-comment" maxlength="1000" placeholder="เขียนข้อเสนอแนะที่เป็นประโยชน์ โดยไม่ระบุชื่อส่วนตัว">${r(t.draftComment)}</textarea>
      <p class="tfb-helper">ระบบไม่แสดงชื่อของคุณคู่กับคะแนนหรือข้อเสนอแนะ</p>
    </div>`},et=()=>{const e=x.classes??[],a=t.cDetail.trim().length;return`<div class="tfb-field" style="margin-top:2px">
      <div class="tfb-label-row"><span class="tfb-label">หัวข้อเรื่องที่ต้องการแจ้ง</span></div>
      <div class="tfb-topic-grid" role="group" aria-label="หัวข้อเรื่องร้องเรียน">
        ${Object.entries(U).map(([s,b])=>{const[f,F]=String(b).split(" / ");return`<button type="button" class="tfb-topic-card ${t.cTopic===s?"is-selected":""}" data-c-topic="${s}" aria-pressed="${t.cTopic===s}">
            ${G[s]||l.more}
            <span class="tfb-topic-text"><strong>${r(f)}</strong>${F?`<small>${r(F)}</small>`:""}</span>
          </button>`}).join("")}
      </div>
    </div>

    <div class="tfb-field">
      <div class="tfb-label-row"><span class="tfb-label">เกี่ยวข้องกับรายวิชาใด</span></div>
      <div class="tfb-chips" role="group" aria-label="เลือกรายวิชา">
        <button type="button" class="tfb-chip ${t.cClassId===""?"is-selected":""}" data-c-class="">เรื่องทั่วไป</button>
        ${e.map(s=>`
          <button type="button" class="tfb-chip ${t.cClassId===String(s.class_id)?"is-selected":""}" data-c-class="${s.class_id}">
            ${r(s.subject_name||s.class_name)}
          </button>`).join("")}
      </div>
    </div>

    <div class="tfb-field">
      <div class="tfb-label-row">
        <label class="tfb-label" for="tfb-c-detail">เล่าเหตุการณ์เท่าที่สะดวก</label>
        <span class="tfb-counter" id="tfb-detail-count">${a}/3000</span>
      </div>
      <textarea class="tfb-textarea" id="tfb-c-detail" maxlength="3000" placeholder="เกิดอะไรขึ้น โดยประมาณเมื่อไร และอยากให้โรงเรียนช่วยอย่างไร">${r(t.cDetail)}</textarea>
      <p class="tfb-helper" id="tfb-detail-hint" style="${a>0&&a<10?"color:#B45309;font-weight:600":""}">${a>0&&a<10?`กรุณาพิมพ์เพิ่มอีก ${10-a} ตัวอักษร`:"อย่างน้อย 10 ตัวอักษร"}</p>
    </div>

    <div class="tfb-field">
      <div class="tfb-label-row"><span class="tfb-label">วิธีส่งเรื่อง</span></div>
      <div class="tfb-choice-list">
        <label class="tfb-choice-card ${t.cPrivacy==="confidential"?"is-selected":""}">
          <input type="radio" name="tfb-privacy" value="confidential" ${t.cPrivacy==="confidential"?"checked":""} />
          <span>
            <strong>${r(Z.confidential)}</strong>
            <small>ผู้รับผิดชอบเห็นข้อมูลเพื่อติดต่อสอบถามเพิ่มเติมได้ แต่ครูผู้ถูกร้องเรียนไม่เห็น</small>
          </span>
        </label>
        <label class="tfb-choice-card ${t.cPrivacy==="anonymous"?"is-selected":""}">
          <input type="radio" name="tfb-privacy" value="anonymous" ${t.cPrivacy==="anonymous"?"checked":""} />
          <span>
            <strong>${r(Z.anonymous)}</strong>
            <small>ไม่ส่งชื่อผู้แจ้งออกไปให้ผู้รับผิดชอบ (การติดตามรายละเอียดอาจทำได้จำกัด)</small>
          </span>
        </label>
      </div>
    </div>

    <div class="tfb-field">
      <div role="switch" tabindex="0" aria-checked="${t.cUrgent}" class="tfb-switch-row ${t.cUrgent?"is-urgent":""}" id="tfb-urgent-toggle">
        <div style="min-width:0">
          <strong style="display:block;font-size:14px;color:${t.cUrgent?"#991B1B":"var(--tfb-ink)"}">เรื่องนี้ต้องการความช่วยเหลือเร่งด่วน</strong>
          <span style="display:block;font-size:12px;color:${t.cUrgent?"#B91C1C":"var(--tfb-subtle)"};margin-top:2px">ส่งสัญญาณให้ผู้รับผิดชอบตรวจสอบเป็นลำดับแรก</span>
        </div>
        <span class="tfb-switch-track ${t.cUrgent?"is-on":""}"><span class="tfb-switch-knob"></span></span>
      </div>
      ${t.cUrgent?`<div class="tfb-alert-box">${l.alert}<span>หากมีอันตรายหรือกังวลเรื่องความปลอดภัยตอนนี้ กรุณาแจ้งครูที่ไว้ใจได้หรือผู้ปกครองโดยตรงควบคู่กันด้วย</span></div>`:""}
    </div>`},at=()=>{const e=(x.complaints??[]).find(b=>b.ticket_code===t.selectedTicketCode);if(!e)return I();const a=X[e.status]||{step:0},s=e.updates??[];return`<div class="tfb-ticket-card">
      <div class="tfb-code-row">
        <span class="tfb-code">${r(e.ticket_code)}</span>
        <button type="button" class="tfb-copy-btn" data-copy-code="${r(e.ticket_code)}">${l.copy}<span>คัดลอก</span></button>
      </div>
      <div style="margin-top:10px;display:flex;align-items:center;gap:8px;flex-wrap:wrap">
        ${R(e.status)}
        <span style="font-size:12px;color:var(--tfb-subtle)">ส่งเมื่อ ${r(M(e.created_at))}</span>
      </div>
      <p style="font-size:16px;font-weight:700;margin:10px 0 2px;color:var(--tfb-ink)">${r(U[e.topic]||e.topic)}</p>
      <p style="font-size:13px;color:var(--tfb-muted);margin:0">${r(e.subject_name?`${e.subject_name}${e.teacher_name?` · ${e.teacher_name}`:""}`:"เรื่องทั่วไป")}</p>

      <div class="tfb-stepper" aria-label="ขั้นตอนดำเนินการ">
        ${ct.map((b,f)=>`<div class="tfb-step ${f<a.step?"is-done":""} ${f===a.step?"is-current":""}">
          <div class="tfb-step-bar"></div>
          <div class="tfb-step-label">${b.label}</div>
        </div>`).join("")}
      </div>

      <div class="tfb-timeline">
        ${s.map(b=>`<div class="tfb-tl-item">
          <div>${b.status?`<strong>${r(K[b.status]||b.status)}</strong>`:""}${b.status&&b.message?" — ":""}${b.message?r(b.message):""}</div>
          <div class="tfb-tl-date">${r(M(b.created_at))}</div>
        </div>`).join("")}
      </div>
    </div>

    <div class="tfb-summary-strip" style="margin-top:12px">
      <div class="tfb-privacy-inline" style="margin-top:0;padding-top:0;border-top:0">
        ${l.lock}
        <span>หน้านี้แสดงเฉพาะความคืบหน้าสำหรับคุณ ครูผู้ถูกร้องเรียนไม่สามารถเข้าถึงเรื่องนี้ได้</span>
      </div>
    </div>`},st=()=>{const e=t.lastSuccess??{type:"evaluation"};if(e.type==="complaint")return`<div class="tfb-success">
        <div class="tfb-success-icon">${l.checkCircle}</div>
        <h2 style="font-size:20px;font-weight:700;margin:0 0 6px">ส่งเรื่องเรียบร้อยแล้ว</h2>
        <p style="font-size:13.5px;color:var(--tfb-muted);margin:0 0 18px;line-height:1.5">ผู้รับผิดชอบจะตรวจสอบและอัปเดตสถานะให้ติดตามได้ในแอป</p>
        ${e.ticketCode?`<div style="background:#F8FAFC;border:1px solid var(--tfb-line);border-radius:14px;padding:14px;margin-bottom:18px">
          <span style="display:block;font-size:12px;color:var(--tfb-subtle);margin-bottom:4px">เลขรับเรื่องของคุณ</span>
          <div style="display:flex;align-items:center;justify-content:center;gap:10px;flex-wrap:wrap">
            <span class="tfb-code" style="font-size:18px">${r(e.ticketCode)}</span>
            <button type="button" class="tfb-copy-btn" data-copy-code="${r(e.ticketCode)}">${l.copy}<span>คัดลอก</span></button>
          </div>
        </div>`:""}
        <div style="display:grid;gap:8px">
          <button type="button" class="tfb-btn primary" id="tfb-succ-track">ดูสถานะเรื่องนี้</button>
          <button type="button" class="tfb-btn secondary" data-act="home-complaint">กลับหน้ารายการเรื่อง</button>
        </div>
      </div>`;const a=V(t.selectedClassId);return`<div class="tfb-success">
      <div class="tfb-success-icon">${l.checkCircle}</div>
      <h2 style="font-size:20px;font-weight:700;margin:0 0 6px">ส่งแบบประเมินเรียบร้อยแล้ว</h2>
      <p style="font-size:13.5px;color:var(--tfb-muted);margin:0 0 20px;line-height:1.5">ขอบคุณที่ช่วยสะท้อนการเรียน คำตอบของคุณจะแสดงเป็นภาพรวมตามเกณฑ์ความเป็นส่วนตัว</p>
      <div style="display:grid;gap:8px">
        ${a?`<button type="button" class="tfb-btn primary" id="tfb-succ-next">ประเมินวิชาถัดไป: ${r(a.subject_name||a.class_name)}</button>`:""}
        <button type="button" class="tfb-btn ${a?"secondary":"primary"}" data-act="home">กลับหน้ารายวิชาทั้งหมด</button>
      </div>
    </div>`},rt=()=>t.screen==="evaluation"?`<div class="tfb-sticky-bar"><div class="tfb-sticky-inner">
        <button type="button" class="tfb-btn primary" id="tfb-submit-eval">ส่งแบบประเมิน</button>
      </div></div>`:t.screen==="complaint"?`<div class="tfb-sticky-bar"><div class="tfb-sticky-inner">
        <button type="button" class="tfb-btn primary" id="tfb-submit-complaint">ส่งเรื่องร้องเรียน</button>
      </div></div>`:"",L=()=>{var s,b,f,F,k,E,d,_;const e=t.screen==="evaluation"||t.screen==="complaint";O(e);let a="";if(t.screen==="home"?a=I():t.screen==="evaluation"?a=tt():t.screen==="complaint"?a=et():t.screen==="ticket"?a=at():t.screen==="success"&&(a=st()),n.innerHTML=`<div class="tfb-root">
      ${Q()}
      <div class="tfb-body tfb-view ${e?"has-sticky-bar":""}">${a}</div>
      ${rt()}
    </div>`,(s=n.querySelector('[data-act="portal"]'))==null||s.addEventListener("click",J),n.querySelectorAll('[data-act="home"]').forEach(o=>o.addEventListener("click",()=>{t.activeTab="eval",y("home")})),n.querySelectorAll('[data-act="home-complaint"]').forEach(o=>o.addEventListener("click",()=>{t.activeTab="complaint",y("home")})),(b=n.querySelector('[data-act="back-from-complaint"]'))==null||b.addEventListener("click",()=>{t.previousScreen==="evaluation"&&A(t.selectedClassId)?y("evaluation"):(t.activeTab="complaint",y("home"))}),(f=n.querySelector('[data-act="complaint-for-class"]'))==null||f.addEventListener("click",()=>{t.cClassId=t.selectedClassId?String(t.selectedClassId):"",t.previousScreen="evaluation",y("complaint")}),n.querySelectorAll("[data-copy-code]").forEach(o=>{o.addEventListener("click",async()=>{const h=await dt(o.dataset.copyCode);T(h?"คัดลอกเลขรับเรื่องแล้ว":`เลขรับเรื่อง: ${o.dataset.copyCode}`,h?"success":"info")})}),t.screen==="home"&&(n.querySelectorAll("[data-tab]").forEach(o=>{o.addEventListener("click",()=>{t.activeTab=o.dataset.tab,L()})}),n.querySelectorAll("[data-pick-class]").forEach(o=>{o.addEventListener("click",()=>{const h=A(o.dataset.pickClass);h&&(t.selectedClassId=h.class_id,D(h),y("evaluation"))})}),(F=n.querySelector("#tfb-new-complaint"))==null||F.addEventListener("click",()=>{t.cClassId="",t.previousScreen="home",y("complaint")}),n.querySelectorAll("[data-open-ticket]").forEach(o=>{o.addEventListener("click",()=>{t.selectedTicketCode=o.dataset.openTicket,y("ticket")})})),t.screen==="evaluation"){const o=()=>{const w=(x.questions??[]).length,g=(x.questions??[]).filter(u=>t.draftAnswers[String(u.id)]!==void 0).length,i=n.querySelector("#tfb-eval-bar"),c=n.querySelector("#tfb-eval-count");i&&(i.style.width=`${w?Math.round(g/w*100):0}%`),c&&(c.textContent=`${g}/${w}`)};n.querySelectorAll("[data-q]").forEach(w=>{const g=w.dataset.q,i=w.querySelector("[data-q-meaning]"),c=w.querySelector("[data-q-na]"),u=[...w.querySelectorAll("[data-q-score]")];u.forEach($=>{$.addEventListener("click",()=>{const B=Number($.dataset.qScore);z(8),t.draftAnswers[g]=B,u.forEach(N=>{const Y=Number(N.dataset.qScore)===B;N.classList.toggle("is-selected",Y),N.setAttribute("aria-pressed",String(Y))}),c==null||c.classList.remove("is-selected"),c==null||c.setAttribute("aria-pressed","false"),i&&(i.textContent=`${B} · ${H[B]}`,i.classList.add("is-set")),o()})}),c==null||c.addEventListener("click",()=>{z(6),t.draftAnswers[g]==="NA"?(delete t.draftAnswers[g],c.classList.remove("is-selected"),c.setAttribute("aria-pressed","false"),i&&(i.textContent="แตะเลือก 1–5",i.classList.remove("is-set"))):(t.draftAnswers[g]="NA",u.forEach($=>{$.classList.remove("is-selected"),$.setAttribute("aria-pressed","false")}),c.classList.add("is-selected"),c.setAttribute("aria-pressed","true"),i&&(i.textContent="เลือกแล้ว: ยังประเมินไม่ได้",i.classList.add("is-set"))),o()})});const h=n.querySelector("#tfb-eval-comment"),S=n.querySelector("#tfb-comment-count");h==null||h.addEventListener("input",()=>{t.draftComment=h.value,S&&(S.textContent=`${h.value.length}/1000`)}),(k=n.querySelector("#tfb-submit-eval"))==null||k.addEventListener("click",async w=>{const g=w.currentTarget,i={};let c=!1;for(const u of x.questions??[]){const $=String(u.id);t.draftAnswers[$]==="NA"?i[$]=null:typeof t.draftAnswers[$]=="number"&&(i[$]=t.draftAnswers[$],c=!0)}if(!c&&!t.draftComment.trim()){T("กรุณาให้คะแนนอย่างน้อย 1 ข้อ หรือเขียนข้อเสนอแนะ","warning");return}g.disabled=!0,g.textContent="กำลังส่งแบบประเมิน...";try{await it({classId:t.selectedClassId,answers:i,comment:t.draftComment}),z(14),await j(),t.lastSuccess={type:"evaluation"},y("success")}catch(u){T(P(u),"error"),g.disabled=!1,g.textContent="ส่งแบบประเมิน"}})}if(t.screen==="complaint"){n.querySelectorAll("[data-c-topic]").forEach(i=>{i.addEventListener("click",()=>{z(6),t.cTopic=i.dataset.cTopic,n.querySelectorAll("[data-c-topic]").forEach(c=>{const u=c.dataset.cTopic===t.cTopic;c.classList.toggle("is-selected",u),c.setAttribute("aria-pressed",String(u))})})}),n.querySelectorAll("[data-c-class]").forEach(i=>{i.addEventListener("click",()=>{t.cClassId=i.dataset.cClass,n.querySelectorAll("[data-c-class]").forEach(c=>c.classList.toggle("is-selected",c.dataset.cClass===t.cClassId))})});const o=n.querySelector("#tfb-c-detail"),h=n.querySelector("#tfb-detail-count"),S=n.querySelector("#tfb-detail-hint");o==null||o.addEventListener("input",()=>{t.cDetail=o.value;const i=o.value.trim().length;h&&(h.textContent=`${o.value.length}/3000`),S&&(i>0&&i<10?(S.textContent=`กรุณาพิมพ์เพิ่มอีก ${10-i} ตัวอักษร`,S.style.color="#B45309",S.style.fontWeight="600"):(S.textContent="อย่างน้อย 10 ตัวอักษร",S.style.color="",S.style.fontWeight=""))}),n.querySelectorAll('input[name="tfb-privacy"]').forEach(i=>{i.addEventListener("change",()=>{t.cPrivacy=i.value,n.querySelectorAll(".tfb-choice-card").forEach(c=>{const u=c.querySelector("input");c.classList.toggle("is-selected",!!(u!=null&&u.checked))})})});const w=()=>{t.cUrgent=!t.cUrgent,z(8),L()},g=n.querySelector("#tfb-urgent-toggle");g==null||g.addEventListener("click",w),g==null||g.addEventListener("keydown",i=>{(i.key===" "||i.key==="Enter")&&(i.preventDefault(),w())}),(E=n.querySelector("#tfb-submit-complaint"))==null||E.addEventListener("click",async i=>{const c=i.currentTarget;if(!t.cTopic){T("กรุณาเลือกหัวข้อเรื่องที่ต้องการแจ้ง","warning");return}if(t.cDetail.trim().length<10){T("กรุณาเล่าเหตุการณ์อย่างน้อย 10 ตัวอักษร","warning"),o==null||o.focus();return}c.disabled=!0,c.textContent="กำลังส่งเรื่อง...";try{const u=await nt({classId:t.cClassId||null,topic:t.cTopic,detail:t.cDetail.trim(),privacy:t.cPrivacy,isUrgent:t.cUrgent});z(14),t.cTopic="",t.cDetail="",t.cUrgent=!1,t.cPrivacy="confidential",await j(),t.lastSuccess={type:"complaint",ticketCode:u.ticket_code},y("success")}catch(u){T(P(u),"error"),c.disabled=!1,c.textContent="ส่งเรื่องร้องเรียน"}})}t.screen==="success"&&((d=n.querySelector("#tfb-succ-track"))==null||d.addEventListener("click",()=>{var o;t.selectedTicketCode=(o=t.lastSuccess)==null?void 0:o.ticketCode,y("ticket")}),(_=n.querySelector("#tfb-succ-next"))==null||_.addEventListener("click",()=>{const o=V(t.selectedClassId);if(!o){y("home");return}t.selectedClassId=o.class_id,D(o),y("evaluation")}))};L()}export{gt as renderStudentTeacherFeedback};
