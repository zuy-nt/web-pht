const WORKER_URL = 'https://chatbot-pht.nguyenthanhduy10101010.workers.dev';

document.body.insertAdjacentHTML('beforeend', `
<style>
  #cb-open{position:fixed;right:20px;bottom:90px;z-index:1000;width:60px;height:60px;border:0;border-radius:50%;background:linear-gradient(135deg,#0084ff,#7b5cff);color:#fff;cursor:pointer;box-shadow:0 6px 18px rgba(0,0,0,.25);display:flex;align-items:center;justify-content:center}
  #cb-box{position:fixed;right:20px;bottom:160px;z-index:1000;width:min(340px,calc(100vw - 40px));background:#fff;color:#111;border-radius:16px;overflow:hidden;box-shadow:0 8px 30px rgba(0,0,0,.2)}
  #cb-box[hidden]{display:none}
  .cb-head{background:#0084ff;color:#fff;padding:12px 16px;font-weight:600}
  #cb-log{height:min(320px,45vh);overflow-y:auto;padding:12px;display:flex;flex-direction:column;gap:8px}
  .cb-msg{max-width:80%;margin:0;padding:8px 12px;border-radius:18px;font-size:14px;line-height:1.45;white-space:pre-wrap;overflow-wrap:anywhere}
  .cb-bot{align-self:flex-start;background:#e9eaee;color:#111;border-bottom-left-radius:4px}
  .cb-user{align-self:flex-end;background:#0084ff;color:#fff;border-bottom-right-radius:4px}
  #cb-form{display:flex;gap:8px;padding:10px;border-top:1px solid #eee}
  #cb-input{flex:1;min-width:0;padding:9px 14px;border:1px solid #ddd;border-radius:20px;background:#f5f6f7;color:#111}
  #cb-form button{border:0;background:none;color:#0084ff;font-weight:600;cursor:pointer}
</style>
<button id="cb-open" aria-label="Mở trợ lý hỏi đáp">
  <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
    <rect x="4" y="8" width="16" height="12" rx="4"/>
    <path d="M12 8V4M2 13v2M22 13v2M9 17h6"/>
    <circle cx="12" cy="3.5" r="1"/>
    <circle cx="9" cy="13" r="1" fill="currentColor"/>
    <circle cx="15" cy="13" r="1" fill="currentColor"/>
  </svg>
</button>
<div id="cb-box" hidden>
  <div class="cb-head">Trợ lý Phạm Hồng Thái</div>
  <div id="cb-log"></div>
  <form id="cb-form">
    <input id="cb-input" placeholder="Nhập câu hỏi..." aria-label="Câu hỏi" autocomplete="off">
    <button>Gửi</button>
  </form>
</div>`);

const el = id => document.getElementById(id);

function add(type, text) {
  const p = document.createElement('p');
  p.className = `cb-msg cb-${type}`;
  p.textContent = text;
  el('cb-log').append(p);
  el('cb-log').scrollTop = el('cb-log').scrollHeight;
  return p;
}

add('bot', 'Chào bạn! Bạn cần hỏi gì?');
el('cb-open').onclick = () => { el('cb-box').hidden = !el('cb-box').hidden; };

el('cb-form').onsubmit = async e => {
  e.preventDefault();
  const q = el('cb-input').value.trim();
  if (!q) return;
  add('user', q);
  el('cb-input').value = '';
  const reply = add('bot', 'Đang trả lời...');
  try {
    const r = await fetch(WORKER_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ question: q })
    });
    reply.textContent = (await r.json()).answer;
  } catch {
    reply.textContent = 'Không kết nối được, bạn thử lại sau.';
  }
  el('cb-log').scrollTop = el('cb-log').scrollHeight;
};