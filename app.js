
const tabs = [...document.querySelectorAll('.tab')];
const panels = [...document.querySelectorAll('.panel')];

function show(id) {
  tabs.forEach(button => {
    button.classList.toggle('active', button.dataset.tab === id);
  });

  panels.forEach(panel => {
    panel.classList.toggle('active', panel.id === id);
  });
}

tabs.forEach(button => {
  button.onclick = () => show(button.dataset.tab);
});

document.querySelectorAll('[data-go]').forEach(button => {
  button.onclick = () => show(button.dataset.go);
});

let pending = [];
let latest = {};

function makeElement(tag, text, className) {
  const element = document.createElement(tag);
  element.textContent = text;

  if (className) element.className = className;

  return element;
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

  setTimeout(() => {
    button.textContent = 'Copy';
  }, 1800);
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
  const queue = document.getElementById('queue');
  queue.replaceChildren();

  if (!pending.length) {
    queue.appendChild(makeElement('p', 'No pending actions.'));
    return;
  }

  pending.forEach((item, index) => {
    const card = document.createElement('article');

    card.appendChild(makeElement('h3', item.title));
    card.appendChild(makeElement('pre', item.details));

    const approve = makeElement(
      'button',
      'Approve this action',
      'primary'
    );

    const reject = makeElement(
      'button',
      'Reject',
      'secondary'
    );

    approve.type = 'button';
    reject.type = 'button';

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
    queue.appendChild(card);
  });
}

// CHANNEL-SPECIFIC SEO GENERATOR

function createSEO() {
  const channel = document.getElementById('channel').value;
  const song = document.getElementById('song').value.trim();
  const keyword = document.getElementById('keyword').value.trim();
  const kind = document.getElementById('kind').value;

  if (!song || !keyword) {
    alert('Song name aur main keyword bharo.');
    return;
  }

  const isRudra = channel === 'RudraVerse';

  const title = isRudra
    ? `${song} ❤️ | Heart Touching ${keyword} | Har Har Mahadev 🔱`
    : `${song} 🔱 | ${keyword} | Bholenath Song | Shiv Bhakti ❤️`;

  const description = isRudra
    ? `${song} ❤️🔱

एक भावपूर्ण ${kind}, जो भगवान शिव के प्रति प्रेम, विश्वास और समर्पण को समर्पित है।

अगर आपको Heart Touching Mahadev Songs और Shiv Bhakti Songs पसंद हैं, तो इस गाने को अंत तक सुनें।

🙏 हर हर महादेव! 🙏

🎵 Song: ${song}
🎧 Type: ${kind}
📺 Channel: RudraVerse

वीडियो पसंद आए तो Like करें, Share करें और RudraVerse को Subscribe करें।

Comment में Har Har Mahadev जरूर लिखें।

हर हर महादेव! ❤️`
    : `${song} 🔱❤️

भगवान भोलेनाथ को समर्पित एक भावपूर्ण ${kind}। यह गीत महादेव के प्रति प्रेम, भक्ति और विश्वास की भावना को दर्शाता है।

अगर आपको ${keyword}, Bholenath Songs और Hindi Shiv Songs पसंद हैं, तो इस गाने को अंत तक सुनें।

🙏 हर हर महादेव! 🙏

🎵 Song: ${song}
🎧 Type: ${kind}
📺 Channel: Seconban

वीडियो पसंद आए तो Like करें, Share करें और Seconban को Subscribe करें।

Comment में बताएं आपको यह गाना कैसा लगा।

हर हर महादेव! ❤️`;

  const hashtags = isRudra
    ? '#MahadevSong #HeartTouchingSong #ShivBhakti #HarHarMahadev #RudraVerse'
    : '#BholenathSong #HindiShivSong #MahakalSong #ShivBhakti #Seconban';

  const tags = isRudra
    ? [
        song, keyword, 'Heart Touching Mahadev Song',
        'Emotional Shiv Song', 'Original Mahadev Song',
        'Lord Shiva Song', 'Mahadev Bhakti Song',
        'Har Har Mahadev', 'Shiv Bhakti Song',
        'Hindi Devotional Song', 'RudraVerse'
      ].join(', ')
    : [
        song, keyword, 'Bholenath Song', 'Hindi Shiv Song',
        'Mahakal Song', 'New Mahadev Song',
        'Bholenath Bhakti', 'Shiv Bhakti Song',
        'Lord Shiva Song', 'Hindi Devotional Song', 'Seconban'
      ].join(', ');

  latest = { channel, title, description, hashtags, tags };

  const result = document.getElementById('seoResult');
  result.replaceChildren();
  result.hidden = false;

  [
    ['Title', title],
    ['Description', description],
    ['Hashtags', hashtags],
    ['Tags', tags]
  ].forEach(([heading, value]) => {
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
    `Channel: ${latest.channel}

Title:
${latest.title}

Description:
${latest.description}

Hashtags:
${latest.hashtags}

Tags:
${latest.tags}`
  );
};

// VIDEO PLANNER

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

// THUMBNAIL STUDIO

document.getElementById('thumbBtn').onclick = () => {
  const channel = document.getElementById('thumbChannel').value;
  const song = document.getElementById('thumbSong').value.trim();
  const thumbText = document.getElementById('thumbText').value.trim();
  const style = document.getElementById('thumbStyle').value;

  if (!song) {
    alert('Song name likho.');
    return;
  }

  const branding = channel === 'RudraVerse'
    ? 'Add a small elegant RudraVerse wordmark in the top-left corner with a subtle trident symbol.'
    : 'Add a small elegant Seconban wordmark. Do not include RudraVerse branding or logo.';

  const prompt =
`Create an ultra-premium YouTube devotional music thumbnail.

FORMAT:
16:9 landscape, exact 1280x720 pixels, high detail, cinematic quality.

SONG:
${song}

THUMBNAIL TEXT:
"${thumbText || song}"

VISUAL STYLE:
${style}

MAIN VISUAL:
Lord Shiva (Mahadev) shown majestically on the RIGHT side, divine calm expression, detailed face, blue-toned spiritual aura, flowing hair, crescent moon, subtle glowing third eye, Himalayan mountains and dramatic clouds in the background.

DESIGN:
Keep the LEFT side clean and dark enough for large readable Hindi title text.
Use premium golden and white typography, strong contrast, beautiful cinematic lighting, devotional atmosphere.
Add subtle temple bells, trishul and divine light where suitable.
Keep the composition uncluttered and mobile-friendly.

CHANNEL BRANDING:
${branding}

IMPORTANT:
Correct Hindi spelling. No extra text, no watermark, no border, no collage, no distorted face.
Make it look like a professional high-CTR YouTube music thumbnail.`;

  latest.thumbnail = prompt;
  latest.thumbChannel = channel;

  const result = document.getElementById('thumbResult');
  result.replaceChildren();
  result.hidden = false;

  result.appendChild(makeElement('h3', 'Your Thumbnail Prompt'));
  result.appendChild(makeElement('p', prompt));
  addCopyButton(result, prompt);

  document.getElementById('thumbApproval').hidden = false;
};

document.getElementById('thumbApproval').onclick = () => {
  if (!latest.thumbnail) return;

  addApproval(
    'Review thumbnail prompt - ' + latest.thumbChannel,
    latest.thumbnail
  );
};

// SERVICE WORKER

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker
      .register('./sw.js')
      .catch(() => {});
  });
}

renderQueue();
    
  
