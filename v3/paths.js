'use strict';
const $ = id => document.getElementById(id);
const key = 're-learning-paths-v1';
const examples = [
  {
    name: 'Music & movement', q: 'How can I hear a change before it happens?',
    events: [
      ['Childhood', 'Keeping time', 'My brother tapped on the kitchen table. I could copy his rhythm, but when he stopped I always rushed.'],
      ['Years later', 'Learning to dance', 'My partner said I was a beat ahead. We tried a whole song without counting. I started listening for her weight to shift.'],
      ['Last month', 'A different kind of rehearsal', 'I watched a quartet rehearse. A violinist took a breath and four bows moved together. I had been listening for a sound that came too late.']
    ],
    now: 'I can follow a partner through a familiar song. An unfamiliar pause still makes me take over.',
    gap: 'I have always been the person who starts the song.',
    next: 'Ask a friend to lead a silent duet. Change who leads halfway through. When do we lose each other?',
    fork: 'What happens when a group has no conductor?'
  },
  {
    name: 'Tools for thought', q: 'Can a notebook teach me something I never wrote down?',
    events: [
      ['At school', 'Collecting', 'I copied passages I loved. A year later I could remember the page color better than the argument.'],
      ['First job', 'Learning from a librarian', 'A librarian showed me how two different subject headings led to the same shelf. I began filing each question in two places.'],
      ['This spring', 'Building a tool', 'I put two old notes beside each other each morning. A sketch of a train station finally helped me explain a problem in our software.']
    ],
    now: 'I can make a tool that puts two ideas together. I still choose what counts as a good connection.',
    gap: 'I have never watched anyone else use my notebook.',
    next: 'Sit beside a historian while they work through a box of letters. Ask them to show me a surprise.',
    fork: 'What makes a coincidence useful to someone else?'
  },
  {
    name: 'Belonging & place', q: 'How does a new city become home?',
    events: [
      ['First winter', 'Arriving', 'I filled my evenings with talks. I met plenty of interesting people but never knew whom to call on Sunday.'],
      ['Next spring', 'Returning', 'I started going to the same garden every Saturday. Someone remembered which tomatoes I liked.'],
      ['Last week', 'Becoming a regular', 'When the gardener was away I opened the gate. I knew the people who arrived early and which tools they needed.']
    ],
    now: 'I feel at home at the garden. I can welcome someone who arrives alone.',
    gap: 'I only know my neighbors while we are working.',
    next: 'Stay for tea after the next workday. Ask a neighbor to show me a place that mattered to them growing up.',
    fork: 'What does a place remember when the people change?'
  }
];
function read(k, fallback) {
  try { return JSON.parse(localStorage.getItem(k)) ?? fallback; }
  catch { return fallback; }
}
function store(k, v) {
  try { localStorage.setItem(k, JSON.stringify(v)); return true; }
  catch { return false; }
}
const dark = matchMedia('(prefers-color-scheme: dark)');
const theme = $('theme');
theme.value = read('re-paths-theme', 'system');
function applyTheme() {
  document.documentElement.dataset.theme = theme.value === 'system' ? (dark.matches ? 'dark' : 'light') : theme.value;
}
theme.onchange = () => { store('re-paths-theme', theme.value); applyTheme(); };
dark.addEventListener('change', applyTheme);
applyTheme();
$('legacy').hidden = !read('re-paths-notes', null);
let saved = read(key, {});
let threads = Array.isArray(saved.threads) ? saved.threads : [];
let current = threads.find(t => t.id === saved.last) || threads[0] || examples[0];
$('examples').open = !threads.length;
const today = () => new Date().toLocaleDateString('en-CA', {year:'numeric',month:'short',day:'numeric'});
const el = (tag, text = '', cls = '') => {
  const node = document.createElement(tag);
  node.textContent = text;
  if (cls) node.className = cls;
  return node;
};
function button(label, action, cls='text') {
  const b = el('button', label, cls);
  b.type = 'button';
  b.onclick = action;
  return b;
}
function persist() {
  const ok = store(key, {threads, last:current.id});
  $('status').textContent = ok ? '' : 'Storage is unavailable. This tab holds your changes. Export your notes before leaving.';
}
function select(t) {
  current = t;
  if (t.id) persist();
  render();
}
function tabs(items) {
  const list = el('div', '', 'threads');
  for (const t of items) {
    const b = button(t.name || t.q, () => select(t), '');
    b.setAttribute('aria-pressed', current === t);
    list.append(b);
  }
  return list;
}
function render() {
  const t = current;
  const mine = !!t.id;
  $('mine').replaceChildren();
  if (threads.length) $('mine').append(el('p','My threads','meta'), tabs(threads));
  $('samples').replaceWith(Object.assign(tabs(examples), {id:'samples'}));
  $('kind').textContent = mine ? 'Your thread' : 'Illustrative journey · ' + t.name;
  $('question').textContent = t.q;
  $('tools').replaceChildren();
  $('forks').replaceChildren();
  $('forks').hidden = true;
  if (mine) {
    $('tools').append(button('Edit question', () => editThread(t)), button('Branch off', () => editThread(null,t)), button('Export', share), button('Delete', remove));
    for (const other of threads) {
      const rel = other.id === t.parent ? 'From' : other.parent === t.id ? 'Led to' : '';
      if (!rel) continue;
      $('forks').hidden = false;
      $('forks').append(button(rel + ' · ' + other.q, () => select(other), ''));
    }
  }
  const list = $('journey');
  list.replaceChildren();
  function row(when, title, note, cls, actions=[]) {
    const li = el('li','','entry ' + cls);
    const body = el('div');
    body.append(el('h3',title), el('p',note));
    if (actions.length) {
      const controls = el('div','','actions');
      controls.append(...actions);
      body.append(controls);
    }
    li.append(el('time',when,'meta'), el('span','','point'), body);
    list.append(li);
  }
  t.events.forEach(([when,title,body],i) => {
    const actions = mine ? [button('Edit', () => moment(i))] : [];
    if (mine && i) actions.push(button('Move earlier', () => {
      t.events.splice(i-1, 0, t.events.splice(i,1)[0]);
      persist();
      render();
    }));
    row(when,title,body,'past',actions);
  });
  if (!t.events.length) row('Then','What drew you in?', 'Think of a person, a place or the first time you wondered about this.', 'past',
    [button('Add a memory', () => moment())]);
  row('Now','Where I am',t.now || 'What can you see, feel or do now that you once couldn’t?', 'now',
    mine ? [button('Reflect', () => reflect())] : []);
  row('Unexplored','An experience I’m missing',t.gap || 'Whose perspective, which setting or what kind of practice have you missed?', 'gap',
    mine ? [button('Explore', () => reflect('gap'))] : []);
  const actions = mine ? [button('Plan', () => reflect('next'))] : [];
  if (mine && t.next) actions.push(button('Record what happened', () => moment(undefined, true)));
  row('Next','What I’ll try',t.next || 'Choose one encounter small enough to arrange this week.', 'next', actions);
  if (!mine) row('New question','Another thread',t.fork, 'next');
  const guide = $('guide');
  guide.replaceChildren();
  for (const [name, cls] of [['Past','past'],['Now','now'],['Missing','gap'],['Next','next']]) {
    if (guide.childElementCount) guide.append(el('span'));
    guide.append(button(name, () => {
      const target = list.querySelector('.' + cls);
      target.tabIndex = -1;
      target.focus({preventScroll:true});
      target.scrollIntoView({block:'start'});
    },''));
  }
  $('pathActions').replaceChildren(...(mine
    ? [button('+ Add an experience', () => moment(), 'primary'), button('Follow a new question', () => editThread(null,t))]
    : [button('Start my own thread', () => editThread(), 'primary'), button('Use this question', () => editThread(null,null,t.q))]));
  $('privacy').textContent = mine ? 'This browser stores your threads on this device. Clearing site data removes them. Export a copy to keep.' : 'These stories are fictional. Your own thread can begin with a single question.';
}
const dialog = $('editor');
const fields = $('inputs');
function edit(title, submit, help, build, done) {
  $('editTitle').textContent = title;
  $('help').textContent = help;
  $('save').textContent = submit;
  $('save').disabled = false;
  $('cancel').textContent = 'Cancel';
  fields.replaceChildren();
  build();
  $('form').onsubmit = e => {
    e.preventDefault();
    if (done() === false) return;
    dialog.close();
    persist();
    render();
    $('question').focus({preventScroll:true});
  };
  dialog.showModal();
}
$('cancel').onclick = () => dialog.close();
function field(name, label, value='', placeholder='', required=false, lines=0) {
  const node = el(lines ? 'textarea' : 'input');
  node.id = name;
  node.value = value;
  node.placeholder = placeholder;
  node.required = required;
  node.maxLength = lines ? 8000 : 240;
  if (lines) node.rows = lines;
  node.oninput = () => node.setCustomValidity('');
  node.onchange = () => {
    if (required && !node.value.trim()) node.setCustomValidity('Enter a few words.');
  };
  const wrap = el('label',label);
  wrap.append(node);
  fields.append(wrap);
}
const val = name => $(name).value.trim();
function editThread(t, parent, prompt='') {
  edit(t ? 'Edit this question' : parent ? 'Where did this lead?' : 'Start a curiosity thread', t ? 'Save' : 'Start my thread',
    parent ? 'The new thread links back to the earlier question.' : 'You can change your question as you learn.', () => {
      field('q','What question keeps returning?',t?.q || prompt,'What would I like to understand or become capable of?',true,2);
      field('name','Short name (optional)',t?.name,'For example, listening');
      if (!t) {
        field('origin','What first made you curious? (optional)','','A memory, a book, a conversation…',false,2);
        field('start','When? (optional)','','Childhood, last summer, 2021…');
      }
    }, () => {
      if (!val('q')) return false;
      const item = t || {id:crypto.randomUUID(), events:[], parent:parent?.id};
      item.q = val('q');
      item.name = val('name');
      if (!t) {
        if (val('origin')) item.events.push([val('start') || 'Then', 'The first spark', val('origin')]);
        threads.push(item);
      }
      current = item;
      $('examples').open = false;
      requestAnimationFrame(() => $('map').scrollIntoView({block:'start'}));
    });
}
$('new').onclick = () => editThread();
function moment(index, outcome=false) {
  const t = current;
  const old = t.events[index];
  edit(outcome ? 'What happened?' : old ? 'Edit an experience' : 'Add an experience','Save experience',
    'You can add older memories and move them earlier on the path.', () => {
      field('when','When?',old?.[0] || today(),'A date or a period of your life',true);
      field('title','What did you encounter?',old?.[1] || (outcome ? t.next : ''),'A person, practice, place or idea',true,2);
      field('reflection','What changed for you?',old?.[2],'What did you notice, try, or learn to do?',true,3);
      if (outcome) field('after','Where does that leave you now?',t.now,'What can you do now?',false,2);
      if (old) fields.append(button('Remove this experience', () => {
        if (!confirm('Remove this experience from this thread?')) return;
        t.events.splice(index,1);
        dialog.close(); persist(); render();
      }));
    }, () => {
      if (!val('title') || !val('reflection') || !val('when')) return false;
      t.events[index ?? t.events.length] = [val('when'),val('title'),val('reflection')];
      if (outcome) { t.next = ''; t.now = val('after'); }
    });
}
function reflect(focus='now') {
  const t = current;
  edit('Where are you on this thread?', 'Save reflection', 'Try changing one thing about how you usually learn.', () => {
    field('now','What can you do or understand now?',t.now,'What changed? What still feels difficult?',false,3);
    field('gap','Which experience are you missing?',t.gap,'A different role, a teacher, a place, an audience…',false,2);
    field('next','What will you try next?',t.next,'Name one encounter or practice.',false,2);
    const ideas = el('div','','actions');
    const ideasByType = {
      'Find a teacher':'Ask someone to demonstrate the part they find hardest to explain.',
      'Change medium':'Draw, sing or act out an idea you normally explain in words.',
      'Change roles':'Trade roles with a partner. What can they see that you miss?',
      'Contribute':'Offer a beginner the help you wish you had received. What do they do differently?'
    };
    for (const [label,idea] of Object.entries(ideasByType)) {
      ideas.append(button(label, () => {
        $('next').value = [$('next').value.trim(),idea].filter(Boolean).join('\n');
        $('next').focus();
      }));
    }
    fields.append(el('p','Add an idea','meta'),ideas);
  }, () => {
    t.now = val('now'); t.gap = val('gap'); t.next = val('next');
  });
  $(focus).focus();
}
function remove() {
  if (!confirm('Delete this thread and its memories from this browser? Its branches will remain.')) return;
  threads = threads.filter(t => t !== current);
  for (const t of threads) if (t.parent === current.id) delete t.parent;
  current = threads[0] || examples[0];
  $('examples').open = !threads.length;
  persist(); render();
}
function share() {
  const t = current;
  const parts = [['Question', t.q], ...t.events.map(([date,title,body]) => [date + ' · ' + title,body]), ['Now', t.now], ['Unexplored', t.gap], ['Next', t.next]].filter(p => p[1]);
  const preview = el('pre');
  edit('Choose what to include','Download text','Only the preview below goes into the file. Nothing is published.', () => {
    const checks = parts.map(([title]) => {
      const label = el('label');
      const check = el('input');
      check.type='checkbox';
      label.append(check,' ' + title);
      fields.append(label);
      return check;
    });
    function update() {
      preview.textContent = parts.filter((_, i) => checks[i].checked).map(p => p.join('\n')).join('\n\n');
      $('save').disabled = !preview.textContent;
    }
    checks.forEach(check => check.onchange = update);
    fields.append(preview);
    update();
  }, () => {
    const a = el('a');
    a.href = URL.createObjectURL(new Blob([preview.textContent], { type:'text/plain' }));
    a.download='learning-path.txt';
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href),1000);
  });
}
render();
