/* ===== Chronicles — History Quiz logic ===== */
(() => {
    'use strict';
  
    /* ---------- Config ---------- */
    const TIME_PER_Q = 20;                                  // seconds per question
    const BASE_POINTS = { Easy: 10, Medium: 15, Hard: 20 }; // points by difficulty
    const MAX_BONUS = 10;                                   // max speed bonus
    const LB_KEY = 'chronicles_leaderboard_v1';
    const MUTE_KEY = 'chronicles_muted_v1';
    const EMBLEMS = { 'Ancient Egypt':'🏺','Greece & Rome':'🏛️','Islamic History':'🕌','Medieval History':'🏰',
      'World Wars':'⚔️','Renaissance':'🎨','Ancient Civilizations':'🗿','Modern History':'🌍','North African History':'🐘' };
  
    /* ---------- Questions (a[0] is always the correct answer; options get shuffled at runtime) ---------- */
    const QUESTIONS = [
      { c:'Ancient Egypt', d:'Easy', q:'Which river was the lifeline of Ancient Egyptian civilization?',
        a:['The Nile','The Tigris','The Niger','The Euphrates'],
        e:'The yearly Nile flood deposited rich black silt, making farming possible in a desert land. Egyptians called their country "Kemet", the Black Land.' },
      { c:'Ancient Egypt', d:'Medium', q:'Which scholar deciphered Egyptian hieroglyphs in 1822 using the Rosetta Stone?',
        a:['Jean-François Champollion','Howard Carter','Napoleon Bonaparte','Heinrich Schliemann'],
        e:'The Rosetta Stone carries the same decree in hieroglyphic, Demotic and Greek. Champollion used the Greek text and his knowledge of Coptic to unlock the writing.' },
      { c:'Greece & Rome', d:'Easy', q:'Who became the first Roman emperor in 27 BC?',
        a:['Augustus','Julius Caesar','Nero','Constantine'],
        e:'Octavian, Caesar\'s adopted heir, took the title Augustus after winning the civil wars. He ended the Republic and began the Principate.' },
      { c:'Greece & Rome', d:'Medium', q:'At the Battle of Marathon in 490 BC, Athens defeated which empire?',
        a:['Persia','Carthage','Egypt','Macedon'],
        e:'The Athenians and Plataeans beat Darius I\'s Persian force. The victory became a symbol of Greek resistance and gave us the word "marathon".' },
      { c:'Greece & Rome', d:'Hard', q:'Which Athenian wrote the "History of the Peloponnesian War"?',
        a:['Thucydides','Herodotus','Xenophon','Plutarch'],
        e:'Thucydides, an Athenian general turned exile, wrote a strict, evidence-based account of the war between Athens and Sparta. He is often called the father of scientific history.' },
      { c:'Islamic History', d:'Easy', q:'In which year (CE) did the Prophet Muhammad migrate (Hijra) from Mecca to Medina?',
        a:['622','570','632','711'],
        e:'The Hijra of 622 CE marks the start of the Islamic calendar, 1 AH. It was chosen as the starting point under Caliph Umar.' },
      { c:'Islamic History', d:'Medium', q:'Which city did the Abbasid caliph al-Mansur found in 762 as his capital?',
        a:['Baghdad','Damascus','Cairo','Cordoba'],
        e:'Baghdad, the "Round City" on the Tigris, grew into a centre of learning. Its House of Wisdom drove translation and science in the Islamic Golden Age.' },
      { c:'Islamic History', d:'Hard', q:'Which year saw the fall of Granada, the last Muslim kingdom in Iberia?',
        a:['1492','1212','1085','1453'],
        e:'In January 1492 Muhammad XII (Boabdil) surrendered Granada to Ferdinand and Isabella, ending almost 800 years of Muslim rule in al-Andalus.' },
      { c:'Medieval History', d:'Easy', q:'Which English king was forced to seal the Magna Carta in 1215?',
        a:['King John','Henry VIII','Richard I','Edward III'],
        e:'Rebel barons made John accept limits on royal power at Runnymede. The charter became a foundation for the idea that rulers are subject to law.' },
      { c:'Medieval History', d:'Medium', q:'Who won the Battle of Hastings in 1066?',
        a:['William, Duke of Normandy','Harold Godwinson','Harald Hardrada','Alfred the Great'],
        e:'William defeated and killed King Harold II. The Norman Conquest reshaped English language, law and landownership.' },
      { c:'World Wars', d:'Easy', q:'The assassination of which figure in Sarajevo in 1914 triggered World War I?',
        a:['Archduke Franz Ferdinand','Kaiser Wilhelm II','Tsar Nicholas II','Otto von Bismarck'],
        e:'Gavrilo Princip shot the Austro-Hungarian heir on 28 June 1914. Alliances turned the crisis into a continental war within weeks.' },
      { c:'World Wars', d:'Hard', q:'What was the code name for Germany\'s 1941 invasion of the Soviet Union?',
        a:['Operation Barbarossa','Operation Overlord','Operation Sea Lion','Operation Torch'],
        e:'Launched on 22 June 1941, Barbarossa was the largest invasion in history. Its failure before Moscow marked a turning point on the Eastern Front.' },
      { c:'Renaissance', d:'Easy', q:'Who painted the Mona Lisa?',
        a:['Leonardo da Vinci','Michelangelo','Raphael','Botticelli'],
        e:'Leonardo began the portrait around 1503 in Florence. It hangs in the Louvre, where it arrived through the French royal collection.' },
      { c:'Renaissance', d:'Medium', q:'Which German goldsmith introduced movable-type printing to Europe around 1450?',
        a:['Johannes Gutenberg','Martin Luther','Albrecht Dürer','Johannes Kepler'],
        e:'Gutenberg\'s press in Mainz made books cheap and fast to produce. It spread Renaissance, Reformation and scientific ideas across Europe.' },
      { c:'Ancient Civilizations', d:'Easy', q:'Which Mesopotamian people invented cuneiform, one of the earliest writing systems?',
        a:['The Sumerians','The Hittites','The Minoans','The Phoenicians'],
        e:'Around 3400–3200 BC the Sumerians of Uruk pressed wedge-shaped marks into clay with a reed stylus. It was first used for accounting.' },
      { c:'Ancient Civilizations', d:'Hard', q:'Mohenjo-daro, famous for its planned streets and drainage, belonged to which civilization?',
        a:['Indus Valley','Minoan','Olmec','Shang'],
        e:'Mohenjo-daro in present-day Pakistan flourished around 2500 BC. Its grid streets and covered drains were remarkable for the Bronze Age.' },
      { c:'Modern History', d:'Easy', q:'In which year did the Berlin Wall fall?',
        a:['1989','1961','1991','1975'],
        e:'On 9 November 1989 East Germany opened its borders. German reunification followed in 1990, and the Soviet Union dissolved in 1991.' },
      { c:'North African History', d:'Medium', q:'Which seafaring people founded Carthage, near modern Tunis, around 814 BC?',
        a:['The Phoenicians','The Romans','The Greeks','The Berbers'],
        e:'Settlers from Tyre founded Carthage, traditionally led by Queen Elissa (Dido). It grew into the greatest naval and trading power of the western Mediterranean.' },
      { c:'North African History', d:'Hard', q:'Who defeated Hannibal at the Battle of Zama in 202 BC?',
        a:['Scipio Africanus','Fabius Maximus','Pompey','Scipio Aemilianus'],
        e:'Near Carthage, Scipio\'s cavalry and flexible infantry beat Hannibal and ended the Second Punic War. Carthage lost its empire and fleet.' },
      { c:'North African History', d:'Medium', q:'Who became the first President of the Republic of Tunisia after independence from France in 1956?',
        a:['Habib Bourguiba','Zine El Abidine Ben Ali','Hannibal Barca','Ahmed Bey'],
        e:'Independence came on 20 March 1956 and the monarchy was abolished in 1957. Habib Bourguiba then led Tunisia until 1987, introducing the Personal Status Code.' }
    ];
  
    /* ---------- DOM helpers ---------- */
    const $ = id => document.getElementById(id);
    const screens = { welcome:$('screen-welcome'), quiz:$('screen-quiz'), results:$('screen-results') };
    const showScreen = n => { Object.values(screens).forEach(s => s.classList.remove('active')); screens[n].classList.add('active'); window.scrollTo({top:0,behavior:'smooth'}); };
    const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
    const shuffle = arr => { const a = arr.slice(); for (let i = a.length-1; i > 0; i--) { const j = Math.floor(Math.random()*(i+1)); [a[i],a[j]] = [a[j],a[i]]; } return a; };
  
    /* ---------- Safe storage ---------- */
    const store = {
      get(k, d){ try { const v = localStorage.getItem(k); return v === null ? d : JSON.parse(v); } catch { return d; } },
      set(k, v){ try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch { return false; } }
    };
  
    /* ---------- Sound (Web Audio, no files needed) ---------- */
    let muted = store.get(MUTE_KEY, false), audioCtx = null;
    function tone(freq, dur, type = 'sine', delay = 0, vol = .12){
      if (muted) return;
      try {
        audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
        const t = audioCtx.currentTime + delay, o = audioCtx.createOscillator(), g = audioCtx.createGain();
        o.type = type; o.frequency.value = freq;
        g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.0001, t + dur);
        o.connect(g).connect(audioCtx.destination); o.start(t); o.stop(t + dur);
      } catch {}
    }
    const sfx = {
      correct(){ tone(523,.15,'triangle'); tone(659,.15,'triangle',.12); tone(784,.3,'triangle',.24); },
      wrong(){ tone(180,.35,'sawtooth',0,.09); tone(130,.4,'sawtooth',.15,.09); },
      tick(){ tone(900,.05,'square',0,.04); },
      click(){ tone(440,.06,'sine',0,.06); },
      fanfare(){ [523,659,784,1047].forEach((f,i) => tone(f,.35,'triangle',i*.15)); }
    };
    function renderMute(){ const b = $('btn-mute'); b.textContent = muted ? '🔇' : '🔊'; b.setAttribute('aria-pressed', muted); b.title = muted ? 'Turn sound on' : 'Turn sound off'; }
  
    /* ---------- Game state ---------- */
    let quiz = [], idx = 0, score = 0, timeLeft = TIME_PER_Q, timerId = null, answered = false, log = [], scoreSaved = false;
  
    /* Build a fresh randomized quiz: shuffled questions + shuffled answer positions */
    function buildQuiz(){
      return shuffle(QUESTIONS).map(q => ({
        ...q,
        options: shuffle(q.a.map((text, i) => ({ text, correct: i === 0 })))
      }));
    }
  
    function startQuiz(){
      quiz = buildQuiz(); idx = 0; score = 0; log = []; scoreSaved = false;
      $('q-total').textContent = quiz.length; $('score').textContent = 0;
      showScreen('quiz'); showQuestion();
    }
  
    function showQuestion(){
      const q = quiz[idx]; answered = false;
      $('q-num').textContent = idx + 1;
      $('progress-bar').style.width = (idx / quiz.length * 100) + '%';
      $('q-cat').textContent = q.c;
      const dif = $('q-diff'); dif.textContent = q.d; dif.className = 'tag ' + q.d;
      $('q-emblem').textContent = EMBLEMS[q.c] || '📜';
      $('q-text').textContent = q.q;
      $('feedback').classList.add('hidden');
  
      const box = $('answers'); box.innerHTML = '';
      q.options.forEach((o, i) => {
        const b = document.createElement('button');
        b.className = 'answer'; b.type = 'button';
        b.innerHTML = `<span class="letter">${'ABCD'[i]}</span><span>${esc(o.text)}</span>`;
        b.addEventListener('click', () => choose(i));
        box.appendChild(b);
      });
      const card = $('q-card'); card.classList.remove('enter'); void card.offsetWidth; card.classList.add('enter');
      startTimer();
    }
  
    /* ---------- Timer ---------- */
    const CIRC = 2 * Math.PI * 19;
    function drawTimer(){
      $('t-text').textContent = timeLeft;
      const ring = $('t-ring'); ring.style.strokeDasharray = CIRC;
      ring.style.strokeDashoffset = CIRC * (1 - timeLeft / TIME_PER_Q);
      $('timer').classList.toggle('low', timeLeft <= 5);
    }
    function startTimer(){
      clearInterval(timerId); timeLeft = TIME_PER_Q;
      const ring = $('t-ring'); ring.style.transition = 'none'; drawTimer(); void ring.getBoundingClientRect(); ring.style.transition = '';
      timerId = setInterval(() => {
        timeLeft--; drawTimer();
        if (timeLeft <= 5 && timeLeft > 0) sfx.tick();
        if (timeLeft <= 0) { clearInterval(timerId); choose(-1); } // time out
      }, 1000);
    }
  
    /* ---------- Answering ---------- */
    function choose(i){
      if (answered) return; answered = true; clearInterval(timerId);
      const q = quiz[idx], correctIdx = q.options.findIndex(o => o.correct);
      const isCorrect = i === correctIdx;
      let pts = 0, bonus = 0;
      if (isCorrect){ bonus = Math.round(timeLeft / TIME_PER_Q * MAX_BONUS); pts = BASE_POINTS[q.d] + bonus; score += pts; }
  
      document.querySelectorAll('.answer').forEach((b, n) => {
        b.disabled = true;
        if (n === correctIdx) b.classList.add('correct');
        else if (n === i) b.classList.add('wrong');
        else b.classList.add('dim');
      });
      $('score').textContent = score;
  
      const t = $('fb-title');
      if (i === -1){ t.textContent = "Time's up!"; t.className = 'fb-title bad'; }
      else if (isCorrect){ t.textContent = `Correct! +${pts} points (${BASE_POINTS[q.d]} base + ${bonus} speed bonus)`; t.className = 'fb-title good'; }
      else { t.textContent = 'Not quite.'; t.className = 'fb-title bad'; }
      $('fb-text').textContent = q.e;
      $('btn-next').textContent = idx === quiz.length - 1 ? 'See results' : 'Next question';
      $('feedback').classList.remove('hidden');
      $('btn-next').focus({ preventScroll: true });
      $('feedback').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  
      isCorrect ? sfx.correct() : sfx.wrong();
      log.push({ q, chosen: i === -1 ? null : q.options[i].text, correct: q.options[correctIdx].text, isCorrect, pts });
    }
  
    function next(){
      if (!answered) return;
      if (idx < quiz.length - 1){ idx++; showQuestion(); } else showResults();
    }
  
    /* ---------- Results ---------- */
    function rating(p){
      if (p >= 90) return ['Grand Historian', 'Remarkable. Few know the past as well as you do.'];
      if (p >= 75) return ['Royal Scholar', 'Excellent command of the centuries.'];
      if (p >= 55) return ['Seasoned Chronicler', 'A solid grasp of history, with a few gaps to fill.'];
      if (p >= 35) return ['Apprentice Scribe', 'A decent start. Read the explanations below and try again.'];
      return ['Curious Traveller', 'Every historian began here. Review the answers and play again.'];
    }
    function showResults(){
      $('progress-bar').style.width = '100%';
      const right = log.filter(l => l.isCorrect).length, pct = Math.round(right / quiz.length * 100), [title, msg] = rating(pct);
      $('r-pct').textContent = pct + '%'; $('r-correct').textContent = `${right}/${quiz.length} correct`;
      $('r-rating').textContent = title; $('r-msg').textContent = msg; $('r-score').textContent = score;
      document.querySelector('.ring').style.setProperty('--p', pct);
      $('save-msg').textContent = ''; $('player-name').value = store.get('chronicles_lastname_v1', '');
      $('save-form').querySelector('button').disabled = false;
  
      $('review').innerHTML = log.map((l, n) => `
        <div class="review-item ${l.isCorrect ? 'ok' : 'no'}">
          <p class="q">${n + 1}. ${esc(l.q.q)} <small>(${esc(l.q.c)}, ${l.q.d})</small></p>
          <p>Your answer: <span class="${l.isCorrect ? 'good' : 'bad'}">${l.chosen ? esc(l.chosen) : 'No answer (time ran out)'}</span></p>
          ${l.isCorrect ? '' : `<p>Correct answer: <span class="good">${esc(l.correct)}</span></p>`}
          <p>${esc(l.q.e)}</p>
        </div>`).join('');
      showScreen('results'); sfx.fanfare();
    }
  
    /* ---------- Leaderboard (localStorage) ---------- */
    const getBoard = () => { const b = store.get(LB_KEY, []); return Array.isArray(b) ? b : []; };
    function saveScore(name){
      const right = log.filter(l => l.isCorrect).length;
      const board = getBoard(); board.push({ name, score, right, total: quiz.length, date: new Date().toLocaleDateString() });
      board.sort((a, b) => b.score - a.score); board.length = Math.min(board.length, 10);
      return store.set(LB_KEY, board);
    }
    function renderBoard(){
      const b = getBoard();
      $('board-list').innerHTML = b.length
        ? b.map(r => `<li><span class="nm">${esc(r.name)}</span><span class="dt">${esc(r.date)}</span><span class="sc">${r.score} pts</span></li>`).join('')
        : '<li class="empty">No scores yet. Finish a quiz to be the first.</li>';
    }
    function openBoard(){ renderBoard(); $('modal').classList.remove('hidden'); $('btn-close').focus(); }
    function closeBoard(){ $('modal').classList.add('hidden'); }
  
    /* ---------- Event wiring ---------- */
    $('btn-start').addEventListener('click', () => { sfx.click(); startQuiz(); });
    $('btn-next').addEventListener('click', () => { sfx.click(); next(); });
    $('btn-restart').addEventListener('click', () => { sfx.click(); startQuiz(); });
    ['btn-board','btn-board2','btn-board3'].forEach(id => $(id).addEventListener('click', openBoard));
    $('btn-close').addEventListener('click', closeBoard);
    $('modal').addEventListener('click', e => { if (e.target === $('modal')) closeBoard(); });
    $('btn-clear').addEventListener('click', () => { if (confirm('Delete all saved scores?')) { store.set(LB_KEY, []); renderBoard(); } });
    $('btn-mute').addEventListener('click', () => { muted = !muted; store.set(MUTE_KEY, muted); renderMute(); sfx.click(); });
  
    $('save-form').addEventListener('submit', e => {
      e.preventDefault();
      if (scoreSaved) return;
      const name = $('player-name').value.trim();
      if (!name) return;
      store.set('chronicles_lastname_v1', name);
      const ok = saveScore(name); scoreSaved = true;
      $('save-form').querySelector('button').disabled = true;
      $('save-msg').textContent = ok ? 'Score saved to the leaderboard.' : 'Could not save: your browser blocked local storage.';
      if (ok) openBoard();
    });
  
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape') closeBoard();
      if (!screens.quiz.classList.contains('active') || !$('modal').classList.contains('hidden')) return;
      const k = e.key.toLowerCase(), map = { a:0, b:1, c:2, d:3, '1':0, '2':1, '3':2, '4':3 };
      if (k in map && !answered) choose(map[k]);
      else if (k === 'enter' && answered && document.activeElement !== $('btn-next')) next();
    });
  
    renderMute();
  })();