'use strict';
(() => {
  const DATA = window.CRM_DATA;
  const KEY = 'jonkoping-prospect-notebook:v1';
  const STATUSES = ['Not contacted','Contact attempted','Conversation held','Demo booked','Proposal sent','Won','Lost','Do not contact'];
  const CLOSED = new Set(['Won','Lost','Do not contact']);
  const ids = new Set(DATA.prospects.map(p => p.id));
  const $ = selector => document.querySelector(selector);
  const esc = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const today = () => { const d=new Date(); return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`; };
  const validDate = v => typeof v==='string' && (v==='' || /^\d{4}-\d{2}-\d{2}$/.test(v) && !Number.isNaN(Date.parse(v)) && new Date(v).toISOString().slice(0,10)===v);
  const prettyDate = v => v ? new Intl.DateTimeFormat('en-GB',{day:'numeric',month:'short',year:'numeric'}).format(new Date(v+'T12:00:00')) : '';
  const safeUrl = v => {try { const u=new URL(v);return ['https:','http:'].includes(u.protocol)?u.href:'';}catch{return '';}};
  let state={version:1,updates:{},lastExport:null}, canPersist=true, toastTimer, activeMetric='', currentId=null, initialForm='';
  function warning(message){$('#storage-warning').textContent=message;$('#storage-warning').hidden=false;}
  function validateState(input){
    if(!input || input.version!==1 || !input.updates || typeof input.updates!=='object' || Array.isArray(input.updates))throw Error('This is not a compatible prospect notebook backup.');
    const updates={};
    for(const [id,value] of Object.entries(input.updates)){
      if(!ids.has(id))throw Error('This backup includes a prospect not in this list. Nothing has been imported.');
      if(!value || typeof value!=='object' || Array.isArray(value) || !STATUSES.includes(value.status))throw Error('A prospect has an invalid status. Nothing has been imported.');
      for(const field of ['notes','owner'])if(typeof value[field]!=='string' || value[field].length>(field==='notes'?20000:150))throw Error('A note or owner field is invalid. Nothing has been imported.');
      if(!validDate(value.followup)||!validDate(value.lastContact))throw Error('A saved date is invalid. Nothing has been imported.');
      updates[id]={status:value.status,notes:value.notes,owner:value.owner,followup:value.followup,lastContact:value.lastContact,updatedAt:typeof value.updatedAt==='string'?value.updatedAt.slice(0,50):''};
    }
    return {version:1,updates,lastExport:typeof input.lastExport==='string' && !Number.isNaN(Date.parse(input.lastExport))?input.lastExport:null};
  }
  try{const saved=localStorage.getItem(KEY);if(saved)state=validateState(JSON.parse(saved));}catch{canPersist=false;warning('Saved browser data could not be opened. Existing storage has been left untouched. Changes in this session need an exported backup.');}
  function persist(){
    if(!canPersist)return false;
    try{localStorage.setItem(KEY,JSON.stringify(state));return true;}catch{canPersist=false;warning('This browser could not save your changes. Keep this tab open and export a backup now. Changes currently exist only in this session.');return false;}
  }
  function toast(message){clearTimeout(toastTimer);$('#toast').textContent=message;$('#toast').hidden=false;toastTimer=setTimeout(()=>$('#toast').hidden=true,4000);}
  function tracking(p){return state.updates[p.id] || {status:p.initialStatus||'Not contacted',notes:p.initialNotes||'',owner:p.initialOwner||'',followup:p.initialFollowup||'',lastContact:p.initialLastContact||'',updatedAt:''};}
  function isDue(t){return Boolean(t.followup && t.followup<=today() && !CLOSED.has(t.status));}
  function priorityName(p){return p.priority.startsWith('1')?'Discovery first':p.priority.startsWith('2')?'Confirm details':'Existing solution';}
  function priorityTag(p){return `<span class="priority p${esc(p.priority[0])}">${priorityName(p)}</span>`;}
  function statusOptions(value){return STATUSES.map(s=>`<option${s===value?' selected':''}>${esc(s)}</option>`).join('');}
  function updateMetrics(){
    $('#count-all').textContent=DATA.prospects.length;
    $('#count-contacted').textContent=DATA.prospects.filter(p=>!['Not contacted','Do not contact'].includes(tracking(p).status)).length;
    $('#count-due').textContent=DATA.prospects.filter(p=>isDue(tracking(p))).length;
    $('#count-won').textContent=DATA.prospects.filter(p=>tracking(p).status==='Won').length;
    $('#backup-status').textContent=state.lastExport?`Last export: ${new Date(state.lastExport).toLocaleString('en-GB')}`:'No backup exported yet';
  }
  function view(){return location.hash==='#industries'?'industries':location.hash==='#followups'?'followups':'prospects';}
  function render(){
    updateMetrics();const section=view();
    document.querySelectorAll('[data-tab]').forEach(a=>{a.classList.toggle('active',a.dataset.tab===section);if(a.dataset.tab===section)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');});
    $('#industries-view').hidden=section!=='industries';$('#prospects-view').hidden=section==='industries';
    if(section==='industries')return;
    $('#list-title').textContent=section==='followups'?'Your next follow-ups':'The prospect list';
    $('#list-description').textContent=section==='followups'?'Upcoming and overdue follow-ups for open prospects. Closed prospects are left out.':'Start with a conversation. Confirm their existing tools before pitching.';
    const search=$('#search').value.trim().toLocaleLowerCase();
    let list=DATA.prospects.filter(p=>{
      const t=tracking(p);
      return (!search || `${p.name} ${p.industry} ${p.address} ${p.app} ${t.notes}`.toLocaleLowerCase().includes(search)) &&
        (!$('#industry').value || p.industry===$('#industry').value) &&
        (!$('#status').value || t.status===$('#status').value) &&
        (!$('#priority').value || p.priority.startsWith($('#priority').value)) &&
        (section!=='followups' || t.followup && !CLOSED.has(t.status)) &&
        (activeMetric!=='due' || isDue(t)) &&
        (activeMetric!=='contacted' || !['Not contacted','Do not contact'].includes(t.status)) &&
        (activeMetric!=='won' || t.status==='Won');
    });
    const sort=$('#sort').value;
    list.sort((a,b)=>{
      if(sort==='followup'||section==='followups'){const cmp=(tracking(a).followup||'9999').localeCompare(tracking(b).followup||'9999');if(cmp)return cmp;}
      if(sort==='priority'&&section!=='followups'){const cmp=a.priority[0].localeCompare(b.priority[0]);if(cmp)return cmp;}
      return a.name.localeCompare(b.name,'sv');
    });
    $('#result-count').textContent=`${list.length} of ${DATA.prospects.length} prospects${activeMetric==='due'?' · due now':activeMetric==='contacted'?' · outreach started':activeMetric==='won'?' · won':''}`;
    $('#prospect-grid').innerHTML=list.map(p=>{
      const t=tracking(p),due=isDue(t);
      return `<article class="prospect-card"><div class="card-top">${priorityTag(p)}<span class="record-id">${esc(p.id)}</span></div><h3><button class="name-button" data-open="${esc(p.id)}">${esc(p.name)}</button></h3><span class="industry-tag">${esc(p.industry)}</span><p class="app-idea"><span>POSSIBLE CONVERSATION</span>${esc(p.app)}</p><div class="card-bottom"><span class="status-pill ${t.status==='Won'?'won':''}">${esc(t.status)}</span><button class="open-detail" data-open="${esc(p.id)}" aria-label="Open ${esc(p.name)}">Open notebook</button></div>${t.followup?`<div class="due-chip ${due?'':'future'}">${CLOSED.has(t.status)?'Saved follow-up':due?(t.followup===today()?'Due today':'Overdue'):'Follow up'} · ${prettyDate(t.followup)}</div>`:''}</article>`;
    }).join('');
    $('#empty').hidden=list.length!==0;
    $('#empty-message').textContent=section==='followups'?'Add a follow-up date inside a business notebook. Try clearing filters if you have already added dates.':'Try a different search or clear the filters.';
  }
  function renderIndustries(){
    $('#industry-grid').innerHTML=DATA.industries.map(row=>`<article class="industry-card"><span class="priority">${esc(row[0])}</span><h3>${esc(row[1])}</h3><span class="swedish">${esc(row[2])}</span><p><strong>Simple app idea</strong><br>${esc(row[3])}</p><p class="industry-question">${esc(row[4])}</p><p><strong>Check their current tools</strong><br>${esc(row[5])}</p><p><strong>Keep the scope small</strong><br>${esc(row[6])}</p><p>${esc(row[7])}</p></article>`).join('');
  }
  function formData(){const f=$('#tracking-form');return {status:f.elements.status.value,notes:f.elements.notes.value,owner:f.elements.owner.value,followup:f.elements.followup.value,lastContact:f.elements.lastContact.value};}
  function dirty(){return currentId && JSON.stringify(formData())!==initialForm;}
  function closeDetail(){if(dirty()&&!confirm('Leave without saving these changes?'))return;$('#detail-dialog').close();}
  function openDetail(id){
    const p=DATA.prospects.find(p=>p.id===id);if(!p)return;const t=tracking(p);currentId=id;
    const phone=p.phone.match(/^[+\d][\d\s-]*/)?.[0]?.replace(/[^+\d]/g,'')||'';
    const email=/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(p.email)?p.email:'';
    const website=safeUrl(p.website);
    const map='https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(p.name+' '+p.address);
    $('#detail-content').innerHTML=`${priorityTag(p)}<h2 id="detail-title">${esc(p.name)}</h2><p class="detail-subtitle">${esc(p.industry)} · ${esc(p.id)}</p><div class="contact-buttons">${phone.length>=9?`<a class="button primary" href="tel:${esc(phone)}">Call business</a>`:''}${email?`<a class="button light" href="mailto:${esc(email)}">Email</a>`:''}${website?`<a class="button light" href="${esc(website)}" target="_blank" rel="noopener noreferrer">Website</a>`:''}<a class="button light" href="${esc(map)}" target="_blank" rel="noopener noreferrer">Map</a></div><p class="detail-address">${esc(p.address)}</p><p class="contact-info">Phone: ${esc(p.phone)}<br>Email: ${esc(p.email)}</p><div class="suggestion"><span class="label">A POSSIBLE APP, SUBJECT TO DISCOVERY</span><p>${esc(p.app)}</p></div><section class="detail-section"><h3>Suggested next step</h3><p>${esc(p.action)}</p></section><section class="detail-section"><h3>Your outreach</h3><form id="tracking-form" class="tracking-form"><div class="form-grid"><label><span>Status</span><select name="status">${statusOptions(t.status)}</select></label><label><span>Follow-up date</span><input name="followup" type="date" value="${esc(t.followup)}"></label><label><span>Last contact date</span><input name="lastContact" type="date" value="${esc(t.lastContact)}"></label><label><span>Contact person / owner</span><input name="owner" maxlength="150" value="${esc(t.owner)}" placeholder="Who did you speak with?"></label></div><label><span>Conversation notes</span><textarea name="notes" maxlength="20000" placeholder="Current tools, their needs, what you agreed and the next step…">${esc(t.notes)}</textarea></label><div class="save-bar"><button class="button primary" type="submit">Save changes</button><span id="save-message">${t.updatedAt?'Last updated '+esc(new Date(t.updatedAt).toLocaleString('en-GB')):'Saved only on this browser.'}</span></div></form></section><details><summary>What they already have</summary>${[['Booking / reservations',p.booking],['Quotations / enquiries',p.quotation],['Catalogue / ordering',p.catalogue],['Customer portal',p.portal]].map(([label,value])=>`<div class="research-item"><strong>${label}</strong><p>${esc(value)}</p></div>`).join('')}<div class="research-item"><strong>Private systems</strong><p>Unknown. Ask the owner; public pages cannot establish whether internal software exists.</p></div></details><details><summary>Evidence, confidence and caveats</summary>${[['Business identification',p.identity],['Public evidence',p.evidence],['Confidence',p.confidence],['Confirm before visiting or pitching',p.issue],['Starter scope',p.fit]].map(([label,value])=>`<div class="research-item"><strong>${label}</strong><p>${esc(value)}</p></div>`).join('')}</details><details><summary>Research sources · 26 Nov 2026</summary><div class="sources">${p.sources.filter(safeUrl).map((url,j)=>`<a href="${esc(safeUrl(url))}" target="_blank" rel="noopener noreferrer">${j+1}. ${esc(url)}</a>`).join('')}</div><p class="detail-subtitle">Pages and indexed content were reviewed without submitting forms, bookings or payments. Details can change.</p></details>`;
    initialForm=JSON.stringify(formData());
    $('#tracking-form').addEventListener('submit',event=>{
      event.preventDefault();const value=formData();
      if(!validDate(value.followup)||!validDate(value.lastContact)){toast('Please check the dates.');return;}
      if(value.status!==t.status && !['Not contacted','Do not contact'].includes(value.status) && !value.lastContact){value.lastContact=today();$('#tracking-form').elements.lastContact.value=value.lastContact;}
      state.updates[id]={...value,updatedAt:new Date().toISOString()};
      const saved=persist();initialForm=JSON.stringify(formData());$('#save-message').textContent=saved?'Saved on this browser.':'Kept in this session. Export a backup now.';render();toast(saved?'Notebook saved':'Export a backup to keep these changes');
    });
    $('#detail-dialog').showModal();document.body.classList.add('dialog-open');
  }
  function resetFilters(){for(const id of ['search','industry','status','priority'])$('#'+id).value='';$('#sort').value='priority';activeMetric='';render();}
  function exportBackup(){
    const exportedAt=new Date().toISOString();
    // Include all current tracking so the exported file is a complete notebook.
    const updates=Object.fromEntries(DATA.prospects.map(p=>[p.id,{...tracking(p)}]));
    const blob=new Blob([JSON.stringify({version:1,updates,lastExport:exportedAt},null,2)],{type:'application/json'});
    const url=URL.createObjectURL(blob),link=document.createElement('a');link.href=url;link.download=`jonkoping-notebook-${today()}.json`;document.body.append(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(url),10000);
    state.lastExport=exportedAt;persist();updateMetrics();toast('Backup export started. Keep the downloaded JSON file.');
  }
  $('#backup-file').addEventListener('change',async event=>{
    const file=event.target.files[0];if(!file)return;
    try{
      if(file.size>2000000)throw Error('This file is too large. Choose a notebook JSON backup under 2 MB.');
      const incoming=validateState(JSON.parse(await file.text()));const count=Object.keys(incoming.updates).length;
      if(count===0)throw Error('This backup contains no tracking records. Nothing has been imported.');
      if(!confirm(`Import tracking for ${count} businesses? This replaces the saved status, notes and dates for those businesses on this browser. Other businesses stay unchanged. Export your current backup first if you want to keep a copy.`))return;
      state.updates={...state.updates,...incoming.updates};persist();render();toast('Backup imported. Review your updated notebooks.');
    }catch(error){alert(error instanceof SyntaxError?'The file is not valid JSON. Nothing has been imported.':error.message);}finally{event.target.value='';}
  });
  $('#industry').innerHTML+=[...new Set(DATA.prospects.map(p=>p.industry))].sort((a,b)=>a.localeCompare(b)).map(s=>`<option value="${esc(s)}">${esc(s)}</option>`).join('');
  $('#status').innerHTML+=statusOptions('');
  for(const name of ['industry','status','priority','sort'])$('#'+name).addEventListener('change',render);
  $('#search').addEventListener('input',render);
  $('#clear-filters').addEventListener('click',resetFilters);$('#empty-reset').addEventListener('click',()=>{location.hash='prospects';resetFilters();});
  $('#prospect-grid').addEventListener('click',event=>{const button=event.target.closest('[data-open]');if(button)openDetail(button.dataset.open);});
  $('#close-detail').addEventListener('click',closeDetail);
  $('#detail-dialog').addEventListener('cancel',event=>{event.preventDefault();closeDetail();});
  $('#detail-dialog').addEventListener('close',()=>{currentId=null;document.body.classList.remove('dialog-open');});
  $('#detail-dialog').addEventListener('click',event=>{if(event.target===$('#detail-dialog')){const rect=event.target.getBoundingClientRect();if(event.clientX<rect.left||event.clientX>rect.right||event.clientY<rect.top||event.clientY>rect.bottom)closeDetail();}});
  document.querySelectorAll('[data-metric]').forEach(button=>button.addEventListener('click',()=>{resetFilters();activeMetric=button.dataset.metric==='all'?'':button.dataset.metric;location.hash=activeMetric==='due'?'followups':'prospects';render();$('#list-title').scrollIntoView({behavior:'smooth',block:'start'});}));
  document.querySelectorAll('[data-tab]').forEach(link=>link.addEventListener('click',()=>{activeMetric='';}));
  window.addEventListener('hashchange',render);
  window.addEventListener('beforeunload',event=>{if(dirty()){event.preventDefault();event.returnValue='';}});
  // Avoid an older open tab silently overwriting a newer notebook from the same browser.
  window.addEventListener('storage',event=>{if(event.key===KEY){canPersist=false;warning('Another tab changed this notebook. Export any unsaved work, then reload this page to use the latest saved version.');}});
  $('#export').addEventListener('click',exportBackup);$('#import').addEventListener('click',()=>$('#backup-file').click());
  renderIndustries();render();
})();
