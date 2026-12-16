(function(){
    'use strict';

    /* ============ KONFIGURASI (ganti placeholder di sini) ============ */
    const CFG = {
      github: 'https://github.com/gustigedeastawagita',
      email:  'harugemink@gmail.com',
      donate: 'https://saweria.co/hxrulabs'
    };

    /* Tiap app: kunci = hash URL (#app-one). downloads: exe | apk | appimage | web */
    const APPS = {
      'app-one': {
        name: 'Wimoo', logo: '<img src="assets/images/vimoo-app.png" alt="">', platform: 'Windows', version: 'v1.0.0',
        tagline: { id: 'Stream lebih santai: klik sekali, video jalan sendiri.', en: 'Easier streaming: click once and the video plays itself.' },
        about:   { id: 'Placeholder penjelasan App One. Ceritakan masalah yang mau diselesaikan dan kenapa kamu membuatnya.', en: 'Placeholder description for App One. Explain the problem it solves and why you built it.' },
        features: [
          { id: 'Fitur utama pertama', en: 'First key feature' },
          { id: 'Fitur utama kedua', en: 'Second key feature' },
          { id: 'Ringan dan cepat dibuka', en: 'Lightweight and quick to launch' },
          { id: 'Bekerja offline', en: 'Works offline' }
        ],
        sreenshots: [''],
        downloads: [ { t: 'exe', size: '102 MB', url: 'https://github.com/gustigedeastawagita/Wimoo/releases/download/v1.0.0-beta.1/Wimoo-Setup-1.0.0-win-x64.exe' } ],
        github: CFG.github + '/Wimoo', issues: CFG.github + '/Wimoo/issues', donate: CFG.donate
      },
      /*'app-two': {
        name: 'App Two', logo: '&lt;/&gt;', platform: 'Web', version: 'v0.9.2',
        tagline: { id: 'Tagline App Two: aplikasi web yang langsung bisa dipakai.', en: 'App Two tagline: a web app you can use right away.' },
        about:   { id: 'Placeholder penjelasan App Two. Tidak perlu instal, cukup buka di browser.', en: 'Placeholder description for App Two. No install needed, just open it in the browser.' },
        features: [
          { id: 'Tanpa instalasi', en: 'No installation' },
          { id: 'Data tersimpan di perangkatmu', en: 'Data stays on your device' },
          { id: 'Tampilan responsif', en: 'Responsive layout' },
          { id: 'Mode gelap bawaan', en: 'Dark mode built in' }
        ],
        downloads: [ { t: 'web', size: '—', url: 'https://example.com/app-two' } ],
        github: CFG.github + '/app-two', issues: CFG.github + '/app-two/issues', donate: CFG.donate
      },
      'app-three': {
        name: 'App Three', logo: '&gt;_', platform: 'Android', version: 'v1.2.0',
        tagline: { id: 'Tagline App Three: kecil di saku, berguna tiap hari.', en: 'App Three tagline: small in your pocket, useful every day.' },
        about:   { id: 'Placeholder penjelasan App Three. Aplikasi Android ringan tanpa iklan.', en: 'Placeholder description for App Three. A lightweight Android app with no ads.' },
        features: [
          { id: 'Tanpa iklan', en: 'No ads' },
          { id: 'Ukuran file kecil', en: 'Small file size' },
          { id: 'Widget layar utama', en: 'Home screen widget' },
          { id: 'Ekspor data ke file', en: 'Export data to file' }
        ],
        downloads: [ { t: 'apk', size: '12 MB', url: 'https://example.com/download/app-three.apk' } ],
        github: CFG.github + '/app-three', issues: CFG.github + '/app-three/issues', donate: CFG.donate
      },
      'app-four': {
        name: 'App Four', logo: '[#]', platform: 'Windows · Linux', version: 'v2.0.1',
        tagline: { id: 'Tagline App Four: satu tools, dua sistem operasi.', en: 'App Four tagline: one tool, two operating systems.' },
        about:   { id: 'Placeholder penjelasan App Four. Dibuat lintas platform supaya jalan di desktop mana pun.', en: 'Placeholder description for App Four. Built cross-platform so it runs on any desktop.' },
        features: [
          { id: 'Lintas platform', en: 'Cross-platform' },
          { id: 'Shortcut keyboard lengkap', en: 'Full keyboard shortcuts' },
          { id: 'Konfigurasi lewat file teks', en: 'Configurable via text file' },
          { id: 'Update ringan', en: 'Lightweight updates' }
        ],
        downloads: [
          { t: 'exe', size: '22 MB', url: 'https://example.com/download/app-four.exe' },
          { t: 'appimage', size: '27 MB', url: 'https://example.com/download/app-four.AppImage' }
        ],
        github: CFG.github + '/app-four', issues: CFG.github + '/app-four/issues', donate: CFG.donate
      }*/
    };

    const DL = {
      exe:      { n: 'Windows', x: '.exe' },
      apk:      { n: 'Android', x: '.apk' },
      appimage: { n: 'Linux',   x: '.AppImage' },
      web:      { n: 'Web App', x: '' }
    };

    /* ============ HELPER ============ */
    const $ = (s, r) => (r || document).querySelector(s);
    const esc = s => String(s).replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;');
    const dots = '<span class="dots"><i></i><i></i><i></i></span>';
    const T = o => `data-id="${esc(o.id)}" data-en="${esc(o.en)}"`;
    const L = (id, en, cls) => `<div class="ln ${cls||''}"><span class="t" data-id="${esc(id)}" data-en="${esc(en)}"></span></div>`;

    /* ============ BAHASA ============ */
    let lang = 'id';
    try { const s = localStorage.getItem('hxrulabs-lang'); if (s === 'id' || s === 'en') lang = s; } catch (e) {}

    function applyLang(root) {
      document.documentElement.lang = lang;
      document.documentElement.setAttribute('data-lang', lang);
      (root || document).querySelectorAll('[data-id]').forEach(el => {
        const v = el.getAttribute('data-' + lang);
        if (v !== null) el.innerHTML = v;
      });
      updateTitle();
    }
    $('#langBtn').addEventListener('click', () => {
      lang = lang === 'id' ? 'en' : 'id';
      try { localStorage.setItem('hxrulabs-lang', lang); } catch (e) {}
      applyLang();
    });

    /* ============ KONFIG KE DOM ============ */
    document.querySelectorAll('[data-gh]').forEach(a => a.href = CFG.github);
    document.querySelectorAll('[data-donate]').forEach(a => a.href = CFG.donate);
    document.querySelectorAll('[data-mail]').forEach(a => a.href = 'mailto:' + CFG.email + '?subject=Collab%20HxruLabs');
    $('#yr').textContent = new Date().getFullYear();

    /* ============ RENDER HOME ============ */
    $('#appGrid').innerHTML = Object.keys(APPS).map(id => {
      const a = APPS[id];
      return `<a class="app" href="#${id}"><span class="sq" aria-hidden="true">${a.logo}</span><span class="aname">${esc(a.name)}</span><span class="plat"><i class="dot"></i>${esc(a.platform)}</span></a>`;
    }).join('');

    /* ============ RENDER DETAIL ============ */
    function renderDetail(id) {
      const a = APPS[id];
      const feats = a.features.map(f => L('- ' + f.id, '- ' + f.en, 'c')).join('');
      
        const list = a.screenshots && a.screenshots.length ? a.screenshots : [null, null, null, null];
        const shots = list.map((src, i) => {
        const n = i + 1;
        const body = src
            ? `<img class="shotimg" src="${esc(src)}" alt="${esc(a.name)} screenshot ${n}" loading="lazy">`
            : `<div class="ph"><span>1280 × 800 · placeholder</span></div>`;
        return `<figure class="win shot"><div class="bar">${dots}<span class="fname">screenshot_0${n}.png</span></div>${body}</figure>`;
        }).join('');

      const rows = a.downloads.map(d => {
        const t = DL[d.t];
        const label = d.t === 'web' ? 'data-id="Buka" data-en="Open"' : 'data-id="Download" data-en="Download"';
        return `<div class="row"><div class="info"><div class="pn">${t.n}<span class="ext">${t.x}</span></div><div class="meta2">${esc(a.version)} · ${esc(d.size)}</div></div><a class="btn" href="${esc(d.url)}" ${d.t === 'web' ? 'target="_blank" rel="noopener"' : 'download'} ${label}></a></div>`;
      }).join('');

      $('#detail').innerHTML = `
        <a class="back" href="#apps" data-id="← kembali" data-en="← back"></a>
        <div class="dhead">
          <span class="sq" aria-hidden="true">${a.logo}</span>
          <div>
            <h1>${esc(a.name)}</h1>
            <p ${T(a.tagline)}></p>
            <div class="meta"><span class="tag"><i class="dot"></i>${esc(a.platform)}</span><span class="tag">${esc(a.version)}</span></div>
          </div>
        </div>

        <section class="sec">
          <h2 class="label"><span class="p">$</span> cat README.md</h2>
          <div class="win">
            <div class="bar">${dots}<span class="fname">README.md</span></div>
            <div class="wb code">
              ${L('# ' + a.name, '# ' + a.name, 'h')}
              ${L('', '', '').replace('></span>', '>&nbsp;</span>')}
              ${L(a.about.id, a.about.en)}
              ${L('', '', '').replace('></span>', '>&nbsp;</span>')}
              ${L('## Fitur', '## Features', 'h')}
              ${feats}
            </div>
          </div>
        </section>

        <section class="sec">
          <h2 class="label"><span class="p">$</span> ls ./screenshots</h2>
          <div class="shots" tabindex="0" aria-label="Screenshots">${shots}</div>
        </section>

        <section class="sec">
          <h2 class="label"><span class="p">$</span> ./download</h2>
          <div class="win">
            <div class="bar">${dots}<span class="fname">download.sh</span></div>
            <div class="wb">${rows}</div>
          </div>
        </section>

        <section class="sec">
          <h2 class="label"><span class="p">$</span> git remote -v</h2>
          <div class="win">
            <div class="bar">${dots}<span class="fname">origin</span></div>
            <div class="wb remote">
              <a class="btn" href="${esc(a.github)}" target="_blank" rel="noopener">GitHub ↗</a>
              <a class="btn" href="${esc(a.issues)}" target="_blank" rel="noopener" data-id="Laporkan bug" data-en="Report a bug"></a>
              <a class="btn" href="${esc(a.donate)}" target="_blank" rel="noopener"><span data-id="Donasi" data-en="Donate"></span> ♥</a>
            </div>
          </div>
        </section>

        <footer class="foot">
          <div><span class="p">$</span> git commit -m "<span data-id="dibuat dengan kopi" data-en="made with coffee"></span>"</div>
          <div>© ${new Date().getFullYear()} HxruLabs</div>
        </footer>`;
      applyLang($('#detail'));
    }

    /* ============ TITEL ============ */
    let current = 'home', currentId = null;
    function updateTitle() {
      if (current === 'detail' && APPS[currentId]) document.title = APPS[currentId].name + ' · HxruLabs';
      else document.title = lang === 'en' ? 'HxruLabs · Tools I build because I need them' : 'HxruLabs · Tools yang kubuat karena aku butuh';
    }

    /* ============ ROUTER (hash) ============ */
    function route() {
      let id = '';
      try { id = decodeURIComponent(location.hash.slice(1)); } catch (e) {}
      const home = $('#home'), detail = $('#detail');

      if (APPS[id]) {
        current = 'detail'; currentId = id;
        renderDetail(id);
        home.hidden = true; detail.hidden = false;
        updateTitle();
        window.scrollTo({ top: 0, behavior: 'instant' });
        return;
      }

      const wasDetail = current === 'detail';
      current = 'home'; currentId = null;
      detail.hidden = true; home.hidden = false;
      updateTitle();

      const target = id && id !== 'top' ? document.getElementById(id) : null;
      const behavior = wasDetail ? 'instant' : 'smooth';
      if (target && home.contains(target)) {
        requestAnimationFrame(() => target.scrollIntoView({ behavior, block: 'start' }));
      } else {
        window.scrollTo({ top: 0, behavior });
      }
    }
    window.addEventListener('hashchange', route);

    /* ============ MENU MOBILE ============ */
    const nav = $('#nav'), burger = $('#burger');
    function setMenu(open) {
      nav.classList.toggle('open', open);
      burger.setAttribute('aria-expanded', String(open));
      burger.textContent = open ? '✕' : '☰';
    }
    burger.addEventListener('click', e => { e.stopPropagation(); setMenu(!nav.classList.contains('open')); });
    $('#menu').addEventListener('click', e => { if (e.target.closest('a,button')) setMenu(false); });
    document.addEventListener('click', e => { if (nav.classList.contains('open') && !nav.contains(e.target)) setMenu(false); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });
    window.matchMedia('(min-width:721px)').addEventListener('change', e => { if (e.matches) setMenu(false); });

    /* ============ START ============ */
    applyLang();
    route();
})();