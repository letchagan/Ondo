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

  // Hero interactive wave tempo + ASCII Motion mode
  var heroMark = document.getElementById('heroMark');
  var markHint = document.getElementById('markHint');
  var asciiMarkEl = document.getElementById('asciiMark');
  var asciiRampLabel = document.getElementById('asciiRampLabel');
  var modeBtns = document.querySelectorAll('.mode-btn');
  var reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var boosted = false;
  var markMode = 'ascii';
  var hoverX = 0;
  var hoverY = 0;
  var hoveringMark = false;

  var RAMP_CONFIG = {
    ascii:   { label: '.:-=+*#%@', chars: ' .:-=+*#%@' },
    braille: { label: '⠀⠄⠆⠖⠶⠷⠿⣿', chars: ' ⠀⠄⠆⠖⠶⠷⠿⣿' },
    blocks:  { label: ' ░▒▓█',     chars: ' ░▒▓█' }
  };

  function updateHint(){
    markHint.textContent = boosted ? 'Click wave · 1.8×' : 'Click wave · 1.0×';
  }
  function toggleBoost(){
    boosted = !boosted;
    heroMark.classList.toggle('boosted', boosted);
    updateHint();
  }
  heroMark.addEventListener('click', toggleBoost);
  heroMark.addEventListener('keydown', function(e){
    if(e.key === 'Enter' || e.key === ' '){ e.preventDefault(); toggleBoost(); }
  });
  heroMark.addEventListener('mousemove', function(e){
    var r = heroMark.getBoundingClientRect();
    hoverX = ((e.clientX - r.left) / r.width) * 2 - 1;
    hoverY = ((e.clientY - r.top) / r.height) * 2 - 1;
    hoveringMark = true;
  });
  heroMark.addEventListener('mouseleave', function(){ hoveringMark = false; });

  modeBtns.forEach(function(btn){
    btn.addEventListener('click', function(){
      markMode = btn.getAttribute('data-mark-mode');
      modeBtns.forEach(function(b){
        var on = b === btn;
        b.classList.toggle('active', on);
        b.setAttribute('aria-selected', on ? 'true' : 'false');
      });
      heroMark.classList.toggle('ascii-active', markMode !== 'svg');
      if(RAMP_CONFIG[markMode]){
        asciiRampLabel.textContent = RAMP_CONFIG[markMode].label;
      }
      renderAsciiHero(phase);
    });
  });

  function pickGlyph(ramp, v){
    var idx = Math.max(0, Math.min(ramp.length - 1, Math.floor(v * (ramp.length - 1))));
    return ramp.charAt(idx);
  }

  function renderAsciiHero(t){
    if(!asciiMarkEl || markMode === 'svg') return;
    var cfg = RAMP_CONFIG[markMode] || RAMP_CONFIG.ascii;
    var ramp = cfg.chars;
    var cols = 37;
    var rows = 21;
    var out = '';
    for(var y = 0; y < rows; y++){
      var ny = (y / (rows - 1)) * 2 - 1;
      for(var x = 0; x < cols; x++){
        var nx = ((x / (cols - 1)) * 2 - 1);
        var dist = Math.sqrt(nx * nx + ny * ny);
        var ch = ' ';
        var cls = '';

        // Outer ring
        if(dist > 0.77 && dist < 0.92){
          var ringIntensity = 1 - Math.abs(dist - 0.845) / 0.085;
          ch = pickGlyph(ramp, 0.45 + ringIntensity * 0.55);
          cls = 'a-ring';
        } else if(dist <= 0.77){
          // Primary & echo traveling waves inside circle
          var ripple = hoveringMark ? Math.sin((nx - hoverX) * 6 - t * 2) * 0.06 : 0;
          var waveY = Math.sin(nx * 3.8 - t) * 0.34 + ripple;
          var echoY = Math.sin(nx * 3.1 + t * 0.72) * 0.24;
          var dWave = Math.abs(ny - waveY);
          var dEcho = Math.abs(ny - echoY);

          if(dWave < 0.14){
            var wVal = 1 - dWave / 0.14;
            ch = pickGlyph(ramp, 0.5 + wVal * 0.5);
            cls = 'a-wave';
          } else if(dEcho < 0.1){
            var eVal = 1 - dEcho / 0.1;
            ch = pickGlyph(ramp, 0.25 + eVal * 0.45);
            cls = 'a-echo';
          } else {
            var field = (Math.sin(nx * 5 + ny * 4 - t * 0.5) + 1) * 0.5;
            if(field > 0.74){
              ch = ramp.charAt(1);
              cls = 'a-dim';
            }
          }
        } else if(dist > 0.95 && dist < 1.03){
          var ang = Math.atan2(ny, nx) + t * 0.18;
          if(Math.sin(ang * 14) > 0.68){
            ch = ramp.charAt(1);
            cls = 'a-dim';
          }
        }

        if(cls){
          out += '<span class="' + cls + '">' + ch + '</span>';
        } else {
          out += ch;
        }
      }
      if(y < rows - 1) out += '\n';
    }
    asciiMarkEl.innerHTML = out;
  }

  // Name origin static ASCII specimen
  var specimenEl = document.getElementById('asciiSpecimen');
  if(specimenEl){
    var sCols = 29, sRows = 16, sOut = '';
    var sRamp = ' .:-=+*#%@';
    for(var sy = 0; sy < sRows; sy++){
      var sny = (sy / (sRows - 1)) * 2 - 1;
      for(var sx = 0; sx < sCols; sx++){
        var snx = (sx / (sCols - 1)) * 2 - 1;
        var sd = Math.sqrt(snx * snx + sny * sny);
        var sch = ' ', scls = '';
        if(sd > 0.79 && sd < 0.93){
          var ringFalloff = 1 - Math.abs(sd - 0.86) / 0.08;
          sch = pickGlyph(sRamp, 0.45 + ringFalloff * 0.45);
          scls = 's-ring';
        } else if(sd <= 0.79){
          var sw = Math.sin(snx * 3.8) * 0.34;
          var sdw = Math.abs(sny - sw);
          if(sdw < 0.15){
            sch = pickGlyph(sRamp, 0.5 + (1 - sdw / 0.15) * 0.5);
            scls = 's-wave';
          } else if((sx + sy) % 5 === 0){
            sch = '·';
          }
        }
        sOut += scls ? '<span class="' + scls + '">' + sch + '</span>' : sch;
      }
      if(sy < sRows - 1) sOut += '\n';
    }
    specimenEl.innerHTML = sOut;
  }

  var phase = 0.6;
  renderAsciiHero(phase);

  // Interactive Player Preview
  var tracks = [
    {title:'Midnight Harmonics', artist:'Ondo Sessions', codec:'Synced lyrics', dur:'03:52', sec:232},
    {title:'Rust & Resonance', artist:'Ondo Acoustic', codec:'Liked', dur:'04:18', sec:258},
    {title:'Coral Frequency', artist:'Ondo Wave Lab', codec:'Synced lyrics', dur:'02:47', sec:167},
    {title:'Onda (Outro)', artist:'Ondo Sessions', codec:'From your playlist', dur:'03:11', sec:191}
  ];
  var barHeights = [26,44,68,38,82,58,34,74,90,48,62,86,42,30,66,78,52,36,88,64,46,72,38,56,84,42,60,34,70,48,32,54];
  var waveBarsEl = document.getElementById('waveBars');
  var vizToggle = document.getElementById('vizToggle');
  var asciiAlbumEl = document.getElementById('asciiAlbum');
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
  var asciiEqMode = true;
  var timer = null;
  var eqPhase = 0;

  barHeights.forEach(function(h, i){
    var b = document.createElement('div');
    b.className = 'wave-bar';
    b.style.height = h + '%';
    b.style.animationDelay = (i * 0.04) + 's';
    waveBarsEl.appendChild(b);
  });

  function renderAsciiBars(t){
    var bars = waveBarsEl.children;
    var levels = [' ', '▁', '▂', '▃', '▄', '▅', '▆', '▇', '█'];
    var cut = Math.floor(progress * bars.length);
    for(var i = 0; i < bars.length; i++){
      var b = bars[i];
      b.classList.toggle('played', i <= cut);
      if(asciiEqMode){
        var base = barHeights[i] / 100;
        var mod = playing ? (Math.sin(t * 3.4 + i * 0.48) * 0.24) : 0;
        var v = Math.max(0.12, Math.min(1, base + mod));
        var topIdx = Math.round(v * 8);
        var midIdx = Math.min(8, Math.max(2, Math.round(v * 8)));
        b.textContent = levels[topIdx] + '\n' + levels[midIdx] + '\n' + (v > 0.45 ? '▓' : '▒');
      } else {
        b.textContent = '';
      }
    }
  }

  function renderAsciiAlbum(t){
    if(!asciiAlbumEl) return;
    var ramp = ' .:-=+*#%@';
    var cols = 10, rows = 6, out = '';
    for(var y = 0; y < rows; y++){
      var ny = (y / (rows - 1)) * 2 - 1;
      for(var x = 0; x < cols; x++){
        var nx = (x / (cols - 1)) * 2 - 1;
        var v = 0;
        if(activeIdx === 0){
          v = 1 - Math.min(1, Math.abs(ny - Math.sin(nx * 3 - t * 2) * 0.55) * 1.8);
        } else if(activeIdx === 1){
          var d = Math.sqrt(nx * nx + ny * ny);
          v = (Math.sin(d * 8 - t * 3) + 1) * 0.5;
        } else if(activeIdx === 2){
          v = (Math.sin(nx * 4 + t * 2) * Math.cos(ny * 4 - t * 1.5) + 1) * 0.5;
        } else {
          var ang = Math.atan2(ny, nx) + t * 2;
          v = (Math.sin(ang * 2) + 1) * 0.5;
        }
        out += pickGlyph(ramp, v);
      }
      if(y < rows - 1) out += '\n';
    }
    asciiAlbumEl.textContent = out;
  }

  if(vizToggle){
    vizToggle.addEventListener('click', function(){
      asciiEqMode = !asciiEqMode;
      vizToggle.classList.toggle('active', asciiEqMode);
      vizToggle.setAttribute('aria-pressed', asciiEqMode ? 'true' : 'false');
      waveBarsEl.classList.toggle('ascii-eq', asciiEqMode);
      renderAsciiBars(eqPhase);
    });
  }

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
    renderAsciiBars(eqPhase);
    renderAsciiAlbum(eqPhase);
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

  if(!reducedMotion){
    var lastFrame = 0;
    function tick(now){
      if(now - lastFrame >= 45){
        var dt = Math.min(0.1, (now - lastFrame) / 1000 || 0.045);
        lastFrame = now;
        phase += dt * (boosted ? 3.8 : 2.1);
        renderAsciiHero(phase);
        if(playing){
          eqPhase += dt * 1.9;
          renderAsciiBars(eqPhase);
          renderAsciiAlbum(eqPhase);
        }
      }
      requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }
      }, 1000);
    }
  }

  playBtn.addEventListener('click', function(){ setPlaying(!playing); });
  prevBtn.addEventListener('click', function(){
    activeIdx = (activeIdx - 1 + tracks.length) % tracks.length;
    progress = 0;
    renderPlayer();

  if(!reducedMotion){
    var lastFrame = 0;
    function tick(now){
      if(now - lastFrame >= 45){
        var dt = Math.min(0.1, (now - lastFrame) / 1000 || 0.045);
        lastFrame = now;
        phase += dt * (boosted ? 3.8 : 2.1);
        renderAsciiHero(phase);
        if(playing){
          eqPhase += dt * 1.9;
          renderAsciiBars(eqPhase);
          renderAsciiAlbum(eqPhase);
        }
      }
      requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }
  });
  nextBtn.addEventListener('click', function(){
    activeIdx = (activeIdx + 1) % tracks.length;
    progress = 0;
    renderPlayer();

  if(!reducedMotion){
    var lastFrame = 0;
    function tick(now){
      if(now - lastFrame >= 45){
        var dt = Math.min(0.1, (now - lastFrame) / 1000 || 0.045);
        lastFrame = now;
        phase += dt * (boosted ? 3.8 : 2.1);
        renderAsciiHero(phase);
        if(playing){
          eqPhase += dt * 1.9;
          renderAsciiBars(eqPhase);
          renderAsciiAlbum(eqPhase);
        }
      }
      requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }
  });

  waveBarsEl.addEventListener('click', function(e){
    var rect = waveBarsEl.getBoundingClientRect();
    progress = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
    renderPlayer();

  if(!reducedMotion){
    var lastFrame = 0;
    function tick(now){
      if(now - lastFrame >= 45){
        var dt = Math.min(0.1, (now - lastFrame) / 1000 || 0.045);
        lastFrame = now;
        phase += dt * (boosted ? 3.8 : 2.1);
        renderAsciiHero(phase);
        if(playing){
          eqPhase += dt * 1.9;
          renderAsciiBars(eqPhase);
          renderAsciiAlbum(eqPhase);
        }
      }
      requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }
  });

  queueRows.forEach(function(row){
    row.addEventListener('click', function(){
      activeIdx = parseInt(row.getAttribute('data-idx'), 10);
      progress = 0;
      renderPlayer();

  if(!reducedMotion){
    var lastFrame = 0;
    function tick(now){
      if(now - lastFrame >= 45){
        var dt = Math.min(0.1, (now - lastFrame) / 1000 || 0.045);
        lastFrame = now;
        phase += dt * (boosted ? 3.8 : 2.1);
        renderAsciiHero(phase);
        if(playing){
          eqPhase += dt * 1.9;
          renderAsciiBars(eqPhase);
          renderAsciiAlbum(eqPhase);
        }
      }
      requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }
      setPlaying(true);
    });
  });

  renderPlayer();

  if(!reducedMotion){
    var lastFrame = 0;
    function tick(now){
      if(now - lastFrame >= 45){
        var dt = Math.min(0.1, (now - lastFrame) / 1000 || 0.045);
        lastFrame = now;
        phase += dt * (boosted ? 3.8 : 2.1);
        renderAsciiHero(phase);
        if(playing){
          eqPhase += dt * 1.9;
          renderAsciiBars(eqPhase);
          renderAsciiAlbum(eqPhase);
        }
      }
      requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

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

  // Download buttons: put the visitor's OS first
  var ua = (navigator.userAgent || '').toLowerCase();
  var isAndroid = ua.indexOf('android') !== -1;
  var isIOS = /iphone|ipad|ipod/.test(ua) || (ua.indexOf('macintosh') !== -1 && navigator.maxTouchPoints > 1);
  var isLinux = ua.indexOf('linux') !== -1 && !isAndroid;
  var first = isAndroid ? 'android' : isIOS ? 'ios' : isLinux ? 'linux' : null;
  if(first){
    document.querySelectorAll('[data-download]').forEach(function(row){
      var pick = row.querySelector('[data-os="' + first + '"]');
      if(!pick) return;
      if(first !== 'ios'){
        var prim = row.querySelector('.btn-primary');
        if(prim && prim !== pick) prim.classList.replace('btn-primary', 'btn-secondary');
        pick.classList.replace('btn-secondary', 'btn-primary');
      }
      row.insertBefore(pick, row.firstElementChild);
    });
  }

  // Lyrics demo: original script / Tanglish
  var lyricLines = document.querySelectorAll('#lyricLines li');
  var segBtns = document.querySelectorAll('.seg-btn');
  segBtns.forEach(function(b){
    b.addEventListener('click', function(){
      var script = b.getAttribute('data-script');
      segBtns.forEach(function(o){
        var on = o === b;
        o.classList.toggle('active', on);
        o.setAttribute('aria-selected', on ? 'true' : 'false');
      });
      lyricLines.forEach(function(li){
        li.textContent = li.getAttribute(script === 'roman' ? 'data-roman' : 'data-original');
      });
    });
  });

  // Step the highlighted lyric line, like the app does
  var lyricIdx = 1;
  if(lyricLines.length && !window.matchMedia('(prefers-reduced-motion: reduce)').matches){
    setInterval(function(){
      lyricIdx = (lyricIdx + 1) % lyricLines.length;
      lyricLines.forEach(function(li, i){ li.classList.toggle('active', i === lyricIdx); });
    }, 2600);
  }
})();
