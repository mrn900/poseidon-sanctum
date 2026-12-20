// Poseidon Cloud Upgrades: Financial Strategy Studio, Topic Mute Panel, Persistent Fallback Banner, Mobile & Scroll UX
(function () {
  'use strict';

  // ---------- 1. Inject CSS for Strategy Studio, Mute Panel, Fallback Banner & Mobile/Scroll UX ----------
  const style = document.createElement('style');
  style.textContent = `
    #poseidonFallbackBanner {
      position: fixed; top: 0; left: 0; right: 0; z-index: 9999;
      background: linear-gradient(90deg, #7c2d12, #b45309);
      color: #fffbeb; font-size: 13px; font-weight: 600;
      padding: 10px 16px; display: none; align-items: center; justify-content: space-between; gap: 12px;
      box-shadow: 0 4px 16px rgba(0,0,0,0.45);
    }
    #poseidonFallbackBanner.visible { display: flex; }
    #poseidonFallbackBanner button {
      background: rgba(255,255,255,0.2); border: 1px solid rgba(255,255,255,0.35);
      color: #fff; border-radius: 6px; padding: 4px 10px; cursor: pointer; font-size: 12px; min-height: 32px;
    }
    .p-upg-fab-bar {
      position: fixed; bottom: 84px; right: 14px; z-index: 900;
      display: flex; flex-direction: column; gap: 8px;
    }
    .p-upg-fab {
      background: rgba(15, 23, 42, 0.92); color: #f5d076;
      border: 1px solid rgba(212, 175, 55, 0.45); border-radius: 999px;
      padding: 8px 14px; font-size: 12.5px; font-weight: 600; cursor: pointer;
      box-shadow: 0 4px 14px rgba(0,0,0,0.35); min-height: 44px; min-width: 44px;
      display: inline-flex; align-items: center; justify-content: center; gap: 6px;
      backdrop-filter: blur(8px);
    }
    .p-upg-fab:hover { background: rgba(30, 41, 59, 0.98); border-color: #f5d076; }
    .p-upg-modal-backdrop {
      position: fixed; inset: 0; z-index: 9500; background: rgba(2, 6, 23, 0.78);
      display: none; align-items: center; justify-content: center; padding: 12px;
    }
    .p-upg-modal-backdrop.open { display: flex; }
    .p-upg-modal {
      background: #0f172a; color: #e2e8f0; border: 1px solid rgba(212, 175, 55, 0.35);
      border-radius: 14px; width: 100%; max-width: 820px; max-height: 90vh;
      display: flex; flex-direction: column; overflow: hidden; box-shadow: 0 20px 60px rgba(0,0,0,0.6);
    }
    .p-upg-modal-head {
      padding: 14px 18px; border-bottom: 1px solid rgba(148,163,184,0.18);
      display: flex; align-items: center; justify-content: space-between;
    }
    .p-upg-modal-head h3 { margin: 0; font-size: 16px; color: #f5d076; }
    .p-upg-modal-body { padding: 16px 18px; overflow-y: auto; flex: 1; }
    .p-upg-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); gap: 10px; margin-bottom: 12px; }
    .p-upg-field label { display: block; font-size: 11.5px; color: #94a3b8; margin-bottom: 4px; }
    .p-upg-field input, .p-upg-field select {
      width: 100%; box-sizing: border-box; background: #1e293b; color: #f8fafc;
      border: 1px solid rgba(148,163,184,0.28); border-radius: 8px; padding: 9px 10px; font-size: 13.5px; min-height: 44px;
    }
    .p-upg-btn {
      background: linear-gradient(135deg, #d4af37, #b8860b); color: #0f172a; border: none;
      border-radius: 8px; padding: 10px 16px; font-weight: 700; cursor: pointer; min-height: 44px; font-size: 13.5px;
    }
    .p-upg-btn.ghost {
      background: transparent; color: #cbd5e1; border: 1px solid rgba(148,163,184,0.35);
    }
    .p-upg-chip {
      display: inline-flex; align-items: center; gap: 6px; padding: 6px 10px; border-radius: 999px;
      background: rgba(239, 68, 68, 0.14); border: 1px solid rgba(239, 68, 68, 0.35);
      color: #fca5a5; font-size: 12.5px; margin: 4px 6px 4px 0;
    }
    .p-upg-chip button {
      background: none; border: none; color: #fca5a5; cursor: pointer; font-weight: 700; padding: 0 2px; font-size: 14px;
    }
    .p-upg-dossier {
      background: #020617; border: 1px solid rgba(148,163,184,0.2); border-radius: 10px;
      padding: 16px; margin-top: 14px; white-space: pre-wrap; font-size: 13.5px; line-height: 1.6;
      max-height: 46vh; overflow-y: auto;
    }
    .p-upg-saved-item {
      display: flex; align-items: center; justify-content: space-between; gap: 8px;
      padding: 10px 12px; border-radius: 8px; background: rgba(30,41,59,0.65);
      border: 1px solid rgba(148,163,184,0.16); margin-bottom: 8px; cursor: pointer;
    }
    .p-upg-saved-item:hover { border-color: rgba(212,175,55,0.45); }
    /* Mobile UX polish for 375px, 390px, 414px */
    @media (max-width: 480px) {
      button, .icon-btn, .action-btn { min-height: 42px; }
      #messages { scroll-behavior: auto; padding-bottom: 24px; }
      .msg .bubble, .bubble { line-height: 1.55; word-break: break-word; }
      .p-upg-fab-bar { bottom: 76px; right: 10px; }
      .p-upg-fab { padding: 8px 12px; font-size: 12px; }
    }
  `;
  document.head.appendChild(style);

  // ---------- 2. Persistent Dismissible Gemini-Fallback Banner ----------
  const banner = document.createElement('div');
  banner.id = 'poseidonFallbackBanner';
  banner.innerHTML = `<span id="poseidonFallbackText">Model switched to Gemini (daily cap reached).</span><button type="button" id="poseidonFallbackDismiss">Dismiss</button>`;
  document.body.prepend(banner);
  document.getElementById('poseidonFallbackDismiss').onclick = () => banner.classList.remove('visible');

  window.showPoseidonFallbackBanner = function (msg) {
    const el = document.getElementById('poseidonFallbackText');
    if (el && msg) el.textContent = msg;
    banner.classList.add('visible');
  };

  // Hook fetch to detect fallback notices from /api/chat or /api/chat-stream
  const _prevFetch = window.fetch;
  window.fetch = async function (input, init) {
    const resp = await _prevFetch.call(this, input, init);
    try {
      const u = typeof input === 'string' ? input : (input && input.url ? input.url : '');
      if (u.includes('/api/chat') && !u.includes('stream') && resp.ok) {
        const clone = resp.clone();
        clone.json().then(d => {
          if (d && (d.fallbackNotice || d.fellBackToGemini)) {
            window.showPoseidonFallbackBanner(d.fallbackNotice || 'Daily cap reached — automatically fell back to Gemini.');
          }
        }).catch(() => {});
      }
    } catch {}
    return resp;
  };

  // ---------- 3. Floating Quick Access Buttons (Strategy Studio + Topic Mute) ----------
  const fabBar = document.createElement('div');
  fabBar.className = 'p-upg-fab-bar';
  fabBar.innerHTML = `
    <button type="button" class="p-upg-fab" id="openStrategyStudioBtn" title="Financial & Business Strategy Mode">💼 Strategy</button>
    <button type="button" class="p-upg-fab" id="openMuteModalBtn" title="Mute / Unmute Topics">🔇 Mutes</button>
  `;
  document.body.appendChild(fabBar);

  // ---------- 4. Topic Mute Modal ----------
  const muteBackdrop = document.createElement('div');
  muteBackdrop.className = 'p-upg-modal-backdrop';
  muteBackdrop.innerHTML = `
    <div class="p-upg-modal" style="max-width:520px;">
      <div class="p-upg-modal-head">
        <h3>🔇 Muted Topics (Memory &amp; Echo Filter)</h3>
        <button type="button" class="p-upg-btn ghost" id="closeMuteModalBtn" style="padding:4px 10px; min-height:36px;">✕</button>
      </div>
      <div class="p-upg-modal-body">
        <p style="font-size:13px; color:#94a3b8; margin-top:0;">
          Muted topics are stripped from Poseidon's memory digest, blocked from echoes, and prevented from being re-learned.
        </p>
        <div style="display:flex; gap:8px; margin-bottom:14px;">
          <input id="muteTopicInput" type="text" placeholder="e.g. Senga, the farm..." style="flex:1; background:#1e293b; color:#fff; border:1px solid rgba(148,163,184,0.3); border-radius:8px; padding:10px; min-height:44px;" />
          <button type="button" class="p-upg-btn" id="addMuteTopicBtn">Mute</button>
        </div>
        <div id="mutedTopicsList" style="min-height:40px;"></div>
      </div>
    </div>
  `;
  document.body.appendChild(muteBackdrop);

  async function refreshMutedTopics() {
    const listEl = document.getElementById('mutedTopicsList');
    try {
      const r = await fetch('/api/brain/muted');
      const d = await r.json();
      const topics = d.mutedTopics || [];
      if (!topics.length) {
        listEl.innerHTML = '<span style="font-size:12.5px; color:#64748b;">No topics muted.</span>';
        return;
      }
      listEl.innerHTML = topics.map(t =>
        `<span class="p-upg-chip">${String(t).replace(/</g, '&lt;')}<button type="button" data-unmute="${String(t).replace(/"/g, '&quot;')}" title="Unmute">×</button></span>`
      ).join('');
      listEl.querySelectorAll('button[data-unmute]').forEach(btn => {
        btn.onclick = async () => {
          await fetch('/api/brain/unmute', {
            method: 'POST', headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ topic: btn.getAttribute('data-unmute') })
          });
          refreshMutedTopics();
        };
      });
    } catch {
      listEl.innerHTML = '<span style="font-size:12.5px; color:#f87171;">Could not load muted topics (server unreachable).</span>';
    }
  }

  document.getElementById('openMuteModalBtn').onclick = () => { muteBackdrop.classList.add('open'); refreshMutedTopics(); };
  document.getElementById('closeMuteModalBtn').onclick = () => muteBackdrop.classList.remove('open');
  document.getElementById('addMuteTopicBtn').onclick = async () => {
    const inp = document.getElementById('muteTopicInput');
    const topic = (inp.value || '').trim();
    if (!topic) return;
    await fetch('/api/brain/mute', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ topic })
    });
    inp.value = '';
    refreshMutedTopics();
  };

  // ---------- 5. Financial / Portfolio Strategy Studio Modal ----------
  const stratBackdrop = document.createElement('div');
  stratBackdrop.className = 'p-upg-modal-backdrop';
  stratBackdrop.innerHTML = `
    <div class="p-upg-modal">
      <div class="p-upg-modal-head">
        <h3>💼 Financial &amp; Business Strategy Studio</h3>
        <button type="button" class="p-upg-btn ghost" id="closeStrategyStudioBtn" style="padding:4px 10px; min-height:36px;">✕</button>
      </div>
      <div class="p-upg-modal-body">
        <div class="p-upg-grid">
          <div class="p-upg-field">
            <label>Country / Market</label>
            <input id="stratCountry" type="text" value="Zimbabwe" placeholder="e.g. Zimbabwe, South Africa, UK" />
          </div>
          <div class="p-upg-field">
            <label>Available Budget</label>
            <input id="stratBudget" type="text" value="$5,000" placeholder="e.g. $2,000, $15,000" />
          </div>
          <div class="p-upg-field">
            <label>Risk / Horizon</label>
            <select id="stratRisk">
              <option value="Balanced (Fast Cash + Long-Term)">Balanced (Fast Cash + Long-Term)</option>
              <option value="Aggressive Fast Cash (30-90 Days)">Aggressive Fast Cash (30-90 Days)</option>
              <option value="Long-Term Compounding (1-5 Years)">Long-Term Compounding (1-5 Years)</option>
            </select>
          </div>
          <div class="p-upg-field">
            <label>Timeframe</label>
            <input id="stratTimeframe" type="text" value="6-12 months" placeholder="e.g. 90 days, 1 year" />
          </div>
        </div>
        <div class="p-upg-field" style="margin-bottom:12px;">
          <label>Optional Focus / Industry (leave blank for broad market scan)</label>
          <input id="stratFocus" type="text" placeholder="e.g. logistics, solar, agriculture, B2B services, e-commerce" />
        </div>
        <div style="display:flex; gap:8px; flex-wrap:wrap; align-items:center;">
          <button type="button" class="p-upg-btn" id="generateStrategyBtn">Generate Full Dossier</button>
          <button type="button" class="p-upg-btn ghost" id="copyStrategyBtn" style="display:none;">Copy for AI Presentation</button>
          <span id="stratStatus" style="font-size:12.5px; color:#94a3b8;"></span>
        </div>
        <div id="stratOutput" class="p-upg-dossier" style="display:none;"></div>
        <div style="margin-top:16px;">
          <h4 style="margin:0 0 8px 0; font-size:13px; color:#94a3b8;">Saved Strategy Dossiers</h4>
          <div id="stratSavedList"></div>
        </div>
      </div>
    </div>
  `;
  document.body.appendChild(stratBackdrop);

  let currentStrategyContent = '';

  async function loadSavedStrategies() {
    const listEl = document.getElementById('stratSavedList');
    try {
      const r = await fetch('/api/strategies');
      const d = await r.json();
      const items = d.strategies || [];
      if (!items.length) {
        listEl.innerHTML = '<span style="font-size:12.5px; color:#64748b;">No saved strategies yet. Generate your first dossier above.</span>';
        return;
      }
      listEl.innerHTML = items.map(s => `
        <div class="p-upg-saved-item" data-sid="${s.id}">
          <div>
            <strong style="font-size:13px; color:#f8fafc;">${String(s.title || s.country).replace(/</g, '&lt;')}</strong>
            <div style="font-size:11.5px; color:#94a3b8;">${String(s.riskTolerance || '')} · ${String(s.timeframe || '')}</div>
          </div>
          <button type="button" class="p-upg-btn ghost" data-del-sid="${s.id}" style="padding:4px 10px; min-height:34px; font-size:12px;">Delete</button>
        </div>
      `).join('');
      listEl.querySelectorAll('.p-upg-saved-item').forEach(el => {
        el.onclick = (e) => {
          if (e.target.hasAttribute('data-del-sid')) return;
          const s = items.find(x => x.id === el.getAttribute('data-sid'));
          if (s) {
            currentStrategyContent = s.content || '';
            const out = document.getElementById('stratOutput');
            out.textContent = currentStrategyContent;
            out.style.display = 'block';
            document.getElementById('copyStrategyBtn').style.display = 'inline-block';
          }
        };
      });
      listEl.querySelectorAll('button[data-del-sid]').forEach(btn => {
        btn.onclick = async (e) => {
          e.stopPropagation();
          await fetch('/api/strategies/' + encodeURIComponent(btn.getAttribute('data-del-sid')), { method: 'DELETE' });
          loadSavedStrategies();
        };
      });
    } catch {
      listEl.innerHTML = '<span style="font-size:12.5px; color:#f87171;">Could not load saved strategies.</span>';
    }
  }

  document.getElementById('openStrategyStudioBtn').onclick = () => { stratBackdrop.classList.add('open'); loadSavedStrategies(); };
  document.getElementById('closeStrategyStudioBtn').onclick = () => stratBackdrop.classList.remove('open');
  document.getElementById('copyStrategyBtn').onclick = async () => {
    if (!currentStrategyContent) return;
    try {
      await navigator.clipboard.writeText(currentStrategyContent);
      document.getElementById('stratStatus').textContent = 'Copied full presentation-ready dossier to clipboard!';
    } catch {}
  };
  document.getElementById('generateStrategyBtn').onclick = async () => {
    const btn = document.getElementById('generateStrategyBtn');
    const st = document.getElementById('stratStatus');
    const out = document.getElementById('stratOutput');
    btn.disabled = true;
    st.textContent = 'Analyzing market economics, fast-cash & long-term plays, and Poseidon library...';
    try {
      const res = await fetch('/api/strategies/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          country: document.getElementById('stratCountry').value,
          budget: document.getElementById('stratBudget').value,
          riskTolerance: document.getElementById('stratRisk').value,
          timeframe: document.getElementById('stratTimeframe').value,
          focusArea: document.getElementById('stratFocus').value,
        }),
      });
      const d = await res.json();
      if (!res.ok || !d.ok) throw new Error(d.error || 'Generation failed');
      currentStrategyContent = d.strategy.content || '';
      out.textContent = currentStrategyContent;
      out.style.display = 'block';
      document.getElementById('copyStrategyBtn').style.display = 'inline-block';
      st.textContent = 'Dossier generated and saved.';
      loadSavedStrategies();
    } catch (e) {
      st.textContent = 'Error: ' + e.message;
    } finally {
      btn.disabled = false;
    }
  };

  // ---------- 6. Smooth Anti-Flicker Auto-Scroll for Chat Messages ----------
  const msgsEl = document.getElementById('messages');
  if (msgsEl && typeof MutationObserver !== 'undefined') {
    let rafId = null;
    const obs = new MutationObserver(() => {
      const distFromBottom = msgsEl.scrollHeight - msgsEl.scrollTop - msgsEl.clientHeight;
      if (distFromBottom < 140) {
        if (rafId) cancelAnimationFrame(rafId);
        rafId = requestAnimationFrame(() => {
          msgsEl.scrollTop = msgsEl.scrollHeight;
          rafId = null;
        });
      }
    });
    obs.observe(msgsEl, { childList: true, subtree: true, characterData: true });
  }
})();
