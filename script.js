(function(){
  // Theme toggle
  var root = document.documentElement;
  var themeBtn = document.getElementById('themeBtn');
  var themeIcon = document.getElementById('themeIcon');
  var savedTheme = null;
  try { savedTheme = localStorage.getItem('ondo-theme'); } catch(e){}
  if(savedTheme === 'light' || savedTheme === 'dark'){
    root.setAttribute('data-theme', savedTheme);
  }
  function syncThemeIcon(){
    var isLight = root.getAttribute('data-theme') === 'light';
    themeIcon.innerHTML = isLight
      ? '<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>'
      : '<circle cx="12" cy="12" r="5"/><path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/>';
  }
  syncThemeIcon();
  themeBtn.addEventListener('click', function(){
    var next = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
    root.setAttribute('data-theme', next);
    try { localStorage.setItem('ondo-theme', next); } catch(e){}
    syncThemeIcon();
  });

  // Hero interactive wave tempo toggle
  var heroMark = document.getElementById('heroMark');
  var markHint = document.getElementById('markHint');
  var boosted = false;
  function toggleBoost(){
    boosted = !boosted;
    heroMark.classList.toggle('boosted', boosted);
    markHint.textContent = boosted ? 'Click wave to toggle tempo · 1.8×' : 'Click wave to toggle tempo · 1.0×';
  }
  heroMark.addEventListener('click', toggleBoost);
  heroMark.addEventListener('keydown', function(e){
    if(e.key === 'Enter' || e.key === ' '){ e.preventDefault(); toggleBoost(); }
  });

  // Interactive Player Preview
  var tracks = [
    {title:'Midnight Harmonics', artist:'Ondo Sessions · YouTube Stream', codec:'OPUS · 251 · Stream', dur:'03:52', sec:232},
    {title:'Rust & Resonance', artist:'Ondo Acoustic · Native Mix', codec:'AAC · 256 kbps', dur:'04:18', sec:258},
    {title:'Coral Frequency', artist:'Ondo Wave Lab', codec:'OPUS · 160 kbps', dur:'02:47', sec:167},
    {title:'Onda (Outro)', artist:'Ondo Sessions · Live', codec:'OPUS · 251 · Stream', dur:'03:11', sec:191}
  ];
  var barHeights = [26,44,68,38,82,58,34,74,90,48,62,86,42,30,66,78,52,36,88,64,46,72,38,56,84,42,60,34,70,48,32,54];
  var waveBarsEl = document.getElementById('waveBars');
  var playerCard = document.getElementById('playerCard');
  var playBtn = document.getElementById('playBtn');
  var playIcon = document.getElementById('playIcon');
  var prevBtn = document.getElementById('prevBtn');
  var nextBtn = document.getElementById('nextBtn');
  var trackTitle = document.getElementById('trackTitle');
  var trackArtist = document.getElementById('trackArtist');
  var codecBadge = document.getElementById('codecBadge');
  var timeReadout = document.getElementById('timeReadout');
  var queueRows = document.querySelectorAll('.queue-row');

  var activeIdx = 0;
  var progress = 0.36;
  var playing = false;
  var timer = null;

  barHeights.forEach(function(h, i){
    var b = document.createElement('div');
    b.className = 'wave-bar';
    b.style.height = h + '%';
    b.style.animationDelay = (i * 0.04) + 's';
    waveBarsEl.appendChild(b);
  });

  function fmtTime(s){
    s = Math.max(0, Math.floor(s));
    var m = Math.floor(s / 60);
    var r = s % 60;
    return (m < 10 ? '0' : '') + m + ':' + (r < 10 ? '0' : '') + r;
  }

  function renderPlayer(){
    var t = tracks[activeIdx];
    trackTitle.textContent = t.title;
    trackArtist.textContent = t.artist;
    codecBadge.textContent = t.codec;
    timeReadout.textContent = fmtTime(t.sec * progress) + ' / ' + t.dur;

    var bars = waveBarsEl.children;
    var cut = Math.floor(progress * bars.length);
    for(var i = 0; i < bars.length; i++){
      bars[i].classList.toggle('played', i <= cut);
    }
    waveBarsEl.setAttribute('aria-valuenow', Math.round(progress * 100));

    queueRows.forEach(function(row, idx){
      row.classList.toggle('active', idx === activeIdx);
    });
  }

  function setPlaying(state){
    playing = state;
    playerCard.classList.toggle('playing', playing);
    playIcon.innerHTML = playing
      ? '<path d="M6 5h4v14H6zm8 0h4v14h-4z"/>'
      : '<path d="M8 5v14l11-7z"/>';
    if(timer) clearInterval(timer);
    if(playing){
      timer = setInterval(function(){
        progress += 1 / tracks[activeIdx].sec;
        if(progress >= 1){
          activeIdx = (activeIdx + 1) % tracks.length;
          progress = 0;
        }
        renderPlayer();
      }, 1000);
    }
  }

  playBtn.addEventListener('click', function(){ setPlaying(!playing); });
  prevBtn.addEventListener('click', function(){
    activeIdx = (activeIdx - 1 + tracks.length) % tracks.length;
    progress = 0;
    renderPlayer();
  });
  nextBtn.addEventListener('click', function(){
    activeIdx = (activeIdx + 1) % tracks.length;
    progress = 0;
    renderPlayer();
  });

  waveBarsEl.addEventListener('click', function(e){
    var rect = waveBarsEl.getBoundingClientRect();
    progress = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
    renderPlayer();
  });

  queueRows.forEach(function(row){
    row.addEventListener('click', function(){
      activeIdx = parseInt(row.getAttribute('data-idx'), 10);
      progress = 0;
      renderPlayer();
      setPlaying(true);
    });
  });

  renderPlayer();

  // Scroll Reveal
  var reveals = document.querySelectorAll('.reveal');
  if('IntersectionObserver' in window){
    var io = new IntersectionObserver(function(entries){
      entries.forEach(function(entry){
        if(entry.isIntersecting){
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    }, {threshold:0.12});
    reveals.forEach(function(el){ io.observe(el); });
  } else {
    reveals.forEach(function(el){ el.classList.add('in'); });
  }

  // Waitlist Submission
  var f = document.getElementById('f'),
      email = document.getElementById('email'),
      btn = document.getElementById('btn'),
      msg = document.getElementById('msg');

  function say(t, c){
    msg.textContent = t;
    msg.className = 'msg' + (c ? ' ' + c : '');
  }

  var dbp = null;
  function getDb(){
    if(!dbp) dbp = (window.claude && window.claude.use)
      ? window.claude.use('db').catch(function(){ return null; })
      : Promise.resolve(null);
    return dbp;
  }

  f.addEventListener('submit', async function(e){
    e.preventDefault();
    var v = email.value.trim().toLowerCase();
    if(!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)){
      say('Enter a valid email address, like you@example.com.', 'err');
      email.focus();
      return;
    }
    btn.disabled = true;
    say('Adding you…');
    try{
      var db = await getDb();
      if(!db){
        say('Sign-ups are not available in this local preview. Open inside claude.ai to submit.', 'err');
        btn.disabled = false;
        return;
      }
      var user = await window.claude.use('user');
      var id = await user.id();
      await db.collection('waitlist').doc(id).set({email:v, joinedAt:new Date().toISOString()});
      f.reset();
      say('You’re on the list. We’ll email you the day Ondo launches.', 'ok');
    }catch(err){
      say('We couldn’t save your email. Check your connection and try again.', 'err');
    }
    btn.disabled = false;
  });
})();