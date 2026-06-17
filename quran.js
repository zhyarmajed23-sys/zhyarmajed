// ═══════════════════════════════════════════════════════════════
//  نووری دڵ — quran.js
//  Quran Section Logic
// ═══════════════════════════════════════════════════════════════

// This file extends quran rendering with API integration support
// For live quran data, we use the free Quran API: api.alquran.cloud

async function loadAyahsFromAPI(surahNum) {
    const url = `https://api.alquran.cloud/v1/surah/${surahNum}`;
    const res = await fetch(url);
    const data = await res.json();
    return data.data ? data.data.ayahs : null;
}

// Extended surah renderer with live API fallback
async function renderSurahLive(surah, container) {
    container.innerHTML = `
    <div style="text-align:center;padding:40px;color:var(--text3)">
      <div style="font-size:2rem;margin-bottom:12px">📖</div>
      <p style="font-family:var(--font-arabic)">بارکردنی ئایەتەکان...</p>
    </div>`;
    try {
        const ayahs = await loadAyahsFromAPI(surah.num);
        if (!ayahs) throw new Error('No ayahs');
        let html = `
      <div style="text-align:center;margin-bottom:24px">
        <h3 style="font-family:var(--font-arabic);font-size:1.8rem;color:var(--gold)">سورەتی ${surah.kurdish}</h3>
        <p style="color:var(--text3);font-size:0.9rem">${surah.name} — ${ayahs.length} ئایەت</p>
      </div>
      <div style="display:flex;flex-direction:column;gap:12px">`;
        ayahs.forEach(a => {
            html += `
        <div class="ayah-display">
          <div class="ayah-num-badge">${a.numberInSurah}</div>
          <div class="ayah-arabic">${a.text}</div>
          <div class="ayah-kurdish" style="color:var(--text3);font-size:0.85rem">
            بۆ وەرگێڕانی کوردی، تکایە ببینە: <a href="https://quran.com/ku/${surah.num}/${a.numberInSurah}" target="_blank" style="color:var(--gold)">quran.com/ku</a>
          </div>
        </div>`;
        });
        html += '</div>';
        container.innerHTML = html;
    } catch (e) {
        container.innerHTML = `
      <div class="dua-card" style="text-align:center">
        <p style="font-family:var(--font-arabic);font-size:1.1rem;color:var(--text2);line-height:2">
          ئینتەرنەت یان سەرچاوە بەردەست نییە.<br>
          تکایە ئایەتەکان بخوێنەرەوە لە:<br>
          <a href="https://quran.com/ku/${surah.num}" target="_blank" style="color:var(--gold)">quran.com/ku</a>
        </p>
      </div>`;
    }
}