// work/post.html: loads work/posts/<slug>.md and fills the page. The drawing at the top
// is matched to the post by slug (see covers.js).
(function(){
  function qs(name){
    var m = new RegExp('[?&]' + name + '=([^&]*)').exec(location.search);
    return m ? decodeURIComponent(m[1].replace(/\+/g, ' ')) : null;
  }

  function parseFrontMatter(raw){
    var fm = {}, body = raw;
    if (raw.slice(0,3) === '---'){
      var end = raw.indexOf('\n---', 3);
      if (end !== -1){
        var block = raw.slice(3, end).trim();
        body = raw.slice(end + 4).replace(/^\s*\n/, '');
        block.split('\n').forEach(function(line){
          var i = line.indexOf(':');
          if (i === -1) return;
          var key = line.slice(0, i).trim();
          var val = line.slice(i + 1).trim();
          fm[key] = val;
        });
      }
    }
    return { fm: fm, body: body };
  }

  // Builds the same post as a flat markdown document — front-matter folded into a
  // short header block, then the raw body verbatim — for Machine mode. Same content
  // as the Human view, just as literal, unstyled markdown instead of a laid-out page.
  // Figures and stat rows are HTML inside the markdown. In Machine mode they become
  // plain text: captions, bullet lists and simple tables.
  function plainBody(body){
    function strip(h){ return h.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim(); }
    return body.replace(/<dl[\s\S]*?<\/dl>/g, function(h){
      return h.match(/<dt>[\s\S]*?<\/dd>/g).map(function(d){ return '- **' + strip(d.split('</dt>')[0]) + '** ' + strip(d.split('</dt>')[1]); }).join('\n');
    }).replace(/<figure[\s\S]*?<\/figure>/g, function(h){
      var out = [], line = /class="sample-line">([\s\S]*?)<\/p>/.exec(h), cap = /<figcaption>([\s\S]*?)<\/figcaption>/.exec(h);
      if (line) out.push('> ' + strip(line[1]));
      (h.match(/<tr>[\s\S]*?<\/tr>/g) || []).forEach(function(r, i){
        var cells = r.match(/<t[hd]>[\s\S]*?<\/t[hd]>/g).map(strip);
        out.push('| ' + cells.join(' | ') + ' |'); if (!i) out.push('|' + cells.map(function(){ return '---|'; }).join(''));
      });
      if (cap) out.push((out.length ? '\n' : '') + 'Figure: ' + strip(cap[1]));
      return out.join('\n');
    });
  }
  function buildPostMachineMarkdown(fm, body){
    var lines = [];
    lines.push('# ' + (fm.title || 'Untitled'));
    lines.push('');
    if (fm.dek){ lines.push(fm.dek); lines.push(''); }
    var meta = [];
    if (fm.category) meta.push('Category: ' + fm.category);
    if (fm.date) meta.push('Date: ' + fm.date);
    if (meta.length){ lines.push(meta.join('  ·  ')); lines.push(''); }
    lines.push('---');
    lines.push('');
    lines.push(plainBody(body).trim());
    lines.push('');
    if (fm.original_href){
      lines.push('---');
      lines.push('');
      lines.push(mdLink(fm.original_label || 'Original work', fm.original_href));
    }
    return lines.join('\n');
  }

  function $(id){ return document.getElementById(id); }
  function showError(){ $('loadingState').hidden = true; $('errorState').hidden = false; }

  // 'Selected Work · Developer Platforms · AI' reads as 'Developer platforms, AI'.
  function tidyCategory(c){
    var parts = (c || '').split('·').map(function(s){ return s.trim(); }).filter(function(s){ return s && s !== 'Selected Work'; });
    return parts.join(', ').replace(/([ -])([A-Z])(?=[a-z])/g, function(m, gap, c, i, all){
      return all[i - 1] === ',' ? m : gap + c.toLowerCase();
    }) || 'The rest of the record';
  }

  // Reading order follows the KB: selected work first, then the archive.
  function nextAfter(slug){
    var seen = {}, list = [];
    KB.forEach(function(e){
      var m = e.link && /post\.html\?p=([\w-]+)/.exec(e.link.href);
      if (m && !seen[m[1]]){ seen[m[1]] = 1; list.push({ slug: m[1], title: e.title }); }
    });
    var i = list.findIndex(function(x){ return x.slug === slug; });
    return i < 0 ? null : list[(i + 1) % list.length];
  }

  var slug = qs('p');
  if (!slug || !/^[\w-]+$/.test(slug)){ showError(); return; }

  fetch('posts/' + slug + '.md')
    .then(function(res){ if (!res.ok) throw new Error('not found'); return res.text(); })
    .then(function(raw){
      var parsed = parseFrontMatter(raw), fm = parsed.fm;
      document.title = (fm.title || 'Writing') + ', Pulin P Prabhu';
      $('postCategory').textContent = tidyCategory(fm.category);
      $('postTitle').textContent = fm.title || 'Untitled';
      var mins = Math.max(1, Math.round(raw.trim().split(/\s+/).length / 222));
      $('postMeta').textContent = (fm.date ? fm.date + '. ' : '') + mins + ' min read';
      if (fm.dek){ $('postDek').textContent = fm.dek; $('postDek').hidden = false; }
      $('postBody').innerHTML = marked.parse(parsed.body);

      if (fm.original_href){
        var a = $('originalLink'), mail = fm.original_href.indexOf('mailto:') === 0;
        $('originalTitle').textContent = fm.original_label || 'See the original document';
        a.href = fm.original_href;
        a.textContent = mail ? 'Email me' : 'Open the original';
        if (!mail){ a.target = '_blank'; a.rel = 'noopener'; }
        $('originalCta').hidden = false;
      }
      var next = nextAfter(slug);
      if (next){
        var n = $('nextPost').querySelector('a');
        n.textContent = next.title; n.href = 'post.html?p=' + next.slug; $('nextPost').hidden = false;
      }
      $('machineDoc').innerHTML = renderRawMarkdownToHTML(buildPostMachineMarkdown(fm, parsed.body));
      $('loadingState').hidden = true;
      $('postArticle').hidden = false;

      var art = document.createElement('canvas');
      art.className = 'cover'; art.width = 640; art.height = 400;
      art.setAttribute('aria-hidden', 'true'); art.setAttribute('data-cover', slug);
      $('postArt').prepend(art);
    })
    .catch(showError);
})();
