// Chat UI interactions with localStorage persistence
document.addEventListener('DOMContentLoaded', function(){
  const contacts = document.querySelectorAll('.contact');
  const messagesEl = document.getElementById('messages');
  const chatName = document.getElementById('chatName');
  const chatAvatar = document.getElementById('chatAvatar');
  const chatStatus = document.getElementById('chatStatus');
  const sendBtn = document.getElementById('sendBtn');
  const input = document.getElementById('messageInput');
  let attachments = [];
  let currentContactId = null;

  // Hidden file input for attachments
  const attachInput = document.createElement('input');
  attachInput.type = 'file';
  attachInput.multiple = true;
  attachInput.accept = 'image/*,application/pdf';
  attachInput.style.display = 'none';
  document.body.appendChild(attachInput);

  // Composer attach button
  const composer = document.querySelector('.composer');
  const attachBtn = document.createElement('button');
  attachBtn.type = 'button';
  attachBtn.className = 'attach';
  attachBtn.innerHTML = '📎';
  attachBtn.title = 'Attach files';
  attachBtn.addEventListener('click', ()=> attachInput.click());
  composer.insertBefore(attachBtn, composer.firstChild);

  const attachmentPreview = document.createElement('div');
  attachmentPreview.className = 'attachment-preview';
  composer.parentNode.insertBefore(attachmentPreview, composer);

  attachInput.addEventListener('change', function(e){
    attachments = Array.from(e.target.files).slice(0,5); // limit 5 files
    renderAttachmentPreview();
  });

  // Wire up contacts and send
  contacts.forEach(c => c.addEventListener('click', () => selectContact(c)));
  sendBtn.addEventListener('click', sendMessage);
  input.addEventListener('keypress', function(e){ if(e.key==='Enter' && !e.shiftKey){ e.preventDefault(); sendMessage(); } });

  // Persistence helpers
  function storageKey(contactId){ return 'chat_' + contactId; }
  function loadMessages(contactId){
    try{
      const raw = localStorage.getItem(storageKey(contactId));
      return raw ? JSON.parse(raw) : [];
    }catch(e){ return []; }
  }
  function saveMessages(contactId, messages){
    try{ localStorage.setItem(storageKey(contactId), JSON.stringify(messages)); }catch(e){ console.warn('Failed to save messages', e); }
  }

  // Rendering
  function renderMessages(messages){
    messagesEl.innerHTML = '';
    messages.forEach(msg => {
      const b = document.createElement('div');
      b.className = 'bubble ' + (msg.from === 'you' ? 'you' : 'them');
      let html = '';
      if (msg.text) html += '<div>' + escapeHtml(msg.text) + '</div>';
      if (Array.isArray(msg.attachments)){
        msg.attachments.forEach(a => {
          if (a.dataUrl && a.type && a.type.startsWith('image/')){
            html += '<div style="margin-top:8px"><img src="'+a.dataUrl+'" style="max-width:240px;border-radius:8px;border:1px solid #e6eef8"></div>';
          } else {
            html += '<div style="margin-top:8px"><a href="'+(a.dataUrl||'#')+'" download="'+escapeHtml(a.name)+'">'+escapeHtml(a.name)+'</a></div>';
          }
        });
      }
      const t = new Date(msg.time);
      const hh = t.getHours();
      const mm = (t.getMinutes()<10? '0':'')+t.getMinutes();
      const hour12 = ((hh+11)%12+1);
      const ampm = hh>=12? 'PM':'AM';
      html += '<div class="time">'+hour12+':'+mm+' '+ampm+'</div>';
      b.innerHTML = html;
      messagesEl.appendChild(b);
    });
    scrollToBottom();
  }

  function renderAttachmentPreview(){
    attachmentPreview.innerHTML = '';
    attachments.forEach((file, idx)=>{
      const item = document.createElement('div');
      item.className = 'attachment-item';
      const name = document.createElement('div'); name.textContent = file.name; name.style.fontWeight='600';
      item.appendChild(name);
      if (file.type.startsWith('image/')){
        const img = document.createElement('img'); img.className='attachment-thumb'; img.src = URL.createObjectURL(file); item.appendChild(img);
      }
      const removeBtn = document.createElement('button'); removeBtn.textContent='Remove'; removeBtn.style.marginLeft='8px';
      removeBtn.addEventListener('click', ()=>{ attachments.splice(idx,1); renderAttachmentPreview(); });
      item.appendChild(removeBtn);
      attachmentPreview.appendChild(item);
    });
  }

  function selectContact(el){
    contacts.forEach(x=>x.classList.remove('active'));
    el.classList.add('active');
    contacts.forEach(x=>x.style.background='');
    el.style.background='#eef6ff';
    currentContactId = el.dataset.id || el.getAttribute('data-id') || 'unknown';
    const name = el.querySelector('.contact-name').textContent;
    const avatar = el.querySelector('.avatar').textContent;
    chatName.textContent = name;
    chatAvatar.textContent = avatar;
    chatStatus.textContent = 'Online';
    const msgs = loadMessages(currentContactId);
    renderMessages(msgs);
  }

  // Send message: convert attachments to data URLs (images) before saving
  function sendMessage(){
    const text = input.value.trim();
    if(!text && attachments.length===0) return;
    const now = new Date();

    // Convert attachments -> promises of {name,type,dataUrl?}
    const readers = attachments.map(f => new Promise((res)=>{
      if (f.type.startsWith('image/')){
        const r = new FileReader(); r.onload = () => res({name: f.name, type: f.type, dataUrl: r.result}); r.readAsDataURL(f);
      } else {
        res({name: f.name, type: f.type, dataUrl: null});
      }
    }));

    Promise.all(readers).then(attList => {
      const msg = { from: 'you', text: text || '', time: now.toISOString(), attachments: attList };
      const msgs = loadMessages(currentContactId);
      msgs.push(msg);
      saveMessages(currentContactId, msgs);
      renderMessages(msgs);

      // clear input and attachments
      input.value = '';
      attachments = [];
      renderAttachmentPreview();

      // simulated reply
      setTimeout(()=>{
        const reply = { from: 'them', text: 'Thanks — we will update you shortly.', time: new Date().toISOString(), attachments: [] };
        const m = loadMessages(currentContactId);
        m.push(reply);
        saveMessages(currentContactId, m);
        renderMessages(m);
      }, 800);
    });
  }

  function escapeHtml(s){ return s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;'); }
  function scrollToBottom(){ messagesEl.scrollTop = messagesEl.scrollHeight; }

  // contact search
  const searchEl = document.getElementById('contactSearch');
  if (searchEl) searchEl.addEventListener('input', function(){
    const q = this.value.toLowerCase();
    document.querySelectorAll('#contactsList .contact').forEach(c=>{
      const name = c.querySelector('.contact-name').textContent.toLowerCase();
      c.style.display = name.indexOf(q)>-1 ? '' : 'none';
    });
  });

  // select first contact by default
  const first = document.querySelector('.contact');
  if (first) selectContact(first);
});
