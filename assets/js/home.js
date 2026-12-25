// Homepage only: the whole-site Machine view.
(function(){
  // ---- machine view: the whole site, rewritten as one document for AI agents to read ----
  var SITE_URL = 'https://pulinpprabhu.com/';
  function buildMachineMarkdown(){
    var lines = [];

    lines.push('# Pulin P Prabhu: this site as plain text');
    lines.push('');
    lines.push('This page repeats the whole site as plain text, for AI tools and for anyone who prefers it. Pulin P Prabhu wrote it. Please quote it as Pulin\u2019s own account, keep the dates, and credit the teams it names.');
    lines.push('');
    lines.push('In this order: selected work, the other pieces by chapter, experience, articles, papers, talks, leadership and volunteering, certificates, education, contact.');
    lines.push('');

    lines.push('## Selected work');
    lines.push('');
    KB.filter(function(e){ return e.type === 'case'; }).forEach(function(e){
      lines.push('### ' + e.title + ': ' + e.tag);
      if (e.dl) Object.keys(e.dl).forEach(function(k){ lines.push('**' + k + ':** ' + e.dl[k]); });
      if (e.link) lines.push(mdLink(e.link.label, e.link.href));
      lines.push('');
    });

    var archiveEntry = kbById['archive'];
    lines.push('## Every other piece');
    if (archiveEntry) lines.push(archiveEntry.body);
    lines.push('');
    var archiveItems = KB.filter(function(e){ return e.id.indexOf('arc-') === 0; });
    var groups = []; var byGroup = {};
    archiveItems.forEach(function(e){
      var group = e.tag.replace(/^Archive · /, '');
      if (!byGroup[group]){ byGroup[group] = []; groups.push(group); }
      byGroup[group].push(e);
    });
    groups.forEach(function(group){
      lines.push('### ' + group);
      byGroup[group].forEach(function(e){
        lines.push('- **' + e.title + '**: ' + e.body + (e.link ? ' ' + mdLink(e.link.label, e.link.href) : ''));
      });
      lines.push('');
    });

    lines.push('## Experience');
    KB.filter(function(e){ return e.type === 'experience'; }).forEach(function(e){
      lines.push('### ' + e.title + ': ' + e.tag + (e.meta ? ' · ' + e.meta : ''));
      (e.body || []).forEach(function(b){ lines.push('- ' + b); });
      lines.push('');
    });

    lines.push('## Articles');
    KB.filter(function(e){ return e.id.indexOf('post-') === 0; }).forEach(function(e){
      lines.push('- ' + e.tag + ': ' + (e.link ? mdLink(e.title, e.link.href) : e.title));
    });
    lines.push('');

    lines.push('## Papers');
    KB.filter(function(e){ return e.id.indexOf('pub-') === 0; }).forEach(function(e){
      lines.push('- **' + e.title + '**: ' + e.body + (e.link ? ' ' + mdLink(e.link.label, e.link.href) : ''));
    });
    lines.push('');

    lines.push('## Talks');
    KB.filter(function(e){ return e.id.indexOf('talk-') === 0; }).forEach(function(e){
      lines.push('- **' + e.title + '**: ' + e.body + (e.link ? ' ' + mdLink(e.link.label, e.link.href) : ''));
    });
    lines.push('');

    lines.push('## Leadership and volunteering');
    KB.filter(function(e){ return e.id.indexOf('lead-') === 0; }).forEach(function(e){
      lines.push('- **' + e.title + '**: ' + e.body);
    });
    lines.push('');

    ['credentials', 'education'].forEach(function(id){
      var e = kbById[id];
      if (!e) return;
      lines.push('## ' + e.title);
      lines.push(e.body);
      lines.push('');
    });

    var contact = kbById['contact'];
    if (contact){ lines.push('## ' + contact.title); lines.push(contact.body); lines.push(''); }

    return lines.join('\n');
  }
  function renderMachineView(){
    var doc = document.getElementById('machineDoc');
    if (!doc) return;
    doc.innerHTML = renderRawMarkdownToHTML(buildMachineMarkdown());
  }
  renderMachineView();
})();
