(function () {
  // Site light/dark theme toggle
  var root = document.documentElement;
  var themeBtn = document.querySelector('[data-theme-toggle]');
  function paintTheme() {
    var dark = root.dataset.theme === 'dark';
    if (!themeBtn) return;
    themeBtn.setAttribute('aria-pressed', dark ? 'true' : 'false');
    themeBtn.setAttribute('aria-label', dark ? '어두운 테마 사용 중, 밝은 테마로 전환' : '밝은 테마 사용 중, 어두운 테마로 전환');
    themeBtn.querySelector('[data-sun]').toggleAttribute('hidden', dark);
    themeBtn.querySelector('[data-moon]').toggleAttribute('hidden', !dark);
  }
  if (themeBtn) {
    themeBtn.addEventListener('click', function () {
      root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
      try { localStorage.setItem('theme', root.dataset.theme); } catch (e) {}
      paintTheme();
    });
  }
  paintTheme();

  // Mobile nav
  var navToggle = document.querySelector('[data-nav-toggle]');
  var menu = document.querySelector('[data-menu]');
  if (navToggle && menu) {
    navToggle.addEventListener('click', function () {
      var open = menu.getAttribute('data-open') === 'true';
      menu.setAttribute('data-open', open ? 'false' : 'true');
      navToggle.setAttribute('aria-label', open ? '메뉴 열기' : '메뉴 닫기');
      navToggle.setAttribute('aria-expanded', open ? 'false' : 'true');
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && menu.dataset.open === 'true') {
        navToggle.click();
        navToggle.focus();
      }
    });
    menu.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') {
        menu.setAttribute('data-open', 'false');
        navToggle.setAttribute('aria-expanded', 'false');
        navToggle.setAttribute('aria-label', '메뉴 열기');
      }
    });
  }

  // Minimal inline icon paths for tool rail
  var IC = {
    move: '<path d="M12 2v20M2 12h20M15 19l-3 3-3-3M19 9l3 3-3 3M5 9l-3 3 3 3M9 5l3-3 3 3"/>',
    select: '<path d="M5 3l14 9-7 1-3 7z"/>',
    brush: '<path d="M10 17L21 6a1.4 1.4 0 0 0-2-2L8 15"/><path d="M6.5 21A3.5 3.5 0 1 0 3 17.5a2.6 2.6 0 0 1-.7 1.8A1 1 0 0 0 3 21z"/>',
    eraser: '<path d="M21 21H8l-4-4a2 2 0 0 1 0-2.8l10-10a2 2 0 0 1 2.8 0l5 5a2 2 0 0 1 0 2.8L12.8 21"/><path d="m5 11 8.8 8.8"/>',
    adjust: '<path d="M4 6h16M4 12h16M4 18h16"/><circle cx="9" cy="6" r="2"/><circle cx="15" cy="12" r="2"/><circle cx="11" cy="18" r="2"/>',
    text: '<path d="M12 4v16M5 7V5h14v2M9 20h6"/>',
    line: '<path d="M4 20L20 4"/>',
    circle: '<circle cx="12" cy="12" r="8"/>',
    trim: '<circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M20 4L8.1 15.9M14.5 14.5L20 20M8.1 8.1L12 12"/>',
    dim: '<path d="M3 16l13-13 5 5L8 21zM9 10l2 2M12 7l2 2M6 13l2 2"/>',
    audio: '<path d="M2 10v4M6 7v10M10 4v16M14 8v8M18 6v12M22 10v4"/>',
    trans: '<circle cx="9" cy="12" r="6"/><circle cx="15" cy="12" r="6"/>',
    hand: '<path d="M18 11V6a2 2 0 0 0-4 0v4M14 10V4a2 2 0 0 0-4 0v6M10 10V6a2 2 0 0 0-4 0v8c0 4 3 7 7 7h1c3 0 6-2 6-6v-4a2 2 0 0 0-2-2z"/>',
    mark: '<path d="M9 11l-5 5v3h7l3-3M14 4l6 6-8 8-6-6z"/>',
    pen: '<path d="M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>',
    note: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
    page: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/>',
    sign: '<path d="M3 19h18M4 15c3-8 6 4 9-5 2 6 4 2 7 3"/>'
  };
  function ic(k) {
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (IC[k] || IC.select) + '</svg>';
  }

  // 4 Hero SVG Artworks — ALL depicting the SAME "설악산 여행" story!
  var heroArt = {
    photo: [
      '<svg viewBox="0 0 640 400" preserveAspectRatio="xMidYMid slice" role="img" aria-label="설악산 산장 여행 표지 그림 일러스트">',
      '<defs>',
      '<linearGradient id="pSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#8fcdfb"/><stop offset="46%" stop-color="#e3f4ff"/><stop offset="76%" stop-color="#d89c78"/><stop offset="100%" stop-color="#b47864"/></linearGradient>',
      '<linearGradient id="pRock" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#668eaf"/><stop offset="100%" stop-color="#395a83"/></linearGradient>',
      '<linearGradient id="pRidge" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#3179a8"/><stop offset="100%" stop-color="#204772"/></linearGradient>',
      '<linearGradient id="pLake" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#d4a080"/><stop offset="32%" stop-color="#5c98c6"/><stop offset="100%" stop-color="#174780"/></linearGradient>',
      '<linearGradient id="pMist" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#faf4e8" stop-opacity="0.62"/><stop offset="100%" stop-color="#faf4e8" stop-opacity="0"/></linearGradient>',
      '</defs>',
      '<rect width="640" height="400" fill="url(#pSky)"/>',
      '<circle cx="478" cy="116" r="30" fill="#fffaf0"/>',
      '<circle cx="478" cy="116" r="46" fill="#fbe8c4" opacity="0.34"/>',
      // Distant clouds
      '<path d="M40 82 C92 70 160 72 214 84 C166 94 102 96 40 82Z" fill="#fff9ef" opacity="0.62"/>',
      '<path d="M388 64 C446 52 518 54 576 68 C524 76 446 78 388 64Z" fill="#fff9ef" opacity="0.52"/>',
      // Iconic granite ridge (울산바위 느낌)
      '<path d="M0 232 L54 196 L94 210 L146 154 L182 178 L218 124 L256 146 L292 108 L334 152 L378 136 L416 178 L462 152 L516 184 L574 148 L640 190 L640 310 L0 310 Z" fill="url(#pRock)"/>',
      // Granite cliff light facets
      '<path d="M292 108 L314 148 L294 158 L272 134 Z" fill="#f3dfc2" opacity="0.28"/>',
      '<path d="M218 124 L240 158 L216 164 Z" fill="#f3dfc2" opacity="0.24"/>',
      '<path d="M574 148 L608 182 L580 180 Z" fill="#f3dfc2" opacity="0.26"/>',
      '<path d="M0 218 Q170 202 340 220 T640 208 L640 264 L0 264 Z" fill="url(#pMist)"/>',
      // Mid wooded ridge
      '<path d="M0 250 C70 218 148 228 214 242 C282 256 348 222 426 232 C498 242 566 212 640 236 L640 326 L0 326 Z" fill="url(#pRidge)"/>',
      // Pond reflection
      '<rect x="0" y="274" width="640" height="126" fill="url(#pLake)"/>',
      '<path d="M446 276 L510 276 L526 392 L430 392 Z" fill="#fae5bd" opacity="0.34"/>',
      '<g fill="#fff6e0" opacity="0.62"><rect x="452" y="286" width="52" height="2.4"/><rect x="460" y="298" width="38" height="2"/><rect x="444" y="314" width="68" height="2.4"/><rect x="456" y="330" width="44" height="2"/></g>',
      // Mountain Shelter (설악산 산장 — matches CAD floorplan!)
      '<g transform="translate(152 250)">',
      '<rect x="0" y="18" width="96" height="26" fill="#2c3e3b"/>',
      '<rect x="12" y="22" width="18" height="12" fill="#f5c67a" opacity="0.9"/>',
      '<rect x="38" y="22" width="18" height="12" fill="#f5c67a" opacity="0.72"/>',
      '<rect x="66" y="20" width="24" height="24" fill="#172422"/>',
      '<path d="M-8 19 L48 0 L104 19 Z" fill="#16211f"/>',
      '<rect x="86" y="42" width="44" height="4" fill="#3a2f26"/>',
      '<rect x="92" y="46" width="3" height="14" fill="#1a1714"/>',
      '<rect x="122" y="46" width="3" height="14" fill="#1a1714"/>',
      '</g>',
      // Foreground bank + ridge pines
      '<path d="M0 302 C88 286 176 290 264 318 C326 338 380 370 434 400 L0 400 Z" fill="#11335b"/>',
      '<path d="M510 400 C548 364 594 342 640 330 L640 400 Z" fill="#0a2440"/>',
      // Pine silhouettes
      '<g fill="#0a2440">',
      '<path d="M62 396 C62 332 58 278 68 232 C74 206 84 190 92 174 L97 176 C88 200 79 224 75 256 C69 306 74 352 75 396 Z"/>',
      '<ellipse cx="92" cy="172" rx="34" ry="11"/><ellipse cx="118" cy="194" rx="28" ry="9"/><ellipse cx="46" cy="202" rx="26" ry="9"/>',
      '<path d="M568 352 L572 308 L576 352 Z"/><polygon points="572,286 556,314 588,314"/><polygon points="572,302 552,330 592,330"/>',
      '</g>',
      // Vermilion S Pen brush mark accent
      '<path d="M352 192 C398 172 446 168 504 182" fill="none" stroke="#b04114" stroke-width="3.5" stroke-linecap="round" stroke-dasharray="1 9" opacity="0.88"/>',
      // Editable Korean title layer with crisp teal bounding box
      '<text x="342" y="108" font-size="44" font-weight="900" fill="#161614" letter-spacing="-2">설악산</text>',
      '<text x="344" y="132" font-size="13" font-weight="700" fill="var(--art-blue)">2026 가을 · 산장 스케치</text>',
      '<rect x="330" y="64" width="144" height="78" fill="none" stroke="var(--art-blue)" stroke-width="1.6" stroke-dasharray="5 3"/>',
      '<rect x="325" y="59" width="9" height="9" fill="#ffffff" stroke="var(--art-blue)" stroke-width="1.6"/>',
      '<rect x="469" y="59" width="9" height="9" fill="#ffffff" stroke="var(--art-blue)" stroke-width="1.6"/>',
      '<rect x="325" y="137" width="9" height="9" fill="#ffffff" stroke="var(--art-blue)" stroke-width="1.6"/>',
      '<rect x="469" y="137" width="9" height="9" fill="#ffffff" stroke="var(--art-blue)" stroke-width="1.6"/>',
      '</svg>'
    ].join(''),

    cad: [
      '<svg viewBox="0 0 640 400" preserveAspectRatio="xMidYMid meet" role="img" aria-label="설악산 산장 평면도 2D CAD 도면">',
      '<rect width="640" height="400" fill="#faf9f6"/>',
      // Fine drafting grid
      '<g stroke="#e6e3da" stroke-width="0.7">',
      Array.from({length: 17}, function(_, i){ return '<line x1="' + (i * 40) + '" y1="0" x2="' + (i * 40) + '" y2="400"/>'; }).join(''),
      Array.from({length: 11}, function(_, i){ return '<line x1="0" y1="' + (i * 40) + '" x2="640" y2="' + (i * 40) + '"/>'; }).join(''),
      '</g>',
      // Pond dashed contour (matches Photo)
      '<path d="M40 330 Q200 302 360 326 T610 312" fill="none" stroke="var(--art-blue)" stroke-width="1" stroke-dasharray="5 4" opacity="0.5"/>',
      '<text x="530" y="340" font-size="11" fill="var(--art-blue)" font-weight="700">연못 방향 ↓</text>',
      // Outer walls (double line)
      '<rect x="112" y="76" width="320" height="204" fill="#ffffff" stroke="#161614" stroke-width="2.4"/>',
      '<rect x="122" y="86" width="300" height="184" fill="none" stroke="#161614" stroke-width="1.2"/>',
      // Veranda Deck (전망 데크)
      '<rect x="432" y="100" width="96" height="156" fill="#f2f0eb" stroke="#161614" stroke-width="1.5"/>',
      '<g stroke="#c7c3b8" stroke-width="1">',
      Array.from({length: 9}, function(_, i){ return '<line x1="' + (442 + i * 10) + '" y1="100" x2="' + (442 + i * 10) + '" y2="256"/>'; }).join(''),
      '</g>',
      // Interior partition
      '<line x1="286" y1="86" x2="286" y2="178" stroke="#161614" stroke-width="2"/>',
      '<line x1="286" y1="224" x2="286" y2="270" stroke="#161614" stroke-width="2"/>',
      // Door swing arcs
      '<path d="M286 178 A46 46 0 0 1 332 224" fill="none" stroke="var(--art-blue)" stroke-width="1.2"/>',
      '<line x1="286" y1="178" x2="332" y2="178" stroke="var(--art-blue)" stroke-width="1.6"/>',
      // Main entrance swing
      '<path d="M180 280 A40 40 0 0 0 220 240" fill="none" stroke="var(--art-blue)" stroke-width="1.2"/>',
      '<line x1="220" y1="280" x2="220" y2="240" stroke="var(--art-blue)" stroke-width="1.6"/>',
      // Furniture: table + stove + bunks
      '<rect x="148" y="114" width="102" height="58" fill="#faf9f6" stroke="#5c5a54" stroke-width="1.2"/>',
      '<circle cx="199" cy="143" r="8" fill="none" stroke="#5c5a54" stroke-width="1"/>',
      '<rect x="314" y="102" width="90" height="36" fill="#faf9f6" stroke="#5c5a54" stroke-width="1.2"/>',
      '<line x1="314" y1="120" x2="404" y2="120" stroke="#5c5a54" stroke-width="0.9"/>',
      '<circle cx="148" cy="240" r="14" fill="#fbece4" stroke="#b04114" stroke-width="1.5"/>',
      '<text x="148" y="244" font-size="9" font-weight="700" fill="#b04114" text-anchor="middle">난로</text>',
      // Vermilion construction axis & snap line (matches advice!)
      '<line x1="76" y1="178" x2="564" y2="178" stroke="#b04114" stroke-width="1.1" stroke-dasharray="10 4 2 4"/>',
      '<line x1="286" y1="36" x2="286" y2="320" stroke="#b04114" stroke-width="1.1" stroke-dasharray="10 4 2 4"/>',
      '<rect x="281" y="173" width="10" height="10" fill="#ffffff" stroke="#b04114" stroke-width="2"/>',
      '<circle cx="432" cy="178" r="5" fill="none" stroke="var(--art-blue)" stroke-width="1.8"/>',
      // Labels
      '<text x="199" y="198" font-size="14" font-weight="800" fill="#161614" text-anchor="middle">대청 · 식탁</text>',
      '<text x="358" y="218" font-size="14" font-weight="800" fill="#161614" text-anchor="middle">쉼터</text>',
      '<text x="480" y="176" font-size="12" font-weight="800" fill="#161614" text-anchor="middle">전망 데크</text>',
      '<text x="480" y="192" font-size="10" fill="#5c5a54" text-anchor="middle">2,400 mm</text>',
      '<text x="198" y="299" font-size="10" font-weight="700" fill="var(--art-blue)" text-anchor="middle">주 출입</text>',
      // Dimension lines
      '<g stroke="#5c5a54" stroke-width="1">',
      '<line x1="112" y1="54" x2="432" y2="54"/><line x1="112" y1="46" x2="112" y2="62"/><line x1="432" y1="46" x2="432" y2="62"/>',
      '<line x1="88" y1="76" x2="88" y2="280"/><line x1="80" y1="76" x2="96" y2="76"/><line x1="80" y1="280" x2="96" y2="280"/>',
      '</g>',
      '<text x="272" y="48" font-size="11" font-weight="700" fill="#161614" text-anchor="middle">8,000</text>',
      '<text x="72" y="182" font-size="11" font-weight="700" fill="#161614" text-anchor="middle" transform="rotate(-90 72 182)">5,200</text>',
      // Title block + Compass
      '<g transform="translate(556 54)">',
      '<circle cx="0" cy="0" r="18" fill="#ffffff" stroke="#161614" stroke-width="1.2"/>',
      '<polygon points="0,-14 -5,4 0,0 5,4" fill="#b04114"/>',
      '<text x="0" y="14" font-size="8" font-weight="800" fill="#161614" text-anchor="middle">N</text>',
      '</g>',
      '<g transform="translate(46 350)">',
      '<rect width="236" height="36" fill="#ffffff" stroke="#161614" stroke-width="1.2"/>',
      '<text x="12" y="16" font-size="11" font-weight="800" fill="#161614">설악산 산장 평면도 (축척 1:100)</text>',
      '<text x="12" y="30" font-size="9.5" fill="#5c5a54">단위: mm · 도면층: 벽체 / 문·창 / 치수</text>',
      '</g>',
      '</svg>'
    ].join(''),

    film: [
      '<svg viewBox="0 0 640 400" preserveAspectRatio="xMidYMid meet" role="img" aria-label="설악산 여행 영상 편집 타임라인">',
      '<rect width="640" height="400" fill="#151715"/>',
      // Preview Monitor Frame
      '<rect x="76" y="16" width="488" height="222" fill="#0d0f0d" stroke="#313530" stroke-width="1.5"/>',
      // Mountain trip frame inside monitor
      '<svg x="78" y="18" width="484" height="218" viewBox="0 0 640 300" preserveAspectRatio="xMidYMid slice">',
      '<rect width="640" height="300" fill="#e3f4ff"/>',
      '<circle cx="480" cy="86" r="24" fill="#fffaf0"/>',
      '<path d="M0 198 L120 128 L210 162 L308 92 L416 154 L526 112 L640 168 V300 H0Z" fill="#375153"/>',
      '<path d="M0 228 C120 186 240 218 360 198 S540 180 640 210 V300 H0Z" fill="#19423f"/>',
      '<rect x="180" y="190" width="54" height="18" fill="#20312e"/>',
      '<path d="M174 191 L207 176 L240 191 Z" fill="#101a18"/>',
      '<rect x="190" y="194" width="10" height="8" fill="#f5c67a"/>',
      '</svg>',
      // Safe frame guides + Subtitle
      '<rect x="108" y="34" width="424" height="186" fill="none" stroke="#faf9f6" stroke-width="0.7" stroke-dasharray="4 4" opacity="0.4"/>',
      '<rect x="182" y="196" width="276" height="28" rx="3" fill="#161614" fill-opacity="0.82"/>',
      '<text x="320" y="215" font-size="14" font-weight="700" fill="#faf9f6" text-anchor="middle">01. 해 뜨기 전, 설악산 능선 길</text>',
      // Timecode & Transport Bar
      '<rect x="0" y="246" width="640" height="28" fill="#1f221f"/>',
      '<text x="16" y="264" font-size="11" font-weight="700" fill="#4ec2b6" font-family="monospace">00:00:18:12</text>',
      '<text x="320" y="264" font-size="10" fill="#a6a39a" text-anchor="middle">24fps · 1920×1080</text>',
      '<text x="624" y="264" font-size="10" fill="#a6a39a" text-anchor="end">00:00:45:00</text>',
      // Timeline Ruler
      '<rect x="0" y="274" width="640" height="20" fill="#191b19"/>',
      '<g fill="#88857d" font-size="9" font-family="monospace">',
      '<text x="92" y="287">00:00</text><text x="202" y="287">00:10</text><text x="312" y="287">00:20</text><text x="422" y="287">00:30</text><text x="532" y="287">00:40</text>',
      '</g>',
      // Track Labels + Clips
      '<rect x="0" y="294" width="84" height="32" fill="#232623"/><text x="14" y="314" font-size="11" font-weight="700" fill="#d9d6ce">글자</text>',
      '<rect x="0" y="328" width="84" height="34" fill="#232623"/><text x="14" y="349" font-size="11" font-weight="700" fill="#d9d6ce">영상</text>',
      '<rect x="0" y="364" width="84" height="34" fill="#232623"/><text x="14" y="385" font-size="11" font-weight="700" fill="#d9d6ce">소리</text>',
      // Subtitle clip
      '<rect x="136" y="298" width="214" height="24" rx="2" fill="#3a4c49" stroke="#4ec2b6" stroke-width="1"/>',
      '<text x="146" y="314" font-size="10.5" font-weight="700" fill="#f0eee9">자막: 능선 길 오프닝</text>',
      // Video clips
      '<rect x="88" y="332" width="128" height="26" rx="2" fill="var(--art-blue)"/>',
      '<text x="98" y="349" font-size="10.5" font-weight="700" fill="#faf9f6">새벽 출발</text>',
      '<rect x="220" y="332" width="154" height="26" rx="2" fill="#1b5968"/>',
      '<text x="230" y="349" font-size="10.5" font-weight="700" fill="#faf9f6">울산바위 능선</text>',
      '<rect x="378" y="332" width="124" height="26" rx="2" fill="var(--art-blue)"/>',
      '<text x="388" y="349" font-size="10.5" font-weight="700" fill="#faf9f6">산장 휴식</text>',
      '<rect x="506" y="332" width="120" height="26" rx="2" fill="#2a5a4d"/>',
      '<text x="516" y="349" font-size="10.5" font-weight="700" fill="#faf9f6">하산 풍경</text>',
      // Audio waveform clip
      '<rect x="88" y="368" width="538" height="26" rx="2" fill="#3b3328" stroke="#9e7a48" stroke-width="1"/>',
      Array.from({length: 62}, function(_, i){
        var h = 4 + Math.abs(Math.sin(i * 0.7) * Math.cos(i * 0.19)) * 18;
        return '<rect x="' + (96 + i * 8.4) + '" y="' + (381 - h / 2) + '" width="2.4" height="' + h + '" fill="#e3b16c" opacity="0.85"/>';
      }).join(''),
      // Vermilion Playhead
      '<line x1="286" y1="274" x2="286" y2="400" stroke="#b04114" stroke-width="2.2"/>',
      '<polygon points="278,274 294,274 286,284" fill="#b04114"/>',
      '</svg>'
    ].join(''),

    pdf: [
      '<svg viewBox="0 0 640 400" preserveAspectRatio="xMidYMid meet" role="img" aria-label="주석을 단 설악산 여행 안내서 PDF 화면">',
      '<rect width="640" height="400" fill="#e6e3dc"/>',
      // Left Page
      '<rect x="52" y="18" width="260" height="364" fill="#ffffff" stroke="#c8c4b8" stroke-width="1.2"/>',
      '<svg x="68" y="34" width="228" height="104" viewBox="0 0 300 130" preserveAspectRatio="xMidYMid slice">',
      '<rect width="300" height="130" fill="#e3f4ff"/>',
      '<circle cx="230" cy="40" r="14" fill="#fffaf0"/>',
      '<path d="M0 96 L58 58 L108 78 L162 38 L220 74 L268 48 L300 68 V130 H0Z" fill="#3c5657"/>',
      '<path d="M0 108 C70 92 140 106 210 96 S270 90 300 102 V130 H0Z" fill="#184340"/>',
      '</svg>',
      '<text x="68" y="166" font-size="18" font-weight="900" fill="#161614">설악산 산장 안내</text>',
      '<text x="68" y="186" font-size="10.5" font-weight="700" fill="var(--art-blue)">2026 가을 여행 · 1박 2일 일정</text>',
      // Highlighter bar
      '<rect x="66" y="202" width="184" height="14" fill="#fce477" opacity="0.88"/>',
      '<g fill="#8c8980">',
      '<rect x="68" y="206" width="178" height="5"/><rect x="68" y="224" width="220" height="4.5"/><rect x="68" y="238" width="206" height="4.5"/><rect x="68" y="252" width="164" height="4.5"/>',
      '</g>',
      '<text x="68" y="286" font-size="12" font-weight="800" fill="#161614">1. 등반 코스 요약</text>',
      '<g fill="#9e9b92"><rect x="68" y="298" width="222" height="4.5"/><rect x="68" y="312" width="212" height="4.5"/><rect x="68" y="326" width="194" height="4.5"/><rect x="68" y="340" width="142" height="4.5"/></g>',
      '<text x="182" y="370" font-size="9" fill="#8c8980" text-anchor="middle">- 1 -</text>',
      // Right Page
      '<rect x="328" y="18" width="260" height="364" fill="#ffffff" stroke="#c8c4b8" stroke-width="1.2"/>',
      '<text x="348" y="54" font-size="13" font-weight="800" fill="#161614">2. 준비물 점검표</text>',
      '<g fill="none" stroke="#5c5a54" stroke-width="1.3">',
      '<rect x="348" y="72" width="12" height="12"/><rect x="348" y="98" width="12" height="12"/><rect x="348" y="124" width="12" height="12"/><rect x="348" y="150" width="12" height="12"/>',
      '</g>',
      '<g fill="none" stroke="var(--art-blue)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">',
      '<path d="M350 78l3 3 6-7"/><path d="M350 104l3 3 6-7"/><path d="M350 130l3 3 6-7"/>',
      '</g>',
      '<g font-size="11" fill="#363531" font-weight="600">',
      '<text x="368" y="82">방풍 재킷 · 여벌 양말</text><text x="368" y="108">보온병 · 행동식</text><text x="368" y="134">헤드랜턴 · 보조 배터리</text><text x="368" y="160">산장 예약 확인증</text>',
      '</g>',
      // Vermilion S Pen handwritten annotation + circle + arrow
      '<ellipse cx="426" cy="156" rx="76" ry="16" fill="none" stroke="#b04114" stroke-width="2"/>',
      '<path d="M498 164 C520 182 522 198 504 210" fill="none" stroke="#b04114" stroke-width="1.8" stroke-linecap="round"/>',
      '<polygon points="498,213 509,212 503,204" fill="#b04114"/>',
      '<rect x="378" y="216" width="178" height="44" fill="#fbece4" stroke="#e4b6a1" stroke-width="1.2"/>',
      '<text x="390" y="235" font-size="11" font-weight="800" fill="#b04114">일출 06:12 확인!</text>',
      '<text x="390" y="250" font-size="9.5" fill="#7d3111">S펜 메모 · 전날 저녁 점검</text>',
      // Signature block
      '<line x1="348" y1="326" x2="556" y2="326" stroke="#dcd9d0" stroke-width="1"/>',
      '<text x="348" y="344" font-size="10" fill="#5c5a54" font-weight="700">작성자 확인 서명</text>',
      '<path d="M442 346 C450 326 462 354 474 334 C482 322 486 346 498 336 C508 328 518 342 532 332" fill="none" stroke="var(--art-blue)" stroke-width="2.2" stroke-linecap="round"/>',
      '<text x="458" y="370" font-size="9" fill="#8c8980" text-anchor="middle">- 2 -</text>',
      '</svg>'
    ].join('')
  };

  var heroModes = {
    photo: {
      doc: '설악산 여행.psd',
      state: '저장됨',
      tools: [['이동','move'],['선택','select'],['브러시','brush'],['지우개','eraser'],['보정','adjust'],['글자','text']],
      activeTool: 2,
      tabs: ['레이어','색상'],
      rows: [['제목 글자','100%','var(--art-blue)',true],['산장·능선','100%','#3179a8',false],['노을 빛','74%','#d89c78',false],['하늘 배경','100%','#e3f4ff',false]],
      ctx: ['크기 36px','불투명 85%','필압']
    },
    cad: {
      doc: '설악산 산장.dxf',
      state: '직교 켜짐',
      tools: [['선택','select'],['선','line'],['원','circle'],['자르기','trim'],['치수','dim'],['글자','text']],
      activeTool: 4,
      tabs: ['도면층','특성'],
      rows: [['벽체','0.4mm','#161614',true],['문·창','0.2mm','var(--art-blue)',false],['치수·축','0.15mm','#b04114',false],['전망 데크','0.2mm','#5c5a54',false]],
      ctx: ['스냅 켜짐','선형 치수','mm']
    },
    film: {
      doc: '설악산 기록.film',
      state: '00:18',
      tools: [['선택','select'],['자르기','trim'],['글자','text'],['색','adjust'],['소리','audio'],['전환','trans']],
      activeTool: 1,
      tabs: ['미디어','효과'],
      rows: [['새벽 출발','00:08','var(--art-blue)',false],['울산바위','00:12','#1b5968',true],['산장 휴식','00:11','var(--art-blue)',false],['하산 풍경','00:14','#2a5a4d',false]],
      ctx: ['여기서 자르기','자막 켜짐','24fps']
    },
    pdf: {
      doc: '설악산 안내서.pdf',
      state: '2쪽',
      tools: [['읽기','hand'],['형광펜','mark'],['펜','pen'],['메모','note'],['쪽 정리','page'],['서명','sign']],
      activeTool: 2,
      tabs: ['쪽','메모'],
      rows: [['1쪽 표지','완료','var(--art-pale)',false],['2쪽 점검','메모 1','#fbece4',true]],
      ctx: ['굵기 2.0px','주홍 펜','손바닥 무시']
    }
  };

  var curMode = 'photo';
  var curTool = 2;
  var padOpen = false;
  var tbScreen = document.getElementById('tb-screen');

  function renderPanel(rows) {
    document.getElementById('tb-rows').innerHTML = rows.map(function (r) {
      return '<div class="tb-row' + (r[3] ? ' on' : '') + '"><span class="tb-sw" style="background:' + r[2] + '"></span><span>' + r[0] + '</span><span class="tb-val">' + r[1] + '</span></div>';
    }).join('');
  }

  function renderHeroMode(mode) {
    curMode = mode;
    var m = heroModes[mode];
    curTool = m.activeTool;
    document.getElementById('tb-doc').textContent = m.doc;
    document.getElementById('tb-state').textContent = m.state;
    document.getElementById('tb-canvas').innerHTML = heroArt[mode];

    // Mode tabs
    tbScreen.querySelectorAll('.mode-switch button').forEach(function (b) {
      b.setAttribute('aria-pressed', b.dataset.mode === mode ? 'true' : 'false');
    });

    // Left rail
    var rail = document.getElementById('tb-rail');
    rail.innerHTML = m.tools.map(function (t, i) {
      return '<button type="button" data-ti="' + i + '" aria-pressed="' + (i === curTool ? 'true' : 'false') + '">' + ic(t[1]) + '<span>' + t[0] + '</span></button>';
    }).join('');

    // Right panel
    document.getElementById('tb-pan-h').innerHTML = m.tabs.map(function (t, i) {
      return '<button type="button" aria-pressed="' + (i === 0) + '" class="' + (i === 0 ? 'on' : '') + '">' + t + '</button>';
    }).join('');
    renderPanel(m.rows);

    // Bottom context bar
    document.getElementById('tb-ctx').innerHTML = m.ctx.map(function (c, i) {
      return '<span class="tb-opt' + (i === 0 ? ' on' : '') + '">' + c + '</span>';
    }).join('') + '<span class="tb-sp"></span><button type="button" class="tb-opt' + (padOpen ? ' on' : '') + '" id="tb-pad-btn" aria-pressed="' + (padOpen ? 'true' : 'false') + '">가상 키</button><span class="tb-done">완료</span>';

    document.getElementById('tb-pad-btn').addEventListener('click', function () {
      padOpen = !padOpen;
      document.getElementById('tb-pad').hidden = !padOpen;
      this.classList.toggle('on', padOpen);
      this.setAttribute('aria-pressed', padOpen ? 'true' : 'false');
    });
  }

  tbScreen.querySelector('.mode-switch').addEventListener('click', function (e) {
    var b = e.target.closest('button[data-mode]');
    if (!b) return;
    renderHeroMode(b.dataset.mode);
  });

  document.getElementById('tb-rail').addEventListener('click', function (e) {
    var b = e.target.closest('button[data-ti]');
    if (!b) return;
    curTool = Number(b.dataset.ti);
    document.querySelectorAll('#tb-rail button').forEach(function (el, i) {
      el.setAttribute('aria-pressed', i === curTool ? 'true' : 'false');
    });
  });

  var secondaryRows = {
    photo: [['하늘', '#b9dfff'], ['능선', '#536e83'], ['노을', '#efb576']],
    cad: [['축척', '1:100'], ['단위', 'mm'], ['각도', '90°']],
    film: [['전환', '디졸브'], ['색상', '따뜻하게'], ['음량', '85%']],
    pdf: [['1쪽', '이동 경로'], ['2쪽', '산장 위치'], ['3쪽', '준비물']]
  };
  document.getElementById('tb-pan-h').addEventListener('click', function (e) {
    var button = e.target.closest('button');
    if (!button) return;
    var secondary = button === this.lastElementChild;
    this.querySelectorAll('button').forEach(function (tab) {
      tab.classList.toggle('on', tab === button);
      tab.setAttribute('aria-pressed', String(tab === button));
    });
    var rows = secondary ? secondaryRows[curMode].map(function (pair) {
      return [pair[0], pair[1], curMode === 'photo' ? pair[1] : 'var(--t-ac)'];
    }) : heroModes[curMode].rows;
    renderPanel(rows);
  });

  document.getElementById('tb-dark-btn').addEventListener('click', function () {
    tbScreen.classList.toggle('is-dark');
  });

  renderHeroMode('photo');

  // Compact concept SVG previews for App Index detail sheet
  var miniLand = '<rect width="160" height="90" fill="#e3f4ff"/><circle cx="118" cy="26" r="10" fill="#fffaf0"/><path d="M0 58L32 32 56 48 82 22 114 54 134 40 160 56V90H0Z" fill="#4f6768"/><path d="M0 68C38 56 76 70 112 64S144 58 160 66V90H0Z" fill="#1e4d49"/>';
  var appArt = {
    photo: heroArt.photo,
    light: miniLand + '<line x1="80" y1="8" x2="80" y2="82" stroke="#faf9f6" stroke-width="1" stroke-dasharray="2 2"/>',
    vector: '<rect width="160" height="90" fill="#faf9f6"/><circle cx="80" cy="44" r="24" fill="#d99b52"/><path d="M80 64C58 55 58 31 80 19C102 31 102 55 80 64Z" fill="var(--art-blue)"/><line x1="56" y1="19" x2="104" y2="19" stroke="#161614" stroke-width=".8"/><rect x="78" y="17" width="4" height="4" fill="#fff" stroke="var(--art-blue)" stroke-width=".9"/>',
    ani: '<rect width="160" height="90" fill="#faf9f6"/><line x1="0" y1="68" x2="160" y2="68" stroke="#dcd9d0" stroke-width="1"/><g stroke="#161614" stroke-width="2.6" stroke-linecap="round" fill="none"><g opacity=".22"><circle cx="52" cy="30" r="5" fill="#d99b52" stroke-width="1"/><path d="M52 35V52M52 52L44 68M52 52L60 66"/></g><g opacity=".5"><circle cx="78" cy="29" r="5" fill="#d99b52" stroke-width="1"/><path d="M78 34V51M78 51L70 68M78 51L86 67"/></g><g><circle cx="106" cy="28" r="5" fill="#d99b52" stroke-width="1"/><path d="M106 33V50M106 50L97 68M106 50L115 66"/></g></g>',
    cad: heroArt.cad,
    solid: '<rect width="160" height="90" fill="#f2f0eb"/><path d="M80 14L118 32 80 50 42 32Z" fill="#7fc1ba" stroke="var(--art-blue)" stroke-width=".8"/><path d="M42 32L80 50V76L42 58Z" fill="#3a736e"/><path d="M118 32L80 50V76L118 58Z" fill="#1e4e4a"/><path d="M80 24V6M76 11L80 5L84 11" fill="none" stroke="#b04114" stroke-width="1.6"/>',
    texture: '<rect width="160" height="90" fill="#eae7df"/><path d="M80 14L118 33 80 52 42 33Z" fill="#d8a566"/><path d="M42 33L80 52V78L42 59Z" fill="#9a6432"/><path d="M118 33L80 52V78L118 59Z" fill="#bc7f44"/><circle cx="98" cy="54" r="9" fill="none" stroke="var(--art-blue)" stroke-width="1.2"/>',
    material: '<rect width="160" height="90" fill="#f2f0eb"/><path d="M36 28C50 28 48 44 62 44M36 64C50 64 48 48 62 48M94 46C106 46 106 30 118 30M94 46C106 46 106 62 118 62" fill="none" stroke="var(--art-blue)" stroke-width="1.4"/><rect x="10" y="16" width="26" height="22" fill="#fff" stroke="#5c5a54" stroke-width=".8"/><rect x="13" y="23" width="20" height="12" fill="#b04114" opacity=".8"/><rect x="10" y="52" width="26" height="22" fill="#fff" stroke="#5c5a54" stroke-width=".8"/><rect x="13" y="59" width="20" height="12" fill="#8e9491"/><rect x="62" y="34" width="32" height="24" fill="#fff" stroke="var(--art-blue)" stroke-width="1"/><rect x="65" y="42" width="26" height="13" fill="#94624d"/><rect x="118" y="18" width="30" height="22" fill="#fff" stroke="#5c5a54" stroke-width=".8"/><rect x="121" y="25" width="24" height="12" fill="#a65239"/><rect x="118" y="50" width="30" height="22" fill="#fff" stroke="#5c5a54" stroke-width=".8"/><rect x="121" y="57" width="24" height="12" fill="#7878c4"/>',
    film: heroArt.film,
    effect: '<rect width="160" height="90" fill="#161d1c"/><circle cx="80" cy="40" r="24" fill="none" stroke="#4ec2b6" stroke-width="1.1"/><text x="80" y="45" font-size="13" font-weight="900" fill="#faf9f6" text-anchor="middle">GREMARU</text><rect x="18" y="74" width="124" height="7" fill="#4ec2b6"/><polygon points="58,73 62,77.5 58,82 54,77.5" fill="#b04114"/>',
    sound: '<rect width="160" height="90" fill="#faf9f6"/>' + Array.from({length: 48}, function(_, i){
      var h = 6 + Math.abs(Math.sin(i * 0.8) * Math.cos(i * 0.24)) * 50;
      return '<rect x="' + (12 + i * 2.9) + '" y="' + (45 - h / 2) + '" width="1.7" height="' + h + '" fill="' + (i > 14 && i < 30 ? 'var(--art-blue)' : '#949188') + '"/>';
    }).join(''),
    loop: '<rect width="160" height="90" fill="#1a1c19"/>' + [0,1,2,3].map(function(r){
      var cols = [[0,4,8,12],[4,12],[0,2,4,6,8,10,12,14],[0,3,6,11]][r];
      var col = ['#b04114','#c9a24b','#4ec2b6','#7f70b8'][r];
      return Array.from({length:16}, function(_, i){
        return '<rect x="' + (12 + i * 8.6) + '" y="' + (14 + r * 16) + '" width="6.6" height="11" fill="' + (cols.indexOf(i) >= 0 ? col : '#2e312c') + '"/>';
      }).join('');
    }).join(''),
    word: '<rect width="160" height="90" fill="#eae7df"/><rect x="44" y="6" width="72" height="82" fill="#fff" stroke="#c8c4b8"/><text x="54" y="24" font-size="7" font-weight="800" fill="#161614">공간 활용 제안서</text><rect x="54" y="32" width="52" height="2" fill="#bbb8ae"/><rect x="54" y="38" width="52" height="2" fill="#bbb8ae"/><rect x="54" y="44" width="34" height="2" fill="#bbb8ae"/><text x="54" y="57" font-size="5.5" font-weight="700" fill="var(--art-blue)">1. 배경</text><rect x="54" y="62" width="52" height="2" fill="#bbb8ae"/><rect x="54" y="68" width="40" height="2" fill="var(--art-blue)"/>',
    grid: '<rect width="160" height="90" fill="#fff"/><rect x="0" y="0" width="160" height="12" fill="var(--art-pale)"/>' + [0,40,80,120].map(function(x){return '<line x1="'+x+'" y1="0" x2="'+x+'" y2="90" stroke="#dcd9d0" stroke-width=".7"/>';}).join('') + [12,26,40,54,68].map(function(y){return '<line x1="0" y1="'+y+'" x2="160" y2="'+y+'" stroke="#dcd9d0" stroke-width=".7"/>';}).join('') + '<rect x="120" y="12" width="40" height="14" fill="none" stroke="var(--art-blue)" stroke-width="1.5"/>' + [28,20,34,16].map(function(h, i){return '<rect x="'+(24+i*32)+'" y="'+(86-h*0.7)+'" width="18" height="'+(h*0.7)+'" fill="var(--art-blue)" opacity="'+(0.45+i*0.16)+'"/>';}).join(''),
    deck: '<rect width="160" height="90" fill="#eae7df"/><rect x="18" y="12" width="124" height="66" fill="#fff" stroke="#c8c4b8"/><rect x="18" y="12" width="42" height="66" fill="var(--art-blue)"/><text x="26" y="42" font-size="8.5" font-weight="900" fill="#fff">올해의</text><text x="26" y="54" font-size="8.5" font-weight="900" fill="#fff">계획</text><circle cx="76" cy="30" r="3.5" fill="#b04114"/><rect x="84" y="28" width="46" height="3" fill="#c8c4b8"/><circle cx="76" cy="46" r="3.5" fill="var(--art-blue)"/><rect x="84" y="44" width="38" height="3" fill="#c8c4b8"/><circle cx="76" cy="62" r="3.5" fill="#5c5a54"/><rect x="84" y="60" width="42" height="3" fill="#c8c4b8"/>',
    pdf: heroArt.pdf,
    design: '<rect width="160" height="90" fill="#eae7df"/><rect x="14" y="10" width="66" height="70" fill="#fff" stroke="#c8c4b8"/><rect x="80" y="10" width="66" height="70" fill="#fff" stroke="#c8c4b8"/><svg x="14" y="10" width="66" height="38" viewBox="0 0 160 90">' + miniLand + '</svg><text x="20" y="60" font-size="7.5" font-weight="800" fill="#161614">느린 산책</text><rect x="86" y="18" width="24" height="52" fill="#f2f0eb"/><rect x="115" y="18" width="24" height="24" fill="#b04114" opacity=".8"/><rect x="115" y="47" width="24" height="23" fill="var(--art-blue)"/>',
    fig: '<rect width="160" height="90" fill="#f2f0eb"/>' + [24,66,108].map(function(x, k){ return '<rect x="'+x+'" y="10" width="30" height="70" fill="#fff" stroke="#bdb9ae"/><rect x="'+(x+4)+'" y="16" width="22" height="5" fill="#161614"/>' + (k===2?'<rect x="'+(x+4)+'" y="25" width="22" height="22" fill="#d89c78"/>':'<rect x="'+(x+4)+'" y="25" width="22" height="8" fill="#eae7df"/><rect x="'+(x+4)+'" y="37" width="22" height="8" fill="#eae7df"/>') + '<rect x="'+(x+4)+'" y="67" width="22" height="8" fill="var(--art-blue)"/>'; }).join('') + '<path d="M54 71C61 71 59 42 66 42M96 42C102 42 101 34 108 34" fill="none" stroke="var(--art-blue)" stroke-width="1"/>'
  };

  // 18 Apps (10 Beta first, 6 Dev, 2 Deferred)
  var apps = [
    // Beta 10
    { id:'photo', ko:'포토', en:'Photo', cat:'그림·사진', status:'beta', short:'사진 보정과 그림 편집', desc:'갤럭시 탭과 S펜 필압에 맞춘 사진·그림 편집기입니다. 그리마루의 기준 앱으로 한글 입력과 공통 화면 전환을 다듬고 있습니다.', tools:'이동 · 선택 · 브러시 · 지우개 · 보정 · 글자', note:'0.23.1 시험판 공개. PSD 저장 확인과 앱 전환 시 작업 복구를 개선했습니다.' },
    { id:'cad', ko:'캐드', en:'Cad', cat:'설계·3D', status:'beta', short:'도면층·치수 기반 2D 평면도', desc:'선, 원, 자르기, 치수 기입으로 건축·기계 2D 도면을 다루는 캐드 앱입니다. 태블릿 가상 키 패드 우선 검증 대상입니다.', tools:'선택 · 선 · 원 · 자르기 · 치수 · 글자', note:'0.22.1 시험판 공개. 좌우 키패드, 한글 입력과 DXF 저장 복구를 개선했습니다.' },
    { id:'texture', ko:'텍스처', en:'Texture', cat:'설계·3D', status:'beta', short:'3D 표면 칠하기와 재질 레이어', desc:'3D 모형 위에 직접 거칠기, 금속성, 나무결 같은 표면 질감을 칠하는 텍스처 앱입니다.', tools:'칠하기 · 지우개 · 재질 · 마스크 · 도장 · 시점', note:'시험판 APK 공개됨. 한국어 번역과 최신 상류 반영 진행 중.' },
    { id:'material', ko:'머티리얼', en:'Material', cat:'설계·3D', status:'beta', short:'노드 연결로 만드는 절차적 재질', desc:'잡음, 무늬, 섞기 노드를 이어 붙여 벽돌·콘크리트·천 같은 반복 재질을 제작합니다.', tools:'선택 · 노드 · 연결 · 조절 · 미리보기 · 내보내기', note:'시험판 APK 공개됨. 한국어 번역 묶음은 후속 작업으로 준비 중.' },
    { id:'film', ko:'필름', en:'Film', cat:'영상·소리', status:'beta', short:'여행 영상 자르기와 자막 편집', desc:'영상 클립을 타임라인에서 자르고 이어 붙이며 자막과 배경 음악을 얹어 편집합니다.', tools:'선택 · 자르기 · 글자 · 색 · 소리 · 전환', note:'시험판 APK 공개됨. 폴더 출력과 한국어 반영 진행 중.' },
    { id:'effect', ko:'이펙트', en:'Effect', cat:'영상·소리', status:'beta', short:'키프레임 모션 그래픽과 합성', desc:'글자 움직임, 마스크, 빛·흐림 효과로 오프닝과 모션 그래픽을 만드는 합성 앱입니다.', tools:'선택 · 키프레임 · 글자 · 도형 · 효과 · 마스크', note:'시험판 APK 공개됨. 한국어 번역과 소리 출력 연결은 준비 중.' },
    { id:'sound', ko:'사운드', en:'Sound', cat:'영상·소리', status:'beta', short:'인터뷰 소리 편집과 믹싱', desc:'음성·악기 트랙을 자르고 이퀄라이저·압축 효과를 조절해 다듬는 오디오 편집 앱입니다.', tools:'선택 · 자르기 · 녹음 · 음량 · 효과 · 믹서', note:'시험판 APK 공개됨. 소리 출력 연결과 한국어 번역이 아직 완료되지 않음.' },
    { id:'grid', ko:'그리드', en:'Grid', cat:'문서·업무', status:'beta', short:'수식·표·차트 스프레드시트', desc:'숫자 입력, 수식 계산, 서식 정리, 막대·선 차트로 표 데이터를 다루는 앱입니다.', tools:'칸 · 입력 · 수식 · 모양 · 행·열 · 차트', note:'시험판 APK 공개됨. 저장 경로 개선과 부족한 한국어 문자열 보완 예정.' },
    { id:'deck', ko:'덱', en:'Deck', cat:'문서·업무', status:'beta', short:'발표 자료 구성과 시연', desc:'표지와 도식, 움직임 효과를 조합해 발표 자료를 만들고 S펜으로 시연하는 앱입니다.', tools:'선택 · 글자 · 넣기 · 움직임 · 슬라이드 · 발표', note:'시험판 APK 공개됨. 한국어 번역 구조와 저장 경로 처리 개선 예정.' },
    { id:'pdf', ko:'PDF', en:'Pdf', cat:'문서·업무', status:'beta', short:'형광펜·메모·서명·쪽 정리', desc:'문서와 계약서를 태블릿에서 읽고 S펜으로 형광펜·필기·서명을 남기는 PDF 앱입니다.', tools:'읽기 · 형광펜 · 펜 · 메모 · 쪽 정리 · 서명', note:'시험판 APK 공개됨. 한국어 묶음 반영과 클립보드·파일 대화상자 검증 중.' },
    // Dev 6
    { id:'light', ko:'라이트', en:'Light', cat:'그림·사진', status:'dev', short:'사진 라이브러리와 빛·색 보정', desc:'노출, 대비, 색온도와 마스크로 여러 장의 사진을 정리하고 보정하는 사진 현상 앱입니다.', tools:'빛 · 색 · 자르기 · 마스크 · 지우기 · 비교', note:'아직 APK 미제공. Android 셸 미연결, 폴더 기반 라이브러리 구조 정비 필요.' },
    { id:'vector', ko:'벡터', en:'Vector', cat:'그림·사진', status:'dev', short:'로고·아이콘 곡선 일러스트', desc:'도형, 펜, 경로 합치기로 로고와 인쇄용 그래픽을 깔끔하게 그리는 벡터 앱입니다.', tools:'선택 · 점 · 펜 · 도형 · 칠 · 합치기', note:'아직 APK 미제공. Android 셸과 한국어 번역 반영 작업이 남아 있음.' },
    { id:'solid', ko:'솔리드', en:'Solid', cat:'설계·3D', status:'dev', short:'스케치·돌출 기반 부품 설계', desc:'스케치에서 돌출·모깎기·구멍 작업을 거쳐 부품 형상을 만드는 매개변수 3D 모델러입니다.', tools:'선택 · 스케치 · 돌출 · 모깎기 · 구멍 · 시점', note:'아직 APK 미제공. 상류 저장소 확인과 Android 셸 연결 전 단계.' },
    { id:'word', ko:'워드', en:'Word', cat:'문서·업무', status:'dev', short:'제안서 쓰기와 검토 메모', desc:'보고서와 제안서를 작성하고 메모·변경 추적으로 검토하는 문서 편집기입니다.', tools:'글 · 문단 · 모양 · 넣기 · 펜 · 검토', note:'아직 APK 미제공. 한글 조합 입력 검증과 Android 셸 연결 필요.' },
    { id:'design', ko:'디자인', en:'Design', cat:'문서·업무', status:'dev', short:'소책자·안내지 출판 레이아웃', desc:'글틀·그림틀을 배치해 여러 쪽으로 구성된 인쇄물과 소책자를 편집하는 앱입니다.', tools:'선택 · 글틀 · 그림틀 · 도형 · 쪽 · 모양', note:'아직 APK 미제공. Android Rust 셸과 한국어 번역 미연결.' },
    { id:'fig', ko:'피그', en:'Fig', cat:'문서·업무', status:'dev', short:'화면 설계와 프로토타입 연결', desc:'휴대폰·태블릿 화면 틀을 배치하고 클릭 흐름을 이어 미리 보는 UI 설계 도구입니다.', tools:'선택 · 틀 · 도형 · 글자 · 연결 · 미리보기', note:'아직 APK 미제공. Android 셸 연결과 한국어 번역 작업 전 단계.' },
    // Deferred 2
    { id:'ani', ko:'애니', en:'Ani', cat:'그림·사진', status:'later', short:'2D 프레임·키프레임 애니메이션', desc:'겹쳐 보기와 타임라인을 이용해 손그림 움직임과 짧은 애니메이션을 만드는 도구입니다.', tools:'선택 · 연필 · 브러시 · 칠 · 키프레임 · 겹쳐 보기', note:'후순위 예정 (APK 미제공). 상류 초기 단계라 주요 앱 완료 후 Android 대응 검토.' },
    { id:'loop', ko:'루프', en:'Loop', cat:'영상·소리', status:'later', short:'패턴 시퀀서와 비트·작곡', desc:'드럼·베이스·신스 패턴을 찍고 배치해 음악 스케치를 만드는 루프 작곡 앱입니다.', tools:'패턴 · 건반 · 악기 · 배치 · 믹서 · 빠르기', note:'후순위 예정 (APK 미제공). 상류 초기 단계이며 소리 출력 구조 준비 후 검토.' }
  ];

  var statusLabel = { beta: '베타', dev: '준비 중', later: '후순위' };
  var compact = matchMedia('(max-width: 960px)');
  var state = { cat: 'all', betaOnly: false, selected: 'photo' };
  var listEl = document.getElementById('app-list');

  function svgBox(app) {
    return '<svg viewBox="0 0 160 90" preserveAspectRatio="' + (app.status === 'beta' && ['photo','cad','film','pdf'].indexOf(app.id) >= 0 ? 'xMidYMid meet' : 'xMidYMid slice') + '" role="img" aria-label="' + app.ko + ' 작업 화면 예시">' + (appArt[app.id] || '') + '</svg>';
  }

  // SVG paint servers need distinct IDs in the hero, detail panel and list.
  function illustration(app, prefix) {
    var art = appArt[app.id] || '';
    if (!art.startsWith('<svg')) return svgBox(app);
    return art.replace(/(id="|url\(#)p/g, '$1' + prefix + '-p');
  }

  function renderDetail(app) {
    if (!app) return;
    var isBeta = app.status === 'beta';
    document.getElementById('d-art').innerHTML = illustration(app, 'detail');
    document.getElementById('d-title').innerHTML = app.ko + '<small>' + app.en + ' · ' + app.cat + '</small>';
    var st = document.getElementById('d-status');
    st.className = 'app-status ' + (isBeta ? 'is-beta' : 'is-muted');
    st.textContent = statusLabel[app.status];
    document.getElementById('d-desc').textContent = app.desc;
    document.getElementById('d-tools').textContent = app.tools;
    document.getElementById('d-note').textContent = app.note;
    document.getElementById('d-foot').innerHTML = isBeta
      ? '<span style="font-size:12.5px;color:var(--muted);">공개 시험판</span><a class="detail-link" href="#download">베타 설치 안내 →</a>'
      : '<span class="detail-unavailable">현재 APK 미제공 (' + statusLabel[app.status] + ')</span>';
  }

  function rowHtml(app) {
    var isBeta = app.status === 'beta';
    var open = !compact.matches && app.id === state.selected;
    var artInner = illustration(app, 'row-' + app.id);
    return '<div class="app-item">' +
      '<button type="button" class="app-row' + (isBeta ? '' : ' is-muted') + '" data-app="' + app.id + '" aria-expanded="' + (open ? 'true' : 'false') + '">' +
        '<span class="app-name">' + app.ko + '<small>' + app.en + '</small></span>' +
        '<span class="app-desc-short">' + app.short + '</span>' +
        '<span class="app-status ' + (isBeta ? 'is-beta' : 'is-muted') + '">' + statusLabel[app.status] + '</span>' +
      '</button>' +
      '<div class="app-accordion" data-open="' + (open ? 'true' : 'false') + '">' +
        '<div style="aspect-ratio:16/9;background:var(--bg-alt);border:1px solid var(--line);margin:10px 0 12px;overflow:hidden;">' + artInner + '</div>' +
        '<p style="margin:0 0 10px;font-size:13.5px;color:var(--ink-2);line-height:1.5;">' + app.desc + '</p>' +
        '<p style="margin:0 0 6px;font-size:12.5px;color:var(--muted);"><strong>핵심 도구:</strong> ' + app.tools + '</p>' +
        '<p style="margin:0 0 12px;font-size:12.5px;color:var(--muted);"><strong>현재 상태:</strong> ' + app.note + '</p>' +
        (isBeta ? '<a class="detail-link" href="#download">베타 설치 안내 →</a>' : '<span class="detail-unavailable">현재 APK 미제공 (' + statusLabel[app.status] + ')</span>') +
      '</div>' +
    '</div>';
  }

  function renderList() {
    var filtered = apps.filter(function (a) {
      return (state.cat === 'all' || a.cat === state.cat) && (!state.betaOnly || a.status === 'beta');
    });
    if (!filtered.length) {
      listEl.innerHTML = '<p style="padding:24px 8px;color:var(--muted);font-size:14px;">조건에 맞는 앱이 없습니다.</p>';
      return;
    }
    if (!filtered.some(function (a) { return a.id === state.selected; })) {
      state.selected = filtered[0].id;
    }

    var betaItems = filtered.filter(function (a) { return a.status === 'beta'; });
    var restItems = filtered.filter(function (a) { return a.status !== 'beta'; });
    var html = '';
    if (betaItems.length) {
      html += '<div class="group-head is-beta"><span>시험용 베타 (' + betaItems.length + '종)</span><span>APK 공개</span></div>';
      html += betaItems.map(rowHtml).join('');
    }
    if (restItems.length) {
      html += '<div class="group-head"><span>준비 중 · 후순위 (' + restItems.length + '종)</span><span>APK 미제공</span></div>';
      html += restItems.map(rowHtml).join('');
    }
    listEl.innerHTML = html;

    var selApp = filtered.filter(function (a) { return a.id === state.selected; })[0];
    renderDetail(selApp);
  }

  listEl.addEventListener('click', function (e) {
    var row = e.target.closest('.app-row');
    if (!row) return;
    var collapse = compact.matches && row.getAttribute('aria-expanded') === 'true';
    state.selected = row.dataset.app;
    listEl.querySelectorAll('.app-row').forEach(function (button) {
      var show = !collapse && button === row;
      button.setAttribute('aria-expanded', String(show));
      button.nextElementSibling.dataset.open = String(show);
    });
    renderDetail(apps.find(function (app) { return app.id === state.selected; }));
    if (row.getBoundingClientRect().top < 60) row.scrollIntoView({block:'center'});
  });

  document.getElementById('cat-tabs').addEventListener('click', function (e) {
    var tab = e.target.closest('.cat-tab');
    if (!tab) return;
    state.cat = tab.dataset.cat;
    document.querySelectorAll('#cat-tabs .cat-tab').forEach(function (t) {
      t.setAttribute('aria-pressed', t === tab ? 'true' : 'false');
    });
    renderList();
  });

  document.getElementById('beta-only').addEventListener('click', function () {
    state.betaOnly = !state.betaOnly;
    this.setAttribute('aria-pressed', state.betaOnly ? 'true' : 'false');
    renderList();
  });

  compact.addEventListener('change', renderList);
  renderList();
})();
