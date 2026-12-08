
const tabs = [...document.querySelectorAll('.tab')];
const panels = [...document.querySelectorAll('.panel')];

function show(id) {
  tabs.forEach(b => b.classList.toggle('active', b.dataset.tab === id));
  panels.forEach(p => p.classList.toggle('active', p.id === id));
}

tabs.forEach(b => b.onclick = () => show(b.dataset.tab));
document.querySelectorAll('[data-go]').forEach(b => {
  b.onclick = () => show(b.dataset.go);
});

let pending = [];
let latest = {};

function makeElement(tag, text, className) {
  const el = document.createElement(tag);
  el.textContent = text;
  if (className) el.className = className;
  return el;
}

async function copyText(text, button) {
  try {
    await navigator.clipboard.writeText(text);
    button.textContent = 'Copied ✓';
  } catch {
    const area = document.createElement('textarea');
    area.value = text;
    document.body.appendChild(area);
    area.select();
    document.execCommand('copy');
    area.remove();
    button.textContent = 'Copied ✓';
  }
}

function addCopyButton(parent, text) {
  const button = makeElement('button', 'Copy', 'secondary');
  button.type = 'button';
  button.onclick = () => copyText(text, button);
  parent.appendChild(button);
}

function addApproval(title, details) {
  pending.push({ title, details });
  renderQueue();
  show('approval');
}

function renderQueue() {
  const q = document.getElementById('queue');
  q.replaceChildren();

  if (!pending.length) {
    q.appendChild(makeElement('p', 'No pending actions.'));
    return;
  }

  pending.forEach((item, index) => {
    const card = document.createElement('article');
    card.appendChild(makeElement('h3', item.title));
    card.appendChild(makeElement('pre', item.details));

    const approve = makeElement('button', 'Approve this action', 'primary');
    const reject = makeElement('button', 'Reject', 'secondary');

    approve.onclick = () => {
      pending.splice(index, 1);
      renderQueue();
      alert('Approved locally. YouTube par koi change nahi hua.');
    };

    reject.onclick = () => {
      pending.splice(index, 1);
      renderQueue();
    };

    card.append(approve, reject);
    q.appendChild(card);
  });
}

function createSEO() {
  const channel = document.getElementById('channel').value;
  const song = document.getElementById('song').value.trim();
  const keyword = document.getElementById('keyword').value.trim();
  const kind = document.getElementById('kind').value;

  if (!song || !keyword) {
    alert('Song name aur main keyword bharo.');
    return;
  }

  const channelTag = channel === 'RudraVerse'
    ? 'RudraVerse'
    : 'Seconban';

  const title = `${song} ❤️ | Heart Touching ${keyword} | Har Har Mahadev 🔱`;

  const description =
`${song} ❤️🔱

एक भावपूर्ण Original ${kind}, जो भगवान शिव के प्रति प्रेम, विश्वास और समर्पण को समर्पित है।

अगर आपको Mahadev Song और Bholenath Song पसंद हैं, तो इस गाने को अंत तक सुनें।

🙏 हर हर महादेव! 🙏

🎵 Song: ${song}
🎧 Type: ${kind}
📺 Channel: ${channelTag}

वीडियो पसंद आए तो Like करें, Share करें और ${channelTag} को Subscribe करें।

आपको गाना कैसा लगा? Comment में जरूर बताएं।

हर हर महादेव! ❤️`;

  const hashtags =
    '#MahadevSong #Bholenath #HarHarMahadev #ShivSong #BholeKaDeewana';

  const tags = [
    song,
    keyword,
    'Bholenath Song',
    'Shiv Song',
    'New Mahadev Song',
    'Heart Touching Mahadev Song',
    'Hindi Shiv Song',
    'Lord Shiva Song',
    'Mahakal Song',
    'Har Har Mahadev',
    'Original Mahadev Song',
    'Shiv Bhakti Song',
    channelTag
  ].join(', ');

  latest = { channel, title, description, hashtags, tags };

  const result = document.getElementById('seoResult');
  result.replaceChildren();
  result.hidden = false;

  const sections = [
    ['Title', title],
    ['Description', description],
    ['Hashtags', hashtags],
    ['Tags', tags]
  ];

  sections.forEach(([heading, value]) => {
    const section = document.createElement('section');
    section.appendChild(makeElement('h3', heading));
    section.appendChild(makeElement('p', value));
    addCopyButton(section, value);
    result.appendChild(section);
  });

  document.getElementById('requestApproval').hidden = false;
}

document.getElementById('draftBtn').onclick = createSEO;

document.getElementById('requestApproval').onclick = () => {
  if (!latest.title) return;
  addApproval(
    'Review SEO draft - ' + latest.channel,
    `Channel: ${latest.channel}\n\nTitle:\n${latest.title}\n\nDescription:\n${latest.description}\n\nHashtags:\n${latest.hashtags}\n\nTags:\n${latest.tags}`
  );
};

document.getElementById('planBtn').onclick = () => {
  const concept = document.getElementById('concept').value.trim();
  const duration = document.getElementById('duration').value;
  const visual = document.getElementById('visual').value;

  if (!concept) {
    alert('Video concept likho.');
    return;
  }

  const plan =
`Concept: ${concept}
Duration: ${duration}
Visual: ${visual}

Video Plan:
1. शुरुआत में 5-10 सेकंड का emotional hook।
2. मुख्य गीत के अनुसार cinematic visuals।
3. हर दृश्य में साफ और आकर्षक composition।
4. Photos पर Slow Zoom In/Out।
5. Video clips की Original Motion।
6. Transitions में Dissolve लगभग 0.5 sec।
7. अंत में छोटा devotional CTA।`;

  const result = document.getElementById('planResult');
  result.hidden = false;
  result.textContent = plan;

  document.getElementById('planApproval').hidden = false;
  latest.plan = plan;
};

document.getElementById('planApproval').onclick = () => {
  if (!latest.plan) return;
  addApproval('Review video plan', latest.plan);
};

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  });
}

renderQueue();
    
