/* The contact forms, all on contact/form.html. ?for=<key> picks one: role, speaking,
   judging, podcast, press, writing, advisory, other. Load before site.js.

   TO HOOK UP: set ENDPOINT to a URL that accepts a POST of form data and answers with a
   2xx status (Formspree and similar work as they are). Every form sends `topic`, `name`,
   `email`, its own fields and `message`. `company_fax` is a trap for bots: real people never
   see it, so throw away anything that arrives with it filled in.
   Until ENDPOINT is set, the button opens the visitor's own email app with the message
   written out, and the page says so. */
(function(){
  var ENDPOINT = '';
  var EMAIL = 'pulinpprabhu@gmail.com';

  // Field: [name, label, options]. Options: need (required), hint, auto (autocomplete),
  // mode (inputmode), pick (a list of choices), wide (full row).
  var ORG = ['organization', 'Organization', { auto:'organization' }];
  var FORMS = {
    role: {
      title:'What\u2019s the role?', cover:'page-about',
      lede:'Product work on agents, platforms and integrations. A job description is the quickest way in.',
      links:[['../work/', 'See my work']],
      fields:[
        ['company', 'Company', { need:1, auto:'organization' }],
        ['role', 'Role title', { need:1 }],
        ['location', 'Location', { hint:'City, hybrid or remote.' }],
        ['posting', 'Link to the job description', { mode:'url' }]
      ],
      message:'What the team is building, and the problem this person would own.'
    },
    speaking: {
      title:'What\u2019s the event?', cover:'page-speaking',
      lede:'Early plans are fine. If the date or the format is still moving, say so and we can work it out.',
      links:[['../speaking/', 'Topics and past talks'], ['../speaking/#kit', 'Short bio']],
      fields:[
        ORG,
        ['event', 'Event name', { need:1 }],
        ['format', 'Format', { pick:['Talk', 'Panel', 'Webinar', 'Workshop', 'Not sure yet'], wide:1 }],
        ['date', 'When', { hint:'A month is enough.' }],
        ['place', 'Where', { hint:'City, or online.' }],
        ['audience', 'Audience', { hint:'Their roles, and a rough headcount.', wide:1 }]
      ],
      message:'What you want people to leave with, and the topic if you have one.'
    },
    judging: {
      title:'What needs judging?', cover:'page-judging',
      lede:'Hackathons, product competitions, awards and review committees.',
      links:[['../judging/', 'What I look for', 'data-judging-link hidden']],
      fields:[
        ORG,
        ['event', 'Event or program', { need:1 }],
        ['date', 'Judging dates'],
        ['place', 'Where', { hint:'City, or online.' }],
        ['entries', 'Number of entries', { hint:'A guess is fine.' }],
        ['time', 'Time needed', { hint:'Hours or days, start to finish.' }]
      ],
      message:'Who enters, how entries are scored, and what you need from a judge.'
    },
    podcast: {
      title:'What\u2019s the show?', cover:'page-webinar',
      lede:'Audio, video or live. Send an episode you\u2019re proud of and I\u2019ll listen before we talk.',
      links:[['../speaking/', 'Topics I speak on']],
      fields:[
        ['show', 'Show name', { need:1 }],
        ['episode', 'Link to an episode', { mode:'url' }],
        ['format', 'Recorded', { pick:['Remote', 'In person', 'Live'], wide:1 }],
        ['date', 'Recording date', { hint:'A rough window works.', wide:1 }]
      ],
      message:'What you\u2019d like to get into, and who tunes in.'
    },
    press: {
      title:'What\u2019s the story?', cover:'page-leadership',
      lede:'Give me the deadline first. If I\u2019m not the right source, I\u2019ll tell you quickly.',
      links:[['../speaking/#kit', 'Bio for print']],
      fields:[
        ['outlet', 'Outlet', { need:1 }],
        ['deadline', 'Deadline', { hint:'Date, time and time zone.' }],
        ['need', 'What you need', { pick:['A quote', 'Background', 'An interview'], wide:1 }]
      ],
      message:'The story so far, and the questions you\u2019d like answered.'
    },
    writing: {
      title:'What should I write?', cover:'page-contact',
      lede:'Guest posts, essays and reviews on AI products, agents and design.',
      links:[['../writing/', 'Read my writing']],
      fields:[
        ['publication', 'Publication', { need:1 }],
        ['deadline', 'Due date'],
        ['kind', 'Type of piece', { pick:['Guest post', 'Essay', 'Review', 'Something else'], wide:1 }],
        ['length', 'Length', { hint:'A word count, or a link to a similar piece.', wide:1 }]
      ],
      message:'The idea, your readers, and what they already know about it.'
    },
    advisory: {
      title:'What are you building?', cover:'page-webinar',
      lede:'For teams putting AI agents into real products. Start with the part that worries you.',
      links:[['../work/', 'See my work']],
      fields:[
        ['company', 'Company or project', { auto:'organization' }],
        ['website', 'Website', { mode:'url' }],
        ['stage', 'Where it is today', { pick:['Idea', 'Prototype', 'Pilot', 'In production'], wide:1 }]
      ],
      message:'What the product does, the decision you\u2019re stuck on, and how much time you have in mind.'
    },
    other: {
      title:'What\u2019s on your mind?', cover:'page-contact',
      lede:'Questions, ideas, corrections or a hello.',
      links:[],
      fields:[['subject', 'Subject', { wide:1 }]],
      message:''
    }
  };

  var form = document.getElementById('contactForm');
  if (!form) return;
  var key = new URLSearchParams(location.search).get('for');
  if (!Object.prototype.hasOwnProperty.call(FORMS, key)) key = 'other';
  var F = FORMS[key];
  function $(id){ return document.getElementById(id); }

  // ---- heading, links and drawing
  document.title = F.title + ' \u2014 Pulin Prabhu';
  $('formTitle').textContent = F.title;
  $('formLede').textContent = F.lede;
  $('formLinks').insertAdjacentHTML('afterbegin', F.links.map(function(l){
    return '<a class="more" href="' + l[0] + '" ' + (l[2] || '') + '>' + l[1] + '</a>';
  }).join(''));
  $('formArt').setAttribute('data-cover', F.cover);

  // ---- fields
  function field(f){
    var name = f[0], o = f[2] || {}, id = 'f-' + name, cls = 'field' + (o.wide ? ' wide' : '');
    var label = f[1] + (o.need ? '' : ' <i>optional</i>');
    if (o.pick) return '<fieldset class="' + cls + '"><legend>' + label + '</legend><div class="picks">' + o.pick.map(function(v){
      return '<label class="pick"><input type="radio" name="' + name + '" value="' + v + '"><span>' + v + '</span></label>';
    }).join('') + '</div></fieldset>';
    var attrs = ' id="' + id + '" name="' + name + '"' + (o.need ? ' required' : '') + (o.hint ? ' aria-describedby="' + id + '-h"' : '');
    return '<div class="' + cls + '"><label for="' + id + '">' + label + '</label>'
      + (o.area ? '<textarea rows="7" maxlength="5000"' + attrs + '></textarea>'
        : '<input type="' + (o.type || 'text') + '" maxlength="300" autocomplete="' + (o.auto || 'off') + '"' + (o.mode ? ' inputmode="' + o.mode + '"' : '') + attrs + '>')
      + (o.hint ? '<p class="hint" id="' + id + '-h">' + o.hint + '</p>' : '') + '</div>';
  }
  var fields = [
    ['name', 'Your name', { need:1, auto:'name' }],
    ['email', 'Email', { need:1, auto:'email', type:'email' }]
  ].concat(F.fields, [['message', 'Message', { need:1, area:1, wide:1, hint:F.message }]]);
  $('formFields').innerHTML = fields.map(field).join('');

  var send = $('formSend'), note = $('formNote'), status = $('formStatus'), copy = $('formCopy');
  var idle = ENDPOINT ? 'Send' : 'Continue in email';
  send.textContent = idle;
  note.textContent = ENDPOINT ? 'Your details are only used to answer you.'
    : 'This opens your email app with everything filled in. Nothing is sent until you send it there.';

  // ---- sending
  function written(){
    var data = new FormData(form);
    return fields.map(function(f){
      var v = String(data.get(f[0]) || '').trim();
      return !v ? '' : f[0] === 'message' ? '\n' + v : f[1] + ': ' + v;
    }).filter(Boolean).join('\n');
  }
  function say(text, offerCopy){ status.textContent = text; copy.hidden = !offerCopy; copy.textContent = 'Copy my message'; }

  // Spaces alone don't count as an answer, so trim before the browser checks the fields.
  send.addEventListener('click', function(){
    form.querySelectorAll('input:not([type="radio"]), textarea').forEach(function(i){
      var v = i.value.trim(); if (v !== i.value) i.value = v;
    });
  });
  form.addEventListener('submit', function(e){
    e.preventDefault();
    if (send.disabled) return;
    if (!ENDPOINT){
      var about = form.elements.event || form.elements.role || form.elements.show || form.elements.outlet || form.elements.publication || form.elements.company || form.elements.subject;
      var kind = key === 'other' ? '' : key.charAt(0).toUpperCase() + key.slice(1);
      var subject = [kind, about && about.value].filter(Boolean).join(': ') || 'Hello';
      say('Your email app should be open now. If it isn\u2019t, copy your message and send it to ' + EMAIL + '.', true);
      location.href = 'mailto:' + EMAIL + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(written().replace(/\n/g, '\r\n'));
      return;
    }
    send.disabled = true; send.textContent = 'Sending\u2026'; say('');
    fetch(ENDPOINT, { method:'POST', body:new FormData(form), headers:{ Accept:'application/json' } }).then(function(r){
      if (!r.ok) throw new Error(r.status);
      form.reset(); say('Sent. Thank you, I\u2019ll reply by email.');
    }).catch(function(){
      say('That didn\u2019t go through. Your message is still here: try again, or copy it and send it to ' + EMAIL + '.', true);
    }).then(function(){ send.disabled = false; send.textContent = idle; });
  });
  copy.addEventListener('click', function(){
    navigator.clipboard.writeText(written()).then(
      function(){ copy.textContent = 'Copied'; }, function(){ copy.textContent = 'Couldn\u2019t copy'; });
  });
  form.elements.topic.value = key;
})();
