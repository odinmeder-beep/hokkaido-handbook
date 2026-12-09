(() => {
  'use strict';
  const T = window.TRIP;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const pad = n => String(n).padStart(2, '0');

  const store = {
    get(k, d) { try { const v = localStorage.getItem('hkh.' + k); return v == null ? d : JSON.parse(v); } catch { return d; } },
    set(k, v) { try { localStorage.setItem('hkh.' + k, JSON.stringify(v)); } catch { /* 無法保存時只影響本機紀錄 */ } }
  };

  // ?now=2027-04-09T14:00 可預覽旅途中的畫面；行程一律以 UTC+8 計算
  const params = new URLSearchParams(location.search);
  const now = () => {
    const o = params.get('now');
    if (!o) return new Date();
    const d = new Date(/[+Z]/.test(o.slice(10)) ? o : o + '+08:00');
    return isNaN(d) ? new Date() : d;
  };
  const cst = (d = now()) => { const x = new Date(d.getTime() + 8 * 3600e3).toISOString(); return { date: x.slice(0, 10), hm: x.slice(11, 16) }; };

  const onColor = hex => {
    const n = parseInt(hex.slice(1), 16);
    const lin = c => (c /= 255) <= .03928 ? c / 12.92 : ((c + .055) / 1.055) ** 2.4;
    const L = .2126 * lin(n >> 16 & 255) + .7152 * lin(n >> 8 & 255) + .0722 * lin(n & 255);
    return L > .3 ? '#242426' : '#F3E7CC';
  };
  const CN_NUM = ['', '一', '二', '三', '四', '五', '六', '七', '八', '九', '十'];
  const cnDay = d => { const n = +d.slice(8); return n <= 10 ? '初' + CN_NUM[n] : n < 20 ? '十' + CN_NUM[n - 10] : n === 20 ? '二十' : n < 30 ? '廿' + CN_NUM[n - 20] : '三十'; };
  const cnDate = d => '四月' + cnDay(d);
  const DOW_EN = { '日': 'SUN', '一': 'MON', '二': 'TUE', '三': 'WED', '四': 'THU', '五': 'FRI', '六': 'SAT' };
  const dayOf = date => T.days.find(d => d.date === date);
  const maps = q => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;

  const ICON = {
    flight: '<path d="M21 15.5 13.5 11V4.8a1.5 1.5 0 0 0-3 0V11L3 15.5v2l7.5-2.3v3.6L8.5 20.5V22l3.5-1 3.5 1v-1.5l-2-1.7v-3.6l7.5 2.3z"/>',
    train: '<rect x="6" y="3" width="12" height="14" rx="3"/><path d="M6 11h12M9 21l1.5-4M15 21l-1.5-4"/><circle cx="9" cy="14" r=".6"/><circle cx="15" cy="14" r=".6"/>',
    drive: '<path d="M4 16V11l2-5h12l2 5v5z"/><path d="M4 11h16"/><circle cx="7.5" cy="16.5" r="1.5"/><circle cx="16.5" cy="16.5" r="1.5"/>',
    sight: '<path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.3"/>',
    meal: '<path d="M4 11h16a8 8 0 0 1-16 0zM9 3c0 1.5 1 1.5 1 3s-1 1.5-1 3M14 3c0 1.5 1 1.5 1 3s-1 1.5-1 3"/>',
    free: '<path d="M3 18V8M3 14h18v4M21 14v-2a3 3 0 0 0-3-3h-7v5"/><circle cx="7" cy="11" r="2"/>',
    exp: '<path d="M12 3l2.2 5.5L20 9l-4.4 3.8L17 19l-5-3.2L7 19l1.4-6.2L4 9l5.8-.5z"/>',
    transfer: '<path d="M4 8h13l-3-3M20 16H7l3 3"/>',
    tip: '<circle cx="12" cy="12" r="9"/><path d="M12 7.5v5.5M12 16.5v.5"/>',
    check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
    out: '<path d="M14 4h6v6M20 4l-9 9M18 14v6H4V6h6"/>'
  };
  const svg = (k, cls = '') => `<svg class="${cls}" viewBox="0 0 24 24" aria-hidden="true">${ICON[k]}</svg>`;
  const outLink = (href, text) => `<a class="link" href="${esc(href)}" target="_blank" rel="noopener">${esc(text)}${svg('out')}</a>`;

  const toast = msg => {
    const t = $('#toast');
    if (!t) return;
    t.textContent = msg;
    t.classList.add('on');
    clearTimeout(toast._id);
    toast._id = setTimeout(() => t.classList.remove('on'), 2200);
  };

  /* ================= 封面 ================= */
  function climateCard(c) {
    return `<article class="wx">
      <h3 class="serif">${esc(c.name)}</h3>
      <p class="t">${c.hi.toFixed(1)}° <small>/ ${c.lo.toFixed(1)}°</small></p>
      <p>4 月平年最高／最低</p>
    </article>`;
  }

  function renderHome() {
    const c = T.cover, { date } = cst();
    $('#v-home').innerHTML = `
      <figure class="hero">
        <img id="hero-img" src="assets/img/hero.webp" width="864" height="1152" alt="剪紙風格的北海道：雪山、洞爺湖、溫泉小屋與小樽運河石造倉庫，一架紙飛機飛過天空">
        <figcaption class="hero-text">
          <p class="kicker">${esc(T.en)}</p>
          <h1 class="serif">${esc(T.title)}<br>${esc(T.subtitle)}</h1>
          <p class="kw">${c.keywords.map(esc).join('<i>／</i>')}</p>
          <p class="serif poem">${esc(c.poem)}</p>
        </figcaption>
        <div class="hero-v" aria-hidden="true"><span class="kai v">北海道・五日行旅</span></div>
      </figure>
      <div class="card status" id="status"></div>

      <div class="sect-h"><h2 class="serif">五日色票</h2><span class="mono">5 days / 5 colors</span></div>
      <div class="strip">${T.days.map(d => `
        <a class="swatch${d.date === date ? ' is-today' : ''}" href="#day/${d.n}" style="--c:${d.color.hex}" aria-label="第 ${d.n} 天 ${esc(d.city)}">
          <span class="sw"></span><span class="mono">${d.date.slice(5).replace('-', '.')}</span><span class="kai v">${esc(d.city)}</span></a>`).join('')}
      </div>

      <div class="sect-h"><h2 class="serif">4 月平年氣溫</h2><span class="mono">°C</span></div>
      <div class="wx-grid">${T.climate.map(climateCard).join('')}</div>
      <p class="src-note">${esc(T.climateNote)}</p>

      <div class="sect-h"><h2 class="serif">這趟團</h2><span class="mono">tour ${esc(T.tour.id)}</span></div>
      <div class="card tour">
        <h3>${esc(T.tour.name)}</h3>
        <ul>${T.tour.facts.map(f => `<li>${esc(f)}</li>`).join('')}</ul>
        <dl class="kv">
          <dt>集合</dt><dd>${esc(T.meeting.label)} ${esc(T.meeting.place)}</dd>
          <dt>航空</dt><dd>${esc(T.airline.name)} ${esc(T.airline.nos)}　${esc(T.airline.route)}</dd>
          <dt>行李</dt><dd>${esc(T.airline.baggage)}</dd>
        </dl>
        <div class="links-row">
          ${outLink(T.tour.url, '旅天下產品頁')}
          ${outLink(T.tour.lionUrl, '行程頁')}
          ${outLink(T.airline.seatUrl, '星宇選位')}
          ${outLink(T.airline.bagUrl, '行李規定')}
        </div>
      </div>

      <div class="sect-h"><h2 class="serif">快速前往</h2><span class="mono">sections</span></div>
      <div class="jump">
        <a href="#stay"><span class="mono">Stay</span><span class="serif">住宿評價</span></a>
        <a href="#cost"><span class="mono">Cost</span><span class="serif">價格與費用</span></a>
        <a href="#tips/notes"><span class="mono">Notes</span><span class="serif">注意事項</span></a>
        <a href="#tips/wx"><span class="mono">Weather</span><span class="serif">天氣</span></a>
        <a href="#tips/gift"><span class="mono">Souvenirs</span><span class="serif">伴手禮</span></a>
        <a href="#tips/saved"><span class="mono">Saved</span><span class="serif">北海道收藏</span></a>
        <a href="#tips/tax"><span class="mono">Tax</span><span class="serif">日本退稅新制</span></a>
      </div>
      <div class="card install" id="install" hidden></div>`;
    renderStatus();
  }

  function renderStatus() {
    const el = $('#status');
    if (!el) return;
    const n = now(), s = new Date(T.start), e = new Date(T.end), { date } = cst(n);
    let html, color = T.cover.color.hex;
    if (n < s) {
      const ms = s - n, d = Math.floor(ms / 864e5), h = Math.floor(ms % 864e5 / 36e5), m = Math.floor(ms % 36e5 / 6e4);
      html = `<p class="lbl">Countdown・距離桃園機場集合</p>
        <p class="cd"><b>${d}</b><small>天</small><b>${h}</b><small>時</small><b>${m}</b><small>分</small></p>
        <p class="next">${esc(T.meeting.label)}　${esc(T.meeting.place)}</p>
        <a class="btn" href="#day/1">看第一天</a>`;
    } else if (n <= e) {
      const day = dayOf(date) || T.days[T.days.length - 1];
      color = day.color.hex;
      html = `<p class="lbl">Today・第 ${day.n} 天　星期${day.dow}</p>
        <p class="today serif">${esc(day.route)}</p>
        <p class="next">${esc(day.stay)}</p>
        <a class="btn" href="#day/${day.n}">今日行程</a>`;
    } else {
      html = `<p class="lbl">Archive</p><p class="today serif">旅程平安結束</p><p class="next">行程和旅記都還在，隨時回來翻。</p><a class="btn ghost" href="#day/1">從第一天看起</a>`;
    }
    el.style.setProperty('--c', color);
    el.innerHTML = html;
  }

  /* ================= 行程 ================= */
  const doneSet = new Set(store.get('done', []));
  const notes = store.get('notes', {});
  let currentDay = 1;

  function renderDaysShell() {
    $('#v-days').innerHTML = `
      <nav class="chips" role="tablist" aria-label="每日行程">${T.days.map(d => `
        <a role="tab" class="chip" href="#day/${d.n}" data-n="${d.n}" style="--c:${d.color.hex}" aria-selected="false" aria-label="第 ${d.n} 天 ${esc(d.city)}">
          <span class="sw"></span><span class="mono">${d.date.slice(8)}</span><span class="kai">${esc(d.city)}</span></a>`).join('')}
      </nav>
      <div id="day-card"></div>`;
  }

  function itemHTML(d, it, i) {
    const id = `d${d.n}-${i}`;
    const tags = (it.tag || '').split('・').filter(Boolean).map(t => `<span class="tag${/自費/.test(t) ? ' self' : ''}">${esc(t)}</span>`).join('');
    const done = doneSet.has(id);
    const nav = it.q ? `<p class="nav">${outLink(maps(it.q), '在地圖上看')}</p>` : '';
    return `<article class="ti type-${esc(it.type || 'sight')}${done ? ' done' : ''}" data-id="${id}">
      <time>${esc(it.t)}</time>
      <span class="dot">${svg(it.type && ICON[it.type] ? it.type : 'sight')}</span>
      <div class="body">
        <h4>${esc(it.title)}${tags}</h4>
        ${it.sub ? `<p class="sub">${esc(it.sub)}</p>` : ''}
        ${it.dur ? `<p class="dur">${esc(it.dur)}</p>` : ''}
        ${it.desc ? `<p class="desc">${esc(it.desc)}</p>` : ''}
        ${nav}
      </div>
      <button class="check" type="button" aria-pressed="${done}" aria-label="勾選">${svg('check')}</button>
    </article>`;
  }

  function showDay(n) {
    const d = T.days[n - 1];
    if (!d) return;
    currentDay = n;
    store.set('lastDay', n);
    document.documentElement.style.setProperty('--c', d.color.hex);
    $$('.chip').forEach(a => a.setAttribute('aria-selected', String(+a.dataset.n === n)));
    const on = onColor(d.color.hex);
    const word = d.en.split(' / ')[0];
    const fs = d.city.length >= 4 ? 46 : d.city.length === 3 ? 56 : 64;
    const wfs = word.length > 8 ? 16 : 20;
    const prev = T.days[n - 2], next = T.days[n];
    const h = d.hotel;
    const cl = d.climateOf && T.climate.find(c => c.name === d.climateOf);
    const wx = cl ? `<div class="wx-day"><b>${cl.hi.toFixed(1)}° / ${cl.lo.toFixed(1)}°</b> ${esc(cl.name)} 4 月平年值，非當日預報</div>` : '';
    let hotelHtml = '';
    if (h) {
      hotelHtml = `<div class="card hotel">
        <p class="lbl">Stay</p>
        <h4>${esc(h.guarantee || h.area)}</h4>
        ${h.candidates && h.candidates.length ? `<details><summary>${h.orEqual ? '候選飯店或同級' : '飯店'}</summary><ul>${h.candidates.map(n => `<li>${esc(n)}</li>`).join('')}</ul></details>` : ''}
      </div>`;
    } else {
      hotelHtml = `<div class="card hotel"><p class="lbl">Stay</p><h4>無住宿</h4></div>`;
    }
    $('#day-card').innerHTML = `
      <article class="day" style="--c:${d.color.hex};--on:${on};--city-fs:${fs}px;--word-fs:${wfs}px">
        <header class="band">
          <h2 class="kai v city">${esc(d.city)}</h2>
          <p class="kai v cname">${cnDate(d.date)}</p>
          <div class="m-tr" aria-hidden="true"><span class="m-no"><span>${pad(n)}</span><span>/</span><span>${pad(T.days.length)}</span></span></div>
          <span class="m-word" aria-hidden="true">${esc(word)}</span>
          <img class="vig" src="assets/img/${esc(d.img)}.webp" width="800" height="800" alt="">
        </header>
        <div class="ed">
          <p class="kicker">${esc(d.en)}・${d.date.replaceAll('-', '.')} ${DOW_EN[d.dow]}</p>
          <h3 class="serif">${esc(d.title[0])}<br>${esc(d.title[1])}</h3>
          <p class="kw">${d.keywords.map(esc).join('<i>／</i>')}</p>
        </div>
        <p class="route-line">${esc(d.route)}・星期${d.dow}</p>
        <dl class="facts">
          <div><dt>Area</dt><dd>${esc(d.area)}</dd></div>
          <div><dt>Stay</dt><dd>${esc(d.stay)}</dd></div>
          <div><dt>Meals</dt><dd class="meals"><span>早 ${esc(d.meals.b)}</span><span>午 ${esc(d.meals.l)}</span><span>晚 ${esc(d.meals.d)}</span></dd></div>
        </dl>
        ${wx}
        <div class="tl">${d.items.map((it, i) => itemHTML(d, it, i)).join('')}</div>
        ${hotelHtml}
        <label class="journal"><span class="lbl">旅記</span><textarea data-n="${d.n}" placeholder="寫給自己的備註，只存在這支手機">${esc(notes[d.n] || '')}</textarea></label>
        <nav class="pager">
          ${prev ? `<a href="#day/${prev.n}"><span class="mono">← DAY ${pad(prev.n)}</span><span class="kai">${esc(prev.city)}</span></a>` : '<span class="sp"></span>'}
          ${next ? `<a class="next-day" href="#day/${next.n}"><span class="mono">DAY ${pad(next.n)} →</span><span class="kai">${esc(next.city)}</span></a>` : '<span class="sp"></span>'}
        </nav>
      </article>`;
  }

  /* ================= 住宿 ================= */
  function hotelCard(h) {
    const role = h.role === '保證' ? '<span class="badge ok">保證</span>' : '<span class="badge mid">候選</span>';
    return `<article class="hotel-card">
      <p class="night">NIGHT ${pad(h.night)}・${esc(h.area)}　${esc(h.type)}</p>
      <header>
        <h3 class="serif">${esc(h.nameTw)} ${role}</h3>
      </header>
      <p class="area">${esc(h.name)}</p>
      <div class="rates">
        <span><b>${esc(h.google.score)}</b>Google／${esc(h.google.n)}則</span>
        <span><b>${esc(h.agoda.score)}</b>Agoda／${esc(h.agoda.n)}則</span>
      </div>
      <p class="blurb">${esc(h.blurb)}</p>
      <div class="links-row">
        ${outLink(h.agoda.url, 'Agoda')}
        ${outLink(maps(h.name), '用地日文名在地圖搜尋')}
      </div>
    </article>`;
  }

  function renderStay() {
    const groups = [1, 2, 3, 4].map(n => {
      const list = T.hotels.filter(h => h.night === n);
      return `<div class="night-group"><div class="sect-h"><h2 class="serif">第 ${n} 晚</h2><span class="mono">night ${pad(n)}</span></div>${list.map(hotelCard).join('')}</div>`;
    }).join('');
    $('#v-stay').innerHTML = `
      <header class="page-h" style="--c:${T.days[3].color.hex}"><span class="bar"></span>
        <div><h1 class="serif">住宿</h1><p>${esc(T.stayIntro)}　評分查於 ${esc(T.stayChecked)}。</p></div>
      </header>
      <div class="sect-h"><h2 class="serif">住宿總覽</h2><span class="mono">4 nights</span></div>
      <div class="card"><ol class="ol-soft">${T.stayOverview.map(s => `<li>${esc(s)}</li>`).join('')}</ol>
        <p class="src-note" style="margin:12px 0 0">${T.stayNotes.map(esc).join('<br>')}</p>
      </div>
      ${groups}
      <div class="sect-h"><h2 class="serif">住宿結論</h2><span class="mono">notes</span></div>
      <div class="card"><p>${esc(T.stayConclusion)}</p></div>`;
  }

  /* ================= 費用 ================= */
  function renderCost() {
    $('#v-cost').innerHTML = `
      <header class="page-h" style="--c:#C17F5A"><span class="bar"></span>
        <div><h1 class="serif">費用</h1><p>大人團費、訂金、包含與須另付的項目。</p></div>
      </header>
      <div class="card">
        <p class="lbl">Adult fare</p>
        <p class="price-hero"><b>${esc(T.price.adult)}</b><small>新臺幣／大人</small></p>
        <dl class="kv">
          <dt>訂金</dt><dd>NT$ ${esc(T.price.deposit)}</dd>
          <dt>單人房差</dt><dd>NT$ ${esc(T.price.single)}</dd>
          <dt>自費餐</dt><dd>${T.price.selfMeals} 餐（第 5 天午餐）</dd>
        </dl>
      </div>
      <div class="sect-h"><h2 class="serif">費用包含</h2><span class="mono">included</span></div>
      <div class="card">
        <p class="src-note" style="margin:0 0 10px">${esc(T.includedLead)}</p>
        <p class="lbl">行程已安排、或頁面寫「包含」的</p>
        <ul class="inc">${T.included.map(s => `<li>${esc(s)}</li>`).join('')}</ul>
      </div>
      <div class="sect-h"><h2 class="serif">須另付或自理</h2><span class="mono">not included</span></div>
      <div class="card">
        <ul class="exc">${T.excluded.map(s => `<li>${esc(s)}</li>`).join('')}</ul>
        <p class="warn-note" style="margin-top:12px">${esc(T.costUnknown)}</p>
      </div>
      <div class="sect-h"><h2 class="serif">訂金與取消</h2><span class="mono">deposit</span></div>
      <div class="card">
        <ul class="exc">${T.cancel.map(s => `<li>${esc(s)}</li>`).join('')}</ul>
        <p class="warn-note" style="margin-top:12px">${esc(T.cancelNote)}</p>
      </div>`;
  }

  /* ================= 錦囊 ================= */
  function renderTips() {
    const byCat = [];
    T.saved.forEach(s => {
      const last = byCat[byCat.length - 1];
      if (!last || last.cat !== s.cat) byCat.push({ cat: s.cat, items: [s] });
      else last.items.push(s);
    });
    const savedCard = s => `<article class="saved">
            <h3 class="serif">${outLink(s.url, s.title)}</h3>
            <p class="meta">${esc(s.platform)}・${esc(s.kind)}・${esc(s.tag)}・收藏 ${esc(s.savedAt)}${s.added ? `<span class="new-tag">${esc(s.added)} 新增</span>` : ''}</p>
            <p>${esc(s.summary)}</p>
            ${s.note ? `<p class="item-note"><b>補充</b>${esc(s.note)}</p>` : ''}
            ${s.check ? `<p class="item-note check"><b>官方核對</b>${esc(s.check)}</p>` : ''}
          </article>`;
    const giftLinks = g => (g.links || []).map(l => outLink(l.u, l.t)).join(' ');
    $('#v-tips').innerHTML = `
      <header class="page-h" style="--c:#B94135"><span class="bar"></span>
        <div><h1 class="serif">錦囊</h1><p>注意事項、天氣、伴手禮、收藏和退稅新制。</p></div>
      </header>
      <nav class="subnav" aria-label="錦囊分節">
        <a href="#tips/notes">注意事項</a>
        <a href="#tips/wx">天氣</a>
        <a href="#tips/gift">伴手禮</a>
        <a href="#tips/saved">收藏</a>
        <a href="#tips/tax">退稅</a>
        <a href="#tips/src">來源</a>
      </nav>

      <div id="sec-notes" class="anchor">
        <div class="sect-h"><h2 class="serif">重要備註</h2><span class="mono">remarks</span></div>
        <div class="card tips"><ul>${T.remarks.map(s => `<li>${esc(s)}</li>`).join('')}</ul>
          <div class="links-row">${outLink(T.airline.seatUrl, '星宇選位')} ${outLink(T.airline.bagUrl, '星宇行李規定')}</div>
        </div>
      </div>

      <div id="sec-wx" class="anchor">
        <div class="sect-h"><h2 class="serif">4 月天氣</h2><span class="mono">april</span></div>
        <div class="wx-grid">${T.climate.map(climateCard).join('')}</div>
        <p class="src-note">${esc(T.climateNote)}</p>
        <div class="card">
          ${T.weatherNotes.map(s => `<p>${esc(s)}</p>`).join('')}
          <div class="links-row" style="margin-top:10px">${(T.weatherUrls || []).map((u, i) => outLink(u, '來源 ' + (i + 1))).join(' ')}</div>
        </div>
      </div>

      <div id="sec-gift" class="anchor">
        <div class="sect-h"><h2 class="serif">北海道伴手禮</h2><span class="mono">souvenirs</span></div>
        <p class="src-note">${esc(T.giftsIntro)}</p>
        ${T.gifts.map(g => `<article class="gift"><h3 class="serif">${esc(g.name)}</h3><p>${esc(g.note)}</p><div class="links-row">${giftLinks(g)}</div></article>`).join('')}
        <div class="card">
          <p class="lbl">不必特別買</p>
          <ul class="skip-list">${T.giftSkip.map(s => `<li>${esc(s)}</li>`).join('')}</ul>
        </div>
        <div class="card">
          <p class="lbl">購買建議</p>
          <ol class="ol-soft">${T.giftBuyTips.map(s => `<li>${esc(s)}</li>`).join('')}</ol>
          <p class="warn-note" style="margin-top:12px">${esc(T.giftAirportNote)}</p>
        </div>
        <div class="sect-h"><h2 class="serif">非 Threads 經典款</h2><span class="mono">classics</span></div>
        <p class="src-note">${esc(T.giftClassicsIntro)}</p>
        ${T.giftClassics.map(g => `<article class="gift"><h3 class="serif">${esc(g.name)}</h3><p>${esc(g.note)}</p></article>`).join('')}
        <div class="card"><div class="links-row">${T.giftSources.map(s => outLink(s.u, s.t)).join(' ')}</div></div>
        <div class="sect-h"><h2 class="serif">${esc(T.giftOwnTitle)}</h2><span class="mono">own</span></div>
        ${T.giftOwn.map(g => `<article class="gift"><h3 class="serif">${esc(g.name)}</h3><p>${esc(g.note)}</p><div class="links-row"><a class="link" href="#tips/saved">看收藏裡的貼文</a></div></article>`).join('')}
      </div>

      <div id="sec-saved" class="anchor">
        <div class="sect-h"><h2 class="serif">北海道收藏</h2><span class="mono">${T.saved.length} items</span></div>
        <p class="src-note">${esc(T.savedIntro)}</p>
        ${byCat.map(g => `
          <div class="sect-h"><h2 class="serif">${esc(g.cat)}</h2><span class="mono">${g.items.length}</span></div>
          ${g.items.map(savedCard).join('')}
        `).join('')}
      </div>

      <div id="sec-tax" class="anchor">
        <div class="sect-h"><h2 class="serif">日本退稅新制</h2><span class="mono">tax refund</span></div>
        <p class="src-note">${esc(T.taxIntro)}</p>
        <div class="card">
          <p class="lbl">官方核對</p>
          <ul class="exc">${T.taxOfficial.map(s => `<li>${esc(s)}</li>`).join('')}</ul>
          <div class="links-row" style="margin-top:10px">${T.taxSources.map(s => outLink(s.u, s.t)).join(' ')}</div>
        </div>
        <div class="sect-h"><h2 class="serif">4 則社群貼文</h2><span class="mono">${T.taxPosts.length}</span></div>
        ${T.taxPosts.map(savedCard).join('')}
      </div>

      <div id="sec-src" class="anchor">
        <div class="sect-h"><h2 class="serif">來源</h2><span class="mono">sources</span></div>
        <div class="card about">
          ${T.sources.map(s => `<p>${outLink(s.u, s.t)}</p>`).join('')}
          <p>Google 飯店頁：以各飯店日文名搜尋打開（見住宿頁）。</p>
          <p>${esc(T.about)}</p>
          <p id="offline-state"></p>
          <p><button class="btn ghost" type="button" id="reset-all">清除本機勾選與旅記</button></p>
        </div>
      </div>`;
    updateOfflineState();
  }

  async function updateOfflineState() {
    const el = $('#offline-state');
    if (!el) return;
    if (!('serviceWorker' in navigator)) { el.textContent = '這個瀏覽器不支援離線模式。'; return; }
    const reg = await navigator.serviceWorker.getRegistration();
    el.textContent = reg && reg.active ? '已可離線使用：行程、圖片與字型都存在手機裡。' : '首次開啟後會自動下載離線資料。';
  }

  /* ================= 字型 ================= */
  const MONO_TEXT = ' !"#$%&\'()*+,-./0123456789:;<=>?@ABCDEFGHIJKLMNOPQRSTUVWXYZ[\\]^_`abcdefghijklmnopqrstuvwxyz{|}~°·←→⇄¥';
  function fontURLs() {
    const uniq = s => [...new Set(s)].filter(ch => ch.trim()).sort().join('');
    const textOf = sel => $$(sel).map(e => e.textContent).join('');
    const extra = '旅程平安結束距離桃園機場集合快速前往住宿評價價格與費用注意事項天氣伴手禮北海道收藏日本退稅新制官方核對貼文說法補充來源候選飯店或同級保證保證入住無住宿用地日文名在地圖搜尋在地圖上看';
    const serif = uniq((textOf('.serif') + T.days.map(d => d.title.join('') + d.route).join('') + extra).replace(/\d/g, '')) + '0123456789';
    const kai = uniq(textOf('.kai') + T.days.map(d => d.city + cnDate(d.date)).join('') + '北海道五日行旅');
    const gf = (family, text) => `https://fonts.googleapis.com/css2?family=${family}&text=${encodeURIComponent(text)}&display=swap`;
    return [gf('Noto+Serif+TC:wght@500;600', serif), gf('LXGW+WenKai+TC', kai), gf('IBM+Plex+Mono:wght@200;300;400', MONO_TEXT)];
  }
  async function loadFonts() {
    const urls = fontURLs();
    urls.forEach(u => { const l = document.createElement('link'); l.rel = 'stylesheet'; l.href = u; document.head.append(l); });
    if (!('caches' in window)) return;
    try {
      const cache = await caches.open('hkh-fonts');
      for (const u of urls) {
        let css = await cache.match(u);
        if (!css) { const r = await fetch(u); if (!r.ok) continue; await cache.put(u, r.clone()); css = r; }
        const files = [...(await css.text()).matchAll(/url\((https:[^)]+)\)/g)].map(m => m[1]);
        for (const f of files) if (!(await cache.match(f))) { const r = await fetch(f); if (r.ok) await cache.put(f, r); }
      }
    } catch { /* 字型抓不到時用系統字，不影響內容 */ }
  }

  /* ================= 路由與事件 ================= */
  const VIEWS = ['home', 'days', 'stay', 'cost', 'tips'];
  const TIP_SEC = { notes: 'sec-notes', wx: 'sec-wx', gift: 'sec-gift', saved: 'sec-saved', tax: 'sec-tax', src: 'sec-src' };

  function route() {
    const [v, arg] = (location.hash.slice(1) || 'home').split('/');
    let view = v === 'day' || v === 'today' ? 'days' : VIEWS.includes(v) ? v : 'home';
    VIEWS.forEach(k => { $('#v-' + k).hidden = k !== view; });
    $$('.tabbar a').forEach(a => { if (a.dataset.tab === view) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
    if (view === 'days') {
      const today = dayOf(cst().date);
      const n = v === 'today' ? (today ? today.n : 1) : +arg || (today ? today.n : store.get('lastDay', 1));
      showDay(Math.min(Math.max(n, 1), T.days.length));
    } else {
      const color = view === 'home' ? T.cover.color.hex : view === 'stay' ? T.days[3].color.hex : view === 'cost' ? T.days[0].color.hex : '#B94135';
      document.documentElement.style.setProperty('--c', color);
    }
    if (view === 'tips') {
      $$('.subnav a').forEach(a => a.classList.toggle('is-on', a.getAttribute('href') === '#tips/' + (arg || '')));
    }
    if (view === 'tips' && arg && TIP_SEC[arg]) {
      requestAnimationFrame(() => {
        const el = document.getElementById(TIP_SEC[arg]);
        if (el) el.scrollIntoView({ behavior: 'instant', block: 'start' });
      });
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  }

  function bind() {
    window.addEventListener('hashchange', route);
    document.addEventListener('click', e => {
      const chk = e.target.closest('.check');
      if (chk) {
        const li = chk.closest('.ti'), id = li.dataset.id;
        doneSet.has(id) ? doneSet.delete(id) : doneSet.add(id);
        li.classList.toggle('done', doneSet.has(id));
        chk.setAttribute('aria-pressed', String(doneSet.has(id)));
        store.set('done', [...doneSet]);
        return;
      }
      if (e.target.id === 'reset-all' && confirm('清除這支手機上的行程勾選與旅記？此動作無法復原。')) {
        ['done', 'notes'].forEach(k => { try { localStorage.removeItem('hkh.' + k); } catch { /* 忽略 */ } });
        location.reload();
      }
    });
    document.addEventListener('input', e => {
      if (e.target.matches('.journal textarea')) { notes[e.target.dataset.n] = e.target.value; store.set('notes', notes); }
    });

    let sx = 0, sy = 0;
    $('#v-days').addEventListener('touchstart', e => { sx = e.touches[0].clientX; sy = e.touches[0].clientY; }, { passive: true });
    $('#v-days').addEventListener('touchend', e => {
      const dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy;
      if (Math.abs(dx) > 70 && Math.abs(dx) > Math.abs(dy) * 1.6) {
        const n = currentDay + (dx < 0 ? 1 : -1);
        if (n >= 1 && n <= T.days.length) location.hash = '#day/' + n;
      }
    }, { passive: true });

    let ticking = false;
    window.addEventListener('scroll', () => {
      if (ticking || $('#v-home').hidden) return;
      ticking = true;
      requestAnimationFrame(() => { const img = $('#hero-img'); if (img) img.style.setProperty('--py', Math.min(window.scrollY * .12, 60) + 'px'); ticking = false; });
    }, { passive: true });

    window.addEventListener('online', () => toast('已連線'));
    window.addEventListener('offline', () => toast('目前離線，手冊仍可翻'));
  }

  let deferredPrompt = null;
  function renderInstall() {
    const el = $('#install');
    if (!el) return;
    const standalone = matchMedia('(display-mode: standalone)').matches || navigator.standalone;
    const ios = /iphone|ipad|ipod/i.test(navigator.userAgent);
    if (standalone) { el.hidden = true; return; }
    if (deferredPrompt) {
      el.innerHTML = '<p>裝到主畫面，飛機上沒網路也能翻。</p><button class="btn" type="button" id="do-install">安裝</button>';
      el.hidden = false;
      $('#do-install').onclick = async () => { deferredPrompt.prompt(); await deferredPrompt.userChoice; deferredPrompt = null; el.hidden = true; };
    } else if (ios) {
      el.innerHTML = '<p>用 Safari 開啟，點「分享」→「加入主畫面」，就能像 App 一樣離線使用。</p>';
      el.hidden = false;
    }
  }
  window.addEventListener('beforeinstallprompt', e => { e.preventDefault(); deferredPrompt = e; renderInstall(); });

  function init() {
    renderHome();
    renderDaysShell();
    renderStay();
    renderCost();
    renderTips();
    bind();
    route();
    renderInstall();
    loadFonts();
    setInterval(() => { renderStatus(); }, 30e3);

    if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1')) {
      const firstInstall = !navigator.serviceWorker.controller;
      navigator.serviceWorker.register('sw.js').then(reg => {
        reg.addEventListener('updatefound', () => {
          const w = reg.installing;
          w && w.addEventListener('statechange', () => { if (w.state === 'activated') { toast(firstInstall ? '已可離線使用' : '手冊已更新，下次開啟生效'); updateOfflineState(); } });
        });
      }).catch(() => { /* 不支援時仍可線上使用 */ });
    }
  }

  init();
})();
