// ═══════════════════════════════════════════════════════════════
//  نووری دڵ — app.js
//  Main Application Logic
// ═══════════════════════════════════════════════════════════════

// ── Theme ──────────────────────────────────────────────────────
let isDark = localStorage.getItem('theme') === 'dark';
let isSoothe = false;

function applyTheme() {
    document.body.classList.toggle('dark-mode', isDark);
    document.body.classList.toggle('light-mode', !isDark);
    document.getElementById('themeBtn').textContent = isDark ? '☀️' : '🌙';
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
}
function toggleTheme() { isDark = !isDark; applyTheme(); }
function toggleSoothe() {
    isSoothe = !isSoothe;
    document.body.classList.toggle('soothe-mode', isSoothe);
    document.getElementById('soothBtn').classList.toggle('active', isSoothe);
    if (isSoothe) {
        const a = document.getElementById('soothAudio');
        a.volume = 0.25;
        a.play().catch(() => { });
    } else {
        document.getElementById('soothAudio').pause();
    }
}
applyTheme();

// ── Menu ───────────────────────────────────────────────────────
function toggleMenu() {
    const m = document.getElementById('sideMenu');
    const o = document.getElementById('menuOverlay');
    const open = m.classList.contains('hidden');
    m.classList.toggle('hidden', !open);
    o.classList.toggle('hidden', !open);
    document.getElementById('menuBtn').classList.toggle('active', open);
}

// ── Section Navigation ─────────────────────────────────────────
function showSection(name) {
    // hide hero and cards
    document.getElementById('heroSection').style.display = 'none';
    document.getElementById('cardsGrid').style.display = 'none';
    document.getElementById('prayerTimes').style.display = 'none';
    document.querySelector('.tasbeeh-section').style.display = 'none';
    document.querySelector('footer').style.display = 'none';

    const mc = document.getElementById('mainContent');
    mc.classList.remove('hidden');

    const sc = document.getElementById('sectionContent');
    sc.innerHTML = '';
    sc.className = 'section-animate';

    // close menu if open
    if (!document.getElementById('sideMenu').classList.contains('hidden')) toggleMenu();

    switch (name) {
        case 'quran': renderQuran(sc); break;
        case 'zikr': renderZikr(sc); break;
        case 'dua': renderDua(sc); break;
        case 'stories': renderStories(sc); break;
        case 'names': renderNames(sc); break;
        case 'reciters': renderReciters(sc); break;
        case 'prayers': renderProphetDuas(sc); break;
    }
}

function goHome() {
    document.getElementById('heroSection').style.display = '';
    document.getElementById('cardsGrid').style.display = '';
    document.getElementById('prayerTimes').style.display = '';
    document.querySelector('.tasbeeh-section').style.display = '';
    document.querySelector('footer').style.display = '';
    document.getElementById('mainContent').classList.add('hidden');
}

// ── Section Renderers ──────────────────────────────────────────

function sectionHeader(icon, title, subtitle) {
    return `
    <h2 class="section-title">${icon} ${title}</h2>
    ${subtitle ? `<p class="section-sub">${subtitle}</p>` : ''}
    <div class="section-divider"></div>
  `;
}

// QURAN
function renderQuran(sc) {
    sc.innerHTML = sectionHeader('📖', 'قورئانی پیرۆز', 'سورەت، ئایەت و تەفسیر بە کوردی') +
        `<div class="surah-list" id="surahList"></div>
     <div id="ayahArea"></div>`;
    const list = sc.querySelector('#surahList');
    quranSurahs.forEach(s => {
        const item = document.createElement('div');
        item.className = 'surah-item';
        item.innerHTML = `
      <div class="surah-num">${s.num}</div>
      <div class="surah-info">
        <h4>سورەتی ${s.kurdish}</h4>
        <span>${s.verses} ئایەت — ${s.type}</span>
      </div>
      <div class="surah-arabic">${s.name}</div>
    `;
        item.onclick = () => renderSurahAyahs(s, sc.querySelector('#ayahArea'), list);
        list.appendChild(item);
    });
}

function renderSurahAyahs(surah, area, listEl) {
    listEl.style.display = 'none';
    const ayahs = sampleAyahs[surah.num];
    let html = `
    <button class="back-btn" style="margin-bottom:16px" onclick="this.closest('#surahArea').remove(); document.getElementById('surahList').style.display=''">← گەڕانەوە بۆ سورەتەکان</button>
    <h3 style="font-family:var(--font-arabic);font-size:1.5rem;color:var(--gold);text-align:center;margin-bottom:20px">
      ﴿ ${surah.name} ﴾ — ${surah.kurdish}
    </h3>
  `;
    if (ayahs) {
        html += '<div class="surah-list">';
        ayahs.forEach(a => {
            html += `
        <div class="ayah-display">
          <div class="ayah-num-badge">${a.num}</div>
          <div class="ayah-arabic">${a.arabic}</div>
          <div class="ayah-kurdish">${a.kurdish}</div>
          ${a.tafseer ? `<div class="ayah-tafseer">📝 ${a.tafseer}</div>` : ''}
        </div>`;
        });
        html += '</div>';
    } else {
        html += `
      <div class="dua-card" style="text-align:center">
        <p style="font-family:var(--font-arabic);font-size:1.1rem;color:var(--text2);line-height:2">
          بۆ بینینی هەموو ئایەتەکانی ئەم سورەتە، تکایە ئایەتەکان بار بکە لە <br>
          <a href="https://quran.com/ku" target="_blank" style="color:var(--gold)">quran.com/ku</a> یان 
          <a href="https://tanzil.net" target="_blank" style="color:var(--gold)">tanzil.net</a>
        </p>
      </div>`;
    }
    area.innerHTML = `<div id="surahArea">${html}</div>`;
}

// ZIKR
function renderZikr(sc) {
    sc.innerHTML = sectionHeader('📿', 'زیکر و وردی', 'زیکری بامداد و ئێواران بە کوردی');
    const tabs = document.createElement('div');
    tabs.style = 'display:flex;gap:10px;margin-bottom:20px;justify-content:center;';
    tabs.innerHTML = `
    <button class="tasbtn" id="morningTab" onclick="filterZikr('morning')">🌅 بامداد</button>
    <button class="tasbtn secondary" id="eveningTab" onclick="filterZikr('evening')">🌇 ئێواران</button>`;
    sc.appendChild(tabs);
    const list = document.createElement('div');
    list.className = 'dua-list';
    list.id = 'zikrList';
    sc.appendChild(list);
    renderZikrList([...azkarMorning, ...azkarEvening], list);
}

function filterZikr(time) {
    const items = time === 'morning' ? azkarMorning : azkarEvening;
    renderZikrList(items, document.getElementById('zikrList'));
    document.getElementById('morningTab').className = time === 'morning' ? 'tasbtn' : 'tasbtn secondary';
    document.getElementById('eveningTab').className = time === 'evening' ? 'tasbtn' : 'tasbtn secondary';
}

function renderZikrList(items, container) {
    container.innerHTML = '';
    items.forEach(z => {
        const card = document.createElement('div');
        card.className = 'dua-card';
        card.innerHTML = `
      <div class="dua-title">${z.title} <span style="float:left;font-size:0.8rem;color:var(--text3)">× ${z.count}</span></div>
      <div class="dua-arabic">${z.arabic}</div>
      <div class="dua-kurdish">${z.kurdish}</div>
      <div class="dua-source">📚 ${z.source}</div>`;
        container.appendChild(card);
    });
}

// DUAS
function renderDua(sc) {
    sc.innerHTML = sectionHeader('🤲', 'دوعاکان', 'دوعای پێغەمبەر ﷺ و دوعای پێغەمبەران بە کوردی');
    const list = document.createElement('div');
    list.className = 'dua-list';
    prophetDuas.forEach(d => {
        const card = document.createElement('div');
        card.className = 'dua-card';
        card.innerHTML = `
      <div class="dua-title">${d.title}</div>
      <div class="dua-arabic">${d.arabic}</div>
      <div class="dua-kurdish">${d.kurdish}</div>
      <div class="dua-source">📚 ${d.source}</div>`;
        list.appendChild(card);
    });
    sc.appendChild(list);
}

// PROPHET DUAS
function renderProphetDuas(sc) {
    sc.innerHTML = sectionHeader('💫', 'دوعای پێغەمبەر ﷺ', 'بچووکترین و گرنگترین دوعاکان');
    const list = document.createElement('div');
    list.className = 'dua-list';
    prophetDuas.forEach(d => {
        const card = document.createElement('div');
        card.className = 'dua-card';
        card.innerHTML = `
      <div class="dua-title">🕌 ${d.prophet}</div>
      <div class="dua-arabic">${d.arabic}</div>
      <div class="dua-kurdish">${d.kurdish}</div>
      <div class="dua-source">📚 ${d.source}</div>`;
        list.appendChild(card);
    });
    sc.appendChild(list);
}

// STORIES
function renderStories(sc) {
    sc.innerHTML = sectionHeader('🕌', 'چیرۆکی پێغەمبەران', 'چیرۆکی پیرۆز بە کوردی');
    prophetStories.forEach(s => {
        const card = document.createElement('div');
        card.className = 'story-card';
        card.innerHTML = `
      <div class="story-title">${s.icon} ${s.name}</div>
      <div class="story-body">${s.story}</div>
      <div class="dua-source" style="margin-top:12px">📚 ${s.ref}</div>`;
        sc.appendChild(card);
    });
}

// NAMES
function renderNames(sc) {
    sc.innerHTML = sectionHeader('✨', '٩٩ ناوی خودای گەورە', 'هەموو ناوە جوانەکان بە کوردی');
    const grid = document.createElement('div');
    grid.className = 'names-grid';
    namesOfAllah.forEach(n => {
        const card = document.createElement('div');
        card.className = 'name-card';
        card.innerHTML = `
      <span class="name-arabic">${n.arabic}</span>
      <span class="name-kurdish">${n.kurdish}</span>
      <span class="name-num">${n.num} / 99</span>`;
        grid.appendChild(card);
    });
    sc.appendChild(grid);
}

// RECITERS
function renderReciters(sc) {
    sc.innerHTML = sectionHeader('🎙', 'دەنگی قاریان', 'دەنگی قوردستانی و جیهانی') +
        `<p style="text-align:center;color:var(--text3);font-family:var(--font-arabic);margin-bottom:24px;font-size:0.95rem">
    بۆ گوێدانە دەنگەکان کلیک بکە لەسەر بەستەرەکان
  </p>`;
    const grid = document.createElement('div');
    grid.className = 'reciter-grid';
    reciters.forEach(r => {
        const card = document.createElement('div');
        card.className = 'reciter-card';
        card.innerHTML = `
      <span class="reciter-icon">${r.icon}</span>
      <div class="reciter-name">${r.name}</div>
      <div class="reciter-info">${r.nameAr}<br>${r.origin}<br><em>${r.style}</em></div>
      <div class="reciter-links">
        <a class="rl-btn" href="${r.links.youtube}" target="_blank">▶ YouTube</a>
        <a class="rl-btn" href="${r.links.website}" target="_blank">🌐 تر</a>
      </div>`;
        grid.appendChild(card);
    });
    sc.appendChild(grid);
    // Add download guide
    sc.insertAdjacentHTML('beforeend', `
    <div class="dua-card" style="margin-top:24px">
      <div class="dua-title">📥 چۆن دابەزێنی دەنگی قوردانی قوردستان</div>
      <div class="dua-kurdish" style="line-height:2.2">
        ١. بڕۆ بۆ <strong>mp3quran.net</strong> — هەموو قاری بەدەستدەبێت<br>
        ٢. بۆ قاریانی کوردستان بڕۆ <strong>islamicaudio.net</strong><br>
        ٣. YouTube لێگەڕێ: «پیشاوەر قادر سورە» یان «ڕاد کورد تلاوەت»<br>
        ٤. وەبسایتی <strong>quran.com</strong> ئودیۆی هەموو سورەت هەیە
      </div>
    </div>`);
}

// ── Search ────────────────────────────────────────────────────
function doSearch() {
    const q = document.getElementById('searchInput').value.trim().toLowerCase();
    const res = document.getElementById('searchResults');
    if (!q) { res.classList.add('hidden'); return; }
    const hits = searchIndex.filter(item =>
        item.title.includes(q) || item.desc.includes(q) || item.title.toLowerCase().includes(q)
    ).slice(0, 8);
    if (!hits.length) {
        res.innerHTML = `<div class="search-result-item"><span class="sri-icon">😔</span><span class="sri-text"><strong>هیچ دەرئەنجامێک نەدۆزرایەوە</strong>وشەی تر بکارببە</span></div>`;
    } else {
        res.innerHTML = hits.map(h =>
            `<div class="search-result-item" onclick="showSection('${h.action}');closeSearch()">
         <span class="sri-icon">${h.icon}</span>
         <span class="sri-text"><strong>${h.title}</strong>${h.desc}</span>
       </div>`
        ).join('');
    }
    res.classList.remove('hidden');
}

function closeSearch() {
    document.getElementById('searchResults').classList.add('hidden');
    document.getElementById('searchInput').value = '';
}

document.getElementById('searchInput').addEventListener('input', doSearch);
document.addEventListener('click', e => {
    if (!e.target.closest('.search-bar')) closeSearch();
});

// ── Tasbeeh Counter ───────────────────────────────────────────
let tasbeehNum = 0;
const GOAL = 33;

function countTasbeeh() {
    tasbeehNum++;
    const el = document.getElementById('tasbeehCount');
    el.textContent = tasbeehNum;
    el.classList.add('bump');
    setTimeout(() => el.classList.remove('bump'), 200);
    updateRing();
    if (tasbeehNum % GOAL === 0) {
        playBeep();
        el.style.color = 'var(--emerald)';
        setTimeout(() => el.style.color = 'var(--gold)', 1000);
    }
}

function resetTasbeeh() {
    tasbeehNum = 0;
    document.getElementById('tasbeehCount').textContent = '0';
    updateRing();
}

function changeTasbeeh(val) {
    document.getElementById('tasbeehText').textContent = val;
    resetTasbeeh();
}

function updateRing() {
    const pct = (tasbeehNum % GOAL) / GOAL;
    const circ = 2 * Math.PI * 40; // r=40
    document.getElementById('ringFill').setAttribute('stroke-dasharray',
        `${circ * pct} ${circ * (1 - pct)}`);
}

function playBeep() {
    try {
        const ctx = new (window.AudioContext || window.webkitAudioContext)();
        const o = ctx.createOscillator();
        const g = ctx.createGain();
        o.connect(g); g.connect(ctx.destination);
        o.frequency.value = 880;
        o.type = 'sine';
        g.gain.setValueAtTime(0.3, ctx.currentTime);
        g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.8);
        o.start(); o.stop(ctx.currentTime + 0.8);
    } catch (e) { }
}

// ── Prayer Times ──────────────────────────────────────────────
function fetchPrayerTimes() {
    if (!navigator.geolocation) return;
    navigator.geolocation.getCurrentPosition(pos => {
        const { latitude, longitude } = pos.coords;
        const today = new Date();
        const url = `https://api.aladhan.com/v1/timings/${today.getDate()}-${today.getMonth() + 1}-${today.getFullYear()}?latitude=${latitude}&longitude=${longitude}&method=3`;
        fetch(url)
            .then(r => r.json())
            .then(data => {
                if (data.data && data.data.timings) {
                    const t = data.data.timings;
                    document.getElementById('fajr').textContent = t.Fajr;
                    document.getElementById('dhuhr').textContent = t.Dhuhr;
                    document.getElementById('asr').textContent = t.Asr;
                    document.getElementById('maghrib').textContent = t.Maghrib;
                    document.getElementById('isha').textContent = t.Isha;
                    document.getElementById('ptNote').textContent = '📍 کاتی دروستی شارەکەت';
                    highlightCurrentPrayer(t);
                }
            }).catch(() => { });
    }, () => { });
}

function highlightCurrentPrayer(timings) {
    const now = new Date();
    const nowMin = now.getHours() * 60 + now.getMinutes();
    const prayers = ['fajr', 'dhuhr', 'asr', 'maghrib', 'isha'];
    const keys = ['Fajr', 'Dhuhr', 'Asr', 'Maghrib', 'Isha'];
    const mins = keys.map(k => {
        const [h, m] = timings[k].split(':').map(Number);
        return h * 60 + m;
    });
    let activeIdx = -1;
    for (let i = mins.length - 1; i >= 0; i--) {
        if (nowMin >= mins[i]) { activeIdx = i; break; }
    }
    prayers.forEach((id, i) => {
        document.getElementById(id)?.closest('.pt-item')?.classList.toggle('active-prayer', i === activeIdx);
    });
}

fetchPrayerTimes();

// ── Stars ─────────────────────────────────────────────────────
function createStars() {
    const container = document.getElementById('stars');
    if (!container) return;
    for (let i = 0; i < 40; i++) {
        const s = document.createElement('div');
        s.className = 'star';
        const size = Math.random() * 4 + 1;
        s.style.cssText = `
      width:${size}px; height:${size}px;
      top:${Math.random() * 100}%; left:${Math.random() * 100}%;
      --dur:${3 + Math.random() * 5}s; --delay:${Math.random() * 4}s;
    `;
        container.appendChild(s);
    }
}
createStars();

// ── Volume ────────────────────────────────────────────────────
function setVolume(v) {
    document.getElementById('rainAudio').volume = parseFloat(v);
    document.getElementById('soothAudio').volume = parseFloat(v) * 0.6;
}