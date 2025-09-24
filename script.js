/* =========================
   DATA (words & prompts)
   ========================= */
const FLASHCARDS = {
  basic: {
    title: "Basic Gadgets",
    items: [
      { term: "📱 smartphone", def: "A mobile phone that can use the Internet, apps, and has a camera." },
      { term: "📲 tablet", def: "A small flat computer with a touchscreen." },
      { term: "💻 laptop", def: "A small computer you can carry and use on your lap." },
      { term: "🖥️ desktop computer", def: "A big computer that stays on a desk." },
      { term: "⌚ smartwatch / fitness tracker", def: "A watch that connects to your phone and shows time, steps, or messages." },
      { term: "🎧 wireless earbuds / headphones", def: "Speakers you wear on your ears without wires." },
      { term: "🔋 charger / power bank", def: "A device that gives energy (battery) to your phone or gadget." },
      { term: "🎮 gaming console", def: "A special device for playing video games (e.g., PlayStation, Xbox, Switch)." },
      { term: "🥽 VR headset", def: "Special glasses that show a 3D virtual world." },
      { term: "🛸 drone", def: "A small flying machine controlled by a remote or an app." }
    ]
  },
  actions: {
    title: "Functions & Actions",
    items: [
      { term: "🔌 to charge / recharge a device", def: "To give energy to a phone or gadget." },
      { term: "🔄 to plug in / to unplug", def: "To connect or disconnect a cable." },
      { term: "📶 to connect to Wi-Fi / Bluetooth", def: "To join a wireless Internet or another device." },
      { term: "🌐 to go online / offline", def: "To use the Internet / not use the Internet." },
      { term: "⬇️ to install / uninstall an app", def: "To put an app on your phone / to remove it." },
      { term: "📺 to stream music / videos", def: "To watch or listen without downloading." },
      { term: "⤴️⤵️ to upload / download files", def: "To send files to the Internet / to take files from the Internet." },
      { term: "🔗 to share a link / a photo", def: "To send something to another person." },
      { term: "👆 swipe / scroll / click / tap", def: "To move your finger on a screen or press/touch it." },
      { term: "💬 to text / DM someone", def: "To send a written message to someone’s phone or social media." },
      { term: "🖼️ to take a screenshot", def: "To save a picture of what is on your screen." },
      { term: "☁️ to back up files (cloud backup)", def: "To save files in a safe place online." }
    ]
  },
  internet: {
    title: "Internet & Software",
    items: [
      { term: "📱 social media apps", def: "Apps where people post and share (e.g., Instagram, TikTok)." },
      { term: "💬 messenger / chat app", def: "Apps for texting and calling (e.g., WhatsApp, Telegram)." },
      { term: "🤖 AI assistant", def: "A smart program that answers questions (Siri, Alexa, ChatGPT)." },
      { term: "☁️ cloud storage", def: "An online place to save your files (Google Drive, iCloud)." },
      { term: "🎞️ streaming platform", def: "A service for movies or music (Netflix, Spotify, YouTube)." },
      { term: "🧭 browser", def: "A program to open websites (Chrome, Safari)." },
      { term: "🔎 search engine", def: "A website to find information (Google)." }
    ]
  },
  collocations: {
    title: "Collocations & Expressions",
    items: [
      { term: "✨ latest model / brand-new gadget", def: "The newest version of a device." },
      { term: "👌 user-friendly interface", def: "Easy and simple to use." },
      { term: "📸 high-resolution screen / camera", def: "Very clear and sharp picture quality." },
      { term: "🔋 long battery life", def: "When a device can work for many hours without charging." },
      { term: "⚡ fast charger", def: "A charger that makes your phone battery full quickly." },
      { term: "📡 wireless connection", def: "Connection without wires." },
      { term: "📵 be addicted to your phone", def: "Use your phone too much and find it hard to stop." },
      { term: "⏱️ screen time", def: "The time you spend looking at screens." },
      { term: "🧘 digital detox", def: "A break from phones, Internet, or gadgets." },
      { term: "🚀 go viral (on TikTok/YouTube)", def: "Become very popular very fast." },
      { term: "🌀 scroll endlessly", def: "Keep moving down the screen without stopping." },
      { term: "🗂️ post a story / reel", def: "Share a short video or photo on social media." },
      { term: "🧠 tech-savvy person", def: "Someone who is very good with technology." }
    ]
  }
};

const SPEAKING = {
  basic: { title: "Basic Gadgets — Speaking",
    items: [
      "What is the most useful gadget for you at school, and why?",
      "If you could upgrade one gadget for free, which one would you choose?",
      "Describe your dream smartphone: three must-have features.",
      "How often do you use a tablet or laptop for homework? Give examples.",
      "Which is better for gaming: console, PC, or mobile? Explain your choice.",
      "Tell a story about a time a gadget really saved your day.",
      "VR headsets: fun toy or serious tool? Give your opinion.",
      "Drones in cities — helpful or dangerous? Why?",
      "Smartwatches for teens: worth it or not? Defend your view.",
      "If you had to live one week without your phone, what would change?"
    ]},
  actions: { title: "Functions & Actions — Speaking",
    items: [
      "How do you keep your phone battery alive all day? Share 3 tips.",
      "When is it better to download, and when to stream? Give examples.",
      "What problems do you have with Wi-Fi or Bluetooth? How do you fix them?",
      "Explain to a grandparent how to install and uninstall an app.",
      "Share your rules for sharing links and photos safely.",
      "Screenshots: useful or lazy? Describe when they help you learn.",
      "What notifications do you mute, and why?",
      "What’s your routine for backing up files? Why is it important?",
      "Describe an app you installed and later uninstalled. What changed?",
      "Is texting better than calling? Compare for different situations."
    ]},
  internet: { title: "Internet & Software — Speaking",
    items: [
      "Which social media app is the most positive place for teens? Why?",
      "How do you avoid distractions when studying online?",
      "What makes a video go viral? Give 2–3 reasons.",
      "Cloud storage vs. USB: which do you trust more? Explain.",
      "Recommend a streaming platform to a friend. What content and why?",
      "What makes a browser or search engine ‘good’ for students?",
      "AI assistants in homework: helpful or cheating? Discuss your view.",
      "What online privacy rules should every teen know?",
      "If you could design a new app for school, what would it do?",
      "Tell about a time the Internet taught you something important."
    ]},
  collocations: { title: "Collocations & Expressions — Speaking",
    items: [
      "How do you decide when to buy the latest model? Your checklist.",
      "Name three features that make a gadget truly user-friendly.",
      "Is a high-resolution camera important for you? Why / why not?",
      "How much screen time is healthy for teens? Defend your number.",
      "Share your plan for a one-day digital detox.",
      "What habits show that someone is addicted to their phone?",
      "Fast chargers: useful or bad for batteries? What have you heard?",
      "Give advice to reduce endless scrolling.",
      "Tell us about a story/reel you posted and what you learned.",
      "Why is being tech-savvy important for your future?"
    ]}
};

const FILL = {
  basic: { title: "Basic Gadgets — Gap",
    items: [
      { answer: "smartphone", sentence: "I use my ____ to text my friends and take photos." },
      { answer: "tablet", sentence: "Reading comics on a ____ is easy because of the big touchscreen." },
      { answer: "laptop", sentence: "I bring my ____ to school for writing essays." },
      { answer: "desktop computer", sentence: "A ____ usually stays on a desk at home." },
      { answer: "smartwatch", sentence: "My ____ counts my steps and shows my messages." },
      { answer: "wireless earbuds", sentence: "I wear ____ to listen to music on the bus." },
      { answer: "charger", sentence: "Don’t forget your ____ or your battery will die." },
      { answer: "gaming console", sentence: "We played football on the ____ all evening." },
      { answer: "VR headset", sentence: "With a ____ you can explore a virtual world." },
      { answer: "drone", sentence: "The ____ flew over the park and took cool videos." }
    ]},
  actions: { title: "Functions & Actions — Gap",
    items: [
      { answer: "charge", sentence: "I need to ____ my phone before the trip." },
      { answer: "plug in", sentence: "Please ____ the laptop so it doesn’t turn off." },
      { answer: "connect to Wi-Fi", sentence: "First, ____ and then open the browser." },
      { answer: "go online", sentence: "I try not to ____ late at night." },
      { answer: "install", sentence: "Did you ____ the new app we talked about?" },
      { answer: "stream", sentence: "We prefer to ____ movies instead of downloading them." },
      { answer: "upload", sentence: "Please ____ your project files to Google Drive." },
      { answer: "share a link", sentence: "Could you ____ so I can open the page?" },
      { answer: "scroll", sentence: "Don’t just ____ endlessly; take a break." },
      { answer: "text", sentence: "If it’s not urgent, just ____ me later." },
      { answer: "take a screenshot", sentence: "____ of the homework and send it to the chat." },
      { answer: "back up", sentence: "Remember to ____ your photos to the cloud." }
    ]},
  internet: { title: "Internet & Software — Gap",
    items: [
      { answer: "social media apps", sentence: "Many teens use ____ to post photos and stories." },
      { answer: "messenger", sentence: "We created a class group in a ____ to plan events." },
      { answer: "AI assistant", sentence: "An ____ can answer simple questions quickly." },
      { answer: "cloud storage", sentence: "Put your files in ____ so you can open them anywhere." },
      { answer: "streaming platform", sentence: "We watched the show on a ____ last night." },
      { answer: "browser", sentence: "Open the ____ and search for ‘volcano facts’." },
      { answer: "search engine", sentence: "Google is the most popular ____ in the world." }
    ]},
  collocations: { title: "Collocations & Expressions — Gap",
    items: [
      { answer: "latest model", sentence: "He always buys the ____ of every gadget." },
      { answer: "user-friendly", sentence: "This app is very ____ — even my grandma can use it." },
      { answer: "high-resolution", sentence: "The phone has a ____ camera for sharp photos." },
      { answer: "long battery life", sentence: "I need a laptop with ____ for travel days." },
      { answer: "fast charger", sentence: "A ____ can fill the battery in under an hour." },
      { answer: "wireless connection", sentence: "The printer needs a stable ____ to work." },
      { answer: "addicted to your phone", sentence: "If you are ____ , try a digital detox." },
      { answer: "screen time", sentence: "Track your ____ to keep it under two hours a day." },
      { answer: "digital detox", sentence: "We plan a ____ this weekend: no phones for 24 hours." },
      { answer: "go viral", sentence: "Their funny video might ____ on TikTok." },
      { answer: "scroll endlessly", sentence: "Set a timer so you don’t ____ at night." },
      { answer: "post a story", sentence: "Let’s ____ about the school trip." },
      { answer: "tech-savvy", sentence: "She is very ____ and fixes our devices." }
    ]}
};

/* =========================
   STATE
   ========================= */
let mode = null;                 // 'flashcards' | 'speaking' | 'spelling' | 'fill'
let currentCategory = null;      // 'basic'|'actions'|'internet'|'collocations'
let index = 0;
let definitionVisible = false;

/* SPELLING state */
let answerRaw = "";
let answerChars = [];
let slotEls = [];
let bankLetters = [];

/* FILL shuffle state: per-category shuffled index order */
const fillOrder = { basic: [], actions: [], internet: [], collocations: [] };

/* =========================
   DOM
   ========================= */
const modeMenu = document.getElementById('modeMenu');
const workspace = document.getElementById('workspace');
const backBtn = document.getElementById('backBtn');

const modeNameEl = document.getElementById('modeName');
const categoryRow = document.getElementById('categoryRow');

const cardEl = document.getElementById('card');
const termEl = document.getElementById('term');
const defEl = document.getElementById('definition');

const spWrap = document.getElementById('spellingWrap');
const spDef = document.getElementById('spDef');
const slotsEl = document.getElementById('slots');
const bankEl = document.getElementById('bank');
const spStatus = document.getElementById('spStatus');

const fillWrap = document.getElementById('fillWrap');
const fillSentence = document.getElementById('fillSentence');
const fillOptions = document.getElementById('fillOptions');
const fillStatus = document.getElementById('fillStatus');

const nextBtn = document.getElementById('nextBtn');
const prevBtn = document.getElementById('prevBtn');
const checkBtn = document.getElementById('checkBtn');
const counterEl = document.getElementById('counter');

const modeButtons = document.querySelectorAll('.menu-btn.big');

/* =========================
   NAV/VIEW
   ========================= */
function showMainMenu(){
  workspace.classList.remove('visible');
  modeMenu.classList.add('visible');
  backBtn.hidden = true;
}
function showWorkspace(){
  modeMenu.classList.remove('visible');
  workspace.classList.add('visible');
  backBtn.hidden = false;
}

function dataset(){
  if(mode === 'flashcards') return FLASHCARDS;
  if(mode === 'speaking')   return SPEAKING;
  if(mode === 'spelling')   return FLASHCARDS; // spelling uses word list/defs
  if(mode === 'fill')       return FILL;
  return FLASHCARDS;
}
function categories(){ return ['basic','actions','internet','collocations']; }

function stripEmojiAndPickPrimary(term){
  let t = term.replace(/^[^\w]+/u, '').trim();
  t = t.split('/')[0].trim();
  t = t.replace(/\s+/g,' ').toLowerCase();
  t = t.replace(/-/g,' ');
  return t;
}

function setMode(newMode){
  mode = newMode;
  modeNameEl.textContent =
    mode==='flashcards' ? '📇 Flashcards' :
    mode==='speaking'   ? '🗣️ Speaking' :
    mode==='spelling'   ? '🅰️ Spelling Bee' :
                          '🧩 Fill in the Gap';

  buildCategoryButtons();

  // prepare/check Fill shuffle orders when entering Fill mode
  if(mode === 'fill'){ initFillOrders(); }

  setCategory('basic');
  showWorkspace();

  // visible areas per mode (initial)
  const isFlash = mode==='flashcards';
  const isSpeak = mode==='speaking';
  const isSpell = mode==='spelling';
  const isFill  = mode==='fill';

  termEl.hidden = !(isFlash || isSpeak);
  defEl.hidden = true;
  spWrap.hidden = !isSpell;
  fillWrap.hidden = !isFill;
  checkBtn.hidden = !isSpell;

  if(isFlash){ cardEl.setAttribute('aria-describedby','definition'); }
  else { cardEl.removeAttribute('aria-describedby'); }
}

function buildCategoryButtons(){
  categoryRow.innerHTML = '';
  categories().forEach(key=>{
    const btn = document.createElement('button');
    btn.className = 'cat-btn';
    btn.dataset.cat = key;
    const title = dataset()[key].title;
    btn.textContent = title.replace(/ — .+$/,'');
    btn.addEventListener('click', ()=> setCategory(key));
    categoryRow.appendChild(btn);
  });
  highlightActiveCat();
}

function highlightActiveCat(){
  [...categoryRow.querySelectorAll('.cat-btn')].forEach(btn=>{
    btn.classList.toggle('active', btn.dataset.cat === currentCategory);
  });
}

function setCategory(key){
  currentCategory = key;
  index = 0;
  definitionVisible = false;

  // Ensure Fill has a shuffled order ready for this category
  if(mode === 'fill' && (!fillOrder[key] || fillOrder[key].length !== FILL[key].items.length)){
    fillOrder[key] = shuffledIndices(FILL[key].items.length);
  }

  render();
  highlightActiveCat();
}

function currentItems(){
  return dataset()[currentCategory].items;
}

/* =========================
   RENDER
   ========================= */
function render(){
  // Жёстко показываем только нужный подрежим
  spWrap.hidden  = (mode !== 'spelling');
  fillWrap.hidden = (mode !== 'fill');

  // reset statuses
  spStatus.textContent = '';
  spStatus.className = 'sp-status';
  fillStatus.textContent = '';
  fillStatus.className = 'fill-status';

  const items = currentItems();

  if(mode === 'flashcards'){
    const item = items[index];
    termEl.hidden = false; defEl.hidden = true;
    termEl.textContent = item.term;
    defEl.textContent = item.def;
  }
  else if(mode === 'speaking'){
    const item = items[index];
    termEl.hidden = false; defEl.hidden = true;
    termEl.textContent = '❓ ' + item;
  }
  else if(mode === 'spelling'){
    termEl.hidden = true; defEl.hidden = true;
    const source = FLASHCARDS[currentCategory].items[index];
    const primary = stripEmojiAndPickPrimary(source.term);
    answerRaw = primary; // e.g., 'vr headset'
    spDef.textContent = source.def;
    buildSpellingUI(answerRaw);
  }
  else if(mode === 'fill'){
    termEl.hidden = true; defEl.hidden = true;

    // взять предложение по ПЕРЕМЕШАННОМУ индексу
    const order = fillOrder[currentCategory];
    const realIdx = order[index];
    const row = FILL[currentCategory].items[realIdx];

    fillSentence.innerHTML = row.sentence.replace('____','<span style="border-bottom:3px solid #e6d9ff;padding:0 6px;">____</span>');

    // кнопки-слова: делаем независимый порядок (например, алфавит),
    // чтобы он не совпадал с порядком предложений
    buildFillOptionsAlphabetical(currentCategory);
  }

  updateCounter();
}

function updateCounter(){
  const items = currentItems();
  counterEl.textContent = `${index + 1} / ${items.length}`;
  prevBtn.disabled = (index === 0);
  nextBtn.disabled = (index === items.length - 1);
}

/* ---------- FLASHCARDS interaction ---------- */
function toggleDefinition(){
  if(mode !== 'flashcards') return;
  definitionVisible = !definitionVisible;
  defEl.hidden = !definitionVisible;
}

/* ---------- SPELLING BEE ---------- */
function buildSpellingUI(answer){
  const norm = answer.replace(/\s+/g,'');
  answerChars = [...norm];

  slotsEl.innerHTML = '';
  slotEls = [];
  answer.split(' ').forEach(word=>{
    const wordWrap = document.createElement('div');
    wordWrap.className = 'slot-word';
    [...word].forEach(()=>{
      const s = document.createElement('div');
      s.className = 'slot';
      s.dataset.index = slotEls.length;
      s.dataset.locked = 'false';
      s.textContent = '';
      slotEls.push(s);
      wordWrap.appendChild(s);
    });
    slotsEl.appendChild(wordWrap);
  });

  const letters = shuffleArray([...answerChars]);
  bankEl.innerHTML = '';
  bankLetters = [];
  letters.forEach(ch=>{
    const b = document.createElement('button');
    b.className = 'letter';
    b.textContent = ch.toUpperCase();
    b.dataset.char = ch;
    b.addEventListener('click', ()=> placeLetter(b));
    bankEl.appendChild(b);
    bankLetters.push(b);
  });
}

function placeLetter(btn){
  const freeSlot = slotEls.find(s => s.textContent === '' && s.dataset.locked === 'false');
  if(!freeSlot) return;
  freeSlot.textContent = btn.dataset.char.toUpperCase();
  btn.disabled = true;
  btn.dataset.used = 'true';
}

function lettersBackToBank(indices){
  indices.forEach(idx=>{
    const s = slotEls[idx];
    if(s && s.textContent && s.dataset.locked === 'false'){
      const char = s.textContent.toLowerCase();
      const btn = bankLetters.find(b => b.dataset.char === char && b.dataset.used === 'true');
      if(btn){ btn.disabled = false; btn.dataset.used = 'false'; }
      s.textContent = '';
    }
  });
}

function checkSpelling(){
  const wrongIdx = [];
  let correctCount = 0;
  for(let i=0;i<answerChars.length;i++){
    const slot = slotEls[i];
    const ch = (slot.textContent || '').toLowerCase();
    if(ch === answerChars[i]){
      slot.classList.add('locked');
      slot.dataset.locked = 'true';
      correctCount++;
    }else{
      wrongIdx.push(i);
    }
  }
  lettersBackToBank(wrongIdx);

  if(correctCount === answerChars.length){
    spStatus.textContent = "Good job!";
    spStatus.classList.add('ok');
  }else{
    spStatus.textContent = "Try again!";
    spStatus.classList.add('bad');
  }
}

/* ---------- FILL IN THE GAP ---------- */
function buildFillOptionsAlphabetical(catKey){
  fillOptions.innerHTML = '';
  const answers = FILL[catKey].items.map(x => x.answer);
  const unique = Array.from(new Set(answers));
  unique.sort((a,b)=>a.localeCompare(b,'en',{sensitivity:'base'})); // стабильный порядок

  unique.forEach(ans=>{
    const btn = document.createElement('button');
    btn.className = 'fill-btn';
    btn.textContent = ans;
    btn.addEventListener('click', ()=> onFillChoice(ans));
    fillOptions.appendChild(btn);
  });
}

function onFillChoice(choice){
  const order = fillOrder[currentCategory];
  const realIdx = order[index];
  const row = FILL[currentCategory].items[realIdx];
  const correct = row.answer.toLowerCase();

  if(choice.toLowerCase() === correct){
    fillSentence.innerHTML = row.sentence.replace(
      '____',
      `<span style="background:#e6ffe9;border-radius:8px;padding:2px 6px;border:2px solid #b7f3c6">${row.answer}</span>`
    );
    fillStatus.textContent = "Great!";
    fillStatus.classList.add('ok');
    setTimeout(()=>{
      if(index < currentItems().length - 1){ index++; render(); }
    }, 900);
  }else{
    fillStatus.textContent = "Oops, try again";
    fillStatus.classList.add('bad');
    setTimeout(()=>{ fillStatus.textContent = ""; fillStatus.className = 'fill-status'; }, 1800);
    fillSentence.animate(
      [{transform:'translateX(0)'},{transform:'translateX(-8px)'},{transform:'translateX(8px)'},{transform:'translateX(0)'}],
      {duration:200}
    );
  }
}

/* =========================
   EVENTS
   ========================= */
modeButtons.forEach(btn=>{
  btn.addEventListener('click', ()=>{
    const m = btn.getAttribute('data-mode');
    setMode(m);
  });
});
backBtn.addEventListener('click', showMainMenu);

cardEl.addEventListener('click', toggleDefinition);
cardEl.addEventListener('keydown', (e)=>{
  if(mode==='flashcards' && (e.code==='Space'||e.code==='Enter')){
    e.preventDefault(); toggleDefinition();
  }else if(e.code==='ArrowRight'){ nextCard(); }
  else if(e.code==='ArrowLeft'){ prevCard(); }
});

nextBtn.addEventListener('click', nextCard);
prevBtn.addEventListener('click', prevCard);
checkBtn.addEventListener('click', ()=>{ if(mode==='spelling') checkSpelling(); });

function nextCard(){
  if(index < currentItems().length - 1){ index++; render(); }
}
function prevCard(){
  if(index > 0){ index--; render(); }
}

/* =========================
   UTIL
   ========================= */
function shuffleArray(arr){
  const a = arr.slice();
  for(let i=a.length-1;i>0;i--){
    const j = Math.floor(Math.random()*(i+1));
    [a[i],a[j]] = [a[j],a[i]];
  }
  return a;
}
function shuffledIndices(n){
  return shuffleArray([...Array(n).keys()]);
}
function initFillOrders(){
  for(const key of categories()){
    const n = FILL[key].items.length;
    fillOrder[key] = shuffledIndices(n);
  }
}

/* =========================
   INIT
   ========================= */
showMainMenu();