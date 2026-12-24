// Command palette, on every page: ⌘K, Ctrl K or / opens it. Jumps to any page or piece,
// switches view, or sends a question to Chat. Needs kb.js, mode-switch.js and chat-widget.js.
(function(){
  if (!document.getElementById('cmdkOverlay')) return;
  // ---- command palette (⌘K / Ctrl K / “/”) ----
  var NAV_SECTIONS = [
    { title:'Home', slug:'/home', target:'' },
    { title:'Work', slug:'/work', target:'work/' },
    { title:'Speaking', slug:'/speaking', target:'speaking/' },
    { title:'Judging', slug:'/judging', target:'judging/' },
    { title:'Leadership', slug:'/leadership', target:'leadership/' },
    { title:'Writing', slug:'/writing', target:'writing/' },
    { title:'Art', slug:'/art', target:'art/' },
    { title:'About', slug:'/about', target:'about/' },
    { title:'Contact', slug:'/contact', target:'contact/' }
  ];
  var ASK_COMMAND = { title:'Ask a question', slug:'/ask', meta:'ACTION', run:function(){ setMode('chat'); } };
  var COMMANDS = [
    ASK_COMMAND,
    { title:'Switch to Machine view', slug:'/machine', meta:'ACTION', run:function(){ setMode('machine'); } },
    { title:'Switch to Human view', slug:'/human', meta:'ACTION', run:function(){ setMode('site'); } },
    { title:'Download résumé', slug:'/resume', meta:'ACTION', run:function(){ window.open('https://drive.google.com/file/d/13S4RebOj6an3I0DSTXd2G1W-MsrJAPIr/view?usp=sharing','_blank','noopener'); } },
    { title:'Email pulinpprabhu@gmail.com', slug:'/email', meta:'ACTION', run:function(){ window.location.href = 'mailto:pulinpprabhu@gmail.com'; } },
    { title:'Open LinkedIn', slug:'/linkedin', meta:'ACTION', run:function(){ window.open('https://www.linkedin.com/in/pulinprabhu/','_blank','noopener'); } }
  ];
  // sectionForEntry(e) comes from kb.js (shared with the chat widget's citation chips)
  var CMDK_INDEX = NAV_SECTIONS.map(function(n){ return { type:'nav', title:n.title, slug:n.slug, meta:'PAGE', target:n.target }; })
    .concat(KB.map(function(e){ return { type:'kb', title:e.title, slug:'', meta:e.tag || e.type, entry:e }; }))
    .concat(COMMANDS.map(function(c){ return { type:'cmd', title:c.title, slug:c.slug, meta:c.meta, run:c.run }; }));

  var cmdkOverlay = document.getElementById('cmdkOverlay');
  var cmdkInput = document.getElementById('cmdkInput');
  var cmdkResults = document.getElementById('cmdkResults');
  var cmdkItems = [];
  var cmdkActive = 0;

  function esc(s){ return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;'); }
  function cmdkMatch(item, q){
    if (!q) return true;
    var hay = (item.title + ' ' + (item.meta || '') + ' ' + (item.slug || '')).toLowerCase();
    return hay.indexOf(q.toLowerCase()) !== -1;
  }
  function renderCmdkResults(q){
    var list;
    if (!q){
      list = [{ type:'cmd', title:ASK_COMMAND.title, slug:ASK_COMMAND.slug, meta:ASK_COMMAND.meta, run:ASK_COMMAND.run }]
        .concat(NAV_SECTIONS.map(function(n){ return { type:'nav', title:n.title, slug:n.slug, meta:'PAGE', target:n.target }; }));
    } else {
      list = CMDK_INDEX.filter(function(it){ return cmdkMatch(it, q); }).slice(0, 30);
      list.push({ type:'ask', title:'Ask Claude: “' + q.trim() + '”', slug:'/ask', meta:'ASK', query:q.trim() });
    }
    cmdkItems = list;
    cmdkActive = 0;
    if (!list.length){
      cmdkResults.innerHTML = '<div class="cmdk-empty">No matches — try a different term.</div>';
      return;
    }
    cmdkResults.innerHTML = list.map(function(it, i){
      return '<div class="cmdk-item' + (i === 0 ? ' active' : '') + '" data-i="' + i + '">'
        + '<span class="slug">' + esc(it.slug || '') + '</span>'
        + '<span class="t">' + esc(it.title) + '</span>'
        + '<span class="m">' + esc(it.meta) + '</span>'
        + '</div>';
    }).join('');
  }
  function highlightActive(){
    var els = cmdkResults.querySelectorAll('.cmdk-item');
    els.forEach(function(el, i){ el.classList.toggle('active', i === cmdkActive); });
    var activeEl = cmdkResults.querySelector('.cmdk-item.active');
    if (activeEl) activeEl.scrollIntoView({ block:'nearest' });
  }
  function selectItem(item){
    if (!item) return;
    if (item.type === 'nav'){
      closeCmdk(); goTo(item.target);
    } else if (item.type === 'kb'){
      closeCmdk(); goTo(sectionForEntry(item.entry));
    } else if (item.type === 'cmd'){
      closeCmdk(); item.run();
    } else if (item.type === 'ask'){
      setMode('chat'); closeCmdk();
      setTimeout(function(){ ask(item.query); }, 30);
    }
  }
  function cmdkKeyHandler(e){
    if (e.key === 'Escape'){ e.preventDefault(); closeCmdk(); return; }
    if (e.key === 'ArrowDown'){ e.preventDefault(); cmdkActive = Math.min(cmdkActive + 1, cmdkItems.length - 1); highlightActive(); return; }
    if (e.key === 'ArrowUp'){ e.preventDefault(); cmdkActive = Math.max(cmdkActive - 1, 0); highlightActive(); return; }
    if (e.key === 'Enter'){ e.preventDefault(); selectItem(cmdkItems[cmdkActive]); return; }
  }
  function openCmdk(){
    cmdkOverlay.hidden = false;
    cmdkInput.value = '';
    renderCmdkResults('');
    setTimeout(function(){ cmdkInput.focus(); }, 10);
    document.addEventListener('keydown', cmdkKeyHandler);
  }
  function closeCmdk(){
    cmdkOverlay.hidden = true;
    document.removeEventListener('keydown', cmdkKeyHandler);
  }
  cmdkInput.addEventListener('input', function(){ renderCmdkResults(cmdkInput.value); });
  cmdkResults.addEventListener('click', function(e){
    var itemEl = e.target.closest('.cmdk-item');
    if (itemEl) selectItem(cmdkItems[parseInt(itemEl.dataset.i, 10)]);
  });
  cmdkOverlay.addEventListener('click', function(e){ if (e.target === cmdkOverlay) closeCmdk(); });
  document.addEventListener('keydown', function(e){
    if ((e.key === 'k' || e.key === 'K') && (e.metaKey || e.ctrlKey)){
      e.preventDefault();
      cmdkOverlay.hidden ? openCmdk() : closeCmdk();
      return;
    }
    if (e.key === '/' && cmdkOverlay.hidden){
      var tag = (document.activeElement && document.activeElement.tagName) || '';
      var editable = document.activeElement && document.activeElement.isContentEditable;
      if (tag !== 'INPUT' && tag !== 'TEXTAREA' && !editable){
        e.preventDefault();
        openCmdk();
      }
    }
  });
})();
