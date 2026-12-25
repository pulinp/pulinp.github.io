// Machine view for the section pages (Work, Speaking, Judging, Leadership, Writing, Art, About, Contact).
// Reads the page's own content and writes it out as plain markdown, so it always matches
// what the Human view says. Home has its own whole-site version (home.js) and posts have
// theirs (post.js). Load after site.js, which fills in talks and judging.
(function(){
  var main = document.getElementById('main'), doc = document.getElementById('machineDoc');
  if (!main || !doc) return;
  var SITE = 'https://pulinpprabhu.com/', root = new URL(window.SITE_BASE || './', location.href).href;

  function clean(s){ return s.replace(/\s+/g, ' ').trim(); }
  function url(a){ return a.href.indexOf(root) === 0 ? SITE + a.href.slice(root.length) : a.href; }
  function link(a, label){ return mdLink(clean(label || a.textContent), url(a)); }
  function text(el){ return el ? clean(el.textContent) : ''; }
  // Inline text, keeping links and bold as markdown.
  function inline(el){
    var out = '';
    el.childNodes.forEach(function(n){
      if (n.nodeType === 3) out += n.nodeValue;
      else if (n.nodeType !== 1 || n.hidden) return;
      else if (n.tagName === 'A') out += link(n);
      else if (n.tagName === 'B' || n.tagName === 'STRONG') out += '**' + text(n) + '** ';
      else out += inline(n);
    });
    return clean(out).replace(/\*\* ([.,:;)])/g, '**$1');
  }

  function build(){
    var out = [];
    function add(s){ if (s) out.push(s, ''); }
    function list(ul){ add(Array.prototype.map.call(ul.children, function(li){ return '- ' + inline(li); }).join('\n')); }
    function walk(el){
      var card = el.classList.contains('card');
      if (el.hidden && !card && !el.hasAttribute('data-more')) return; // cards hidden by a filter still belong here
      if (card){
        var a = el.querySelector('h3 a'), sum = text(el.querySelector('.sum')), meta = text(el.querySelector('.meta'));
        out.push('- ' + link(a) + (meta ? ': ' + meta : '') + (sum ? '. ' + sum : ''));
        if (!el.nextElementSibling) out.push('');
        return;
      }
      if (el.classList.contains('tile')){
        out.push('- ' + link(el, el.querySelector('b').textContent) + ': ' + text(el.querySelector('span')));
        if (!el.nextElementSibling) out.push('');
        return;
      }
      if (el.classList.contains('kicker')) return;
      if (el.classList.contains('rows')){
        Array.prototype.forEach.call(el.children, function(li){
          var when = text(li.querySelector('.when')), go = li.querySelector('.go a'), det = li.querySelector('.det');
          add('### ' + text(li.querySelector('h3')) + (when ? ' (' + when + ')' : ''));
          if (det){ var ul = det.querySelector('ul'); ul ? list(ul) : add(inline(det)); }
          if (go) add(link(go));
        });
        return;
      }
      switch (el.tagName){
        case 'H1': add('# ' + text(el)); return;
        case 'H2': add('## ' + text(el)); return;
        case 'H3': add('### ' + text(el)); return;
        case 'H4': add('#### ' + text(el)); return;
        case 'P': if (el.id !== 'count') add(inline(el)); return;
        case 'UL': list(el); return;
        case 'A': add(link(el)); return;
        case 'DL': add(Array.prototype.map.call(el.children, function(d){ return '- **' + text(d.querySelector('dt')) + '** ' + text(d.querySelector('dd')); }).join('\n')); return;
        case 'BLOCKQUOTE': add('> ' + text(el)); return;
        case 'FIGCAPTION': add('By ' + Array.prototype.map.call(el.childNodes, function(n){ return clean(n.textContent); }).filter(Boolean).join(', ')); return;
        case 'FORM': // contact/form.html: the questions it asks, and where to write instead
          add('## Fields');
          add(Array.prototype.map.call(el.querySelectorAll('.field'), function(f){
            var l = f.querySelector('legend, label'), o = l.querySelector('i'), hint = text(f.querySelector('.hint'));
            var picks = Array.prototype.map.call(f.querySelectorAll('.pick'), text).join(', ');
            return '- **' + clean(l.firstChild.nodeValue) + '** (' + (o ? 'optional' : 'required') + ')' + (picks || hint ? ': ' + (picks || hint) : '');
          }).join('\n'));
          add('Or write to ' + mdLink('pulinpprabhu@gmail.com', 'mailto:pulinpprabhu@gmail.com') + '.');
          return;
        case 'BUTTON': case 'LABEL': case 'CANVAS': case 'svg': case 'IMG': return;
      }
      Array.prototype.forEach.call(el.children, walk);
    }
    walk(main);
    out.push('---', '', 'For the whole site in one document, open the plain text version of ' + mdLink('the home page', SITE) + '.');
    return out.join('\n');
  }
  doc.innerHTML = renderRawMarkdownToHTML(build());
})();
