export const DASHBOARD_HTML = `<!DOCTYPE html>
<html lang="es" class="dark">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>LATAM SimRacing Alliance — Live Timing Oficial</title>
  <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
  <link rel="icon" type="image/png" sizes="48x48" href="/favicon-48x48.png" />
  <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
  <link rel="icon" type="image/png" sizes="512x512" href="/android-chrome-512x512.png" />
  <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
  <link rel="shortcut icon" href="/favicon.ico" />

  <!-- Google Fonts: Chakra Petch (Display), Saira (Body), JetBrains Mono (Telemetría) -->
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Chakra+Petch:ital,wght@0,500;0,600;0,700;1,600;1,700&family=JetBrains+Mono:wght@400;500;600;700&family=Saira:wght@400;500;600;700&display=swap" rel="stylesheet">

  <!-- Tailwind CSS CDN -->
  <script src="https://cdn.tailwindcss.com"></script>
  <!-- Lucide Icons -->
  <script src="https://unpkg.com/lucide@latest"></script>

  <script>
    tailwind.config = {
      darkMode: 'class',
      theme: {
        extend: {
          fontFamily: {
            display: ['"Chakra Petch"', '"Arial Narrow"', 'Arial', 'sans-serif'],
            sans: ['Saira', '"Segoe UI"', 'Roboto', 'sans-serif'],
            mono: ['"JetBrains Mono"', 'ui-monospace', 'Consolas', 'monospace'],
          },
          colors: {
            lsa: {
              night: '#0B0B0C',
              alt: '#101012',
              well: '#0E0E10',
              deck: '#151517',
              deck2: '#1B1C1F',
              raise: '#1F2024',
              chip: '#26282D',
              wire: '#2A2C31',
              wire2: '#3A3D44',
              ink: '#F2F2F3',
              ink2: '#CFD1D5',
              mute: '#9A9DA4',
              mute2: '#8E9198',
              red: '#E10600',
              redtx: '#FF6B61',
              silver: '#C7CBD1',
              gold: '#F2B92B',
              green: '#33D17A',
              blue: '#1E6FE8',
              violet: '#A24BFF',
              bronze: '#C77B3B',
            }
          }
        }
      }
    };
  </script>

  <style>
    :root {
      /* Superficies (LSA Design System 2026) */
      --night: #0B0B0C;
      --alt: #101012;
      --well: #0E0E10;
      --deck: #151517;
      --deck-2: #1B1C1F;
      --raise: #1F2024;
      --chip: #26282D;
      --wire: #2A2C31;
      --wire-2: #3A3D44;

      /* Texto */
      --ink: #F2F2F3;
      --ink-2: #CFD1D5;
      --mute: #9A9DA4;
      --mute-2: #8E9198;

      /* Marca */
      --red: #E10600;
      --red-hi: #F0281C;
      --red-lo: #B80500;
      --red-tx: #FF6B61;
      --silver: #C7CBD1;
      --gold: #F2B92B;

      /* Estados */
      --green: #33D17A;
      --green-tx: #4ADE80;
      --blue: #1E6FE8;
      --blue-tx: #7FB0FF;
      --violet: #A24BFF;
      --violet-tx: #C9A2FF;
      --bronze: #C77B3B;

      /* Tipografía */
      --display: "Chakra Petch", "Arial Narrow", Arial, sans-serif;
      --body: "Saira", "Segoe UI", Roboto, Arial, sans-serif;
      --mono: "JetBrains Mono", ui-monospace, Consolas, monospace;

      /* Radios, sombras y movimiento */
      --gap: 14px;
      --r-xs: 8px;
      --r-sm: 10px;
      --r-md: 14px;
      --r-lg: 16px;
      --r-xl: 20px;
      --r-pill: 999px;
      --sh-pop: 0 24px 60px rgba(0, 0, 0, .55);
      --sh-float: 0 18px 40px rgba(0, 0, 0, .45);
      --ring: 0 0 0 3px rgba(225, 6, 0, .18);
      --car-trans: 0.52s;
    }

    body {
      background-color: var(--night);
      color: var(--ink);
      font-family: var(--body);
      overflow-x: clip;
      margin: 0;
      -webkit-font-smoothing: antialiased;
    }

    :focus-visible {
      outline: 0;
      box-shadow: var(--ring);
    }

    ::-webkit-scrollbar { width: 6px; height: 6px; }
    ::-webkit-scrollbar-track { background: var(--night); }
    ::-webkit-scrollbar-thumb { background: var(--wire); border-radius: 4px; }
    ::-webkit-scrollbar-thumb:hover { background: var(--wire-2); }
    .no-scrollbar { scrollbar-width: none; -ms-overflow-style: none; }
    .no-scrollbar::-webkit-scrollbar { display: none; }

    /* Navbar sticky con vidrio (LSA 2026) */
    .site {
      position: sticky;
      top: 0;
      z-index: 60;
      background: linear-gradient(180deg, rgba(11, 11, 12, .82), rgba(11, 11, 12, .55));
      -webkit-backdrop-filter: blur(8px);
      backdrop-filter: blur(8px);
      transform: translateZ(0);
      border-bottom: 1px solid rgba(255, 255, 255, .06);
      transition: background .25s, box-shadow .25s, border-color .25s;
    }
    .site.sc {
      background: rgba(11, 11, 12, .85);
      border-bottom-color: rgba(42, 44, 49, .9);
      box-shadow: 0 12px 30px rgba(0, 0, 0, .35);
    }
    .site-nav-menu > a {
      font: 600 14px var(--body);
      color: var(--ink-2);
      border-radius: var(--r-pill);
      padding: 7px 14px;
      display: inline-flex;
      align-items: center;
      transition: background .15s, color .15s;
    }
    .site-nav-menu > a:hover {
      background: rgba(255, 255, 255, .07);
      color: #fff;
    }
    .site-nav-menu > a[aria-current="page"],
    .site-nav-menu .cur-page {
      background: rgba(255, 255, 255, .08);
      color: #fff;
    }

    /* Botones oficiales LSA 2026 */
    .btn {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      height: 38px;
      padding: 0 16px;
      border: 0;
      border-radius: var(--r-pill);
      font: 600 14px var(--display);
      letter-spacing: .01em;
      color: #fff;
      cursor: pointer;
      text-decoration: none;
      white-space: nowrap;
      transition: transform .15s, box-shadow .2s, filter .2s;
    }
    .btn:hover { transform: translateY(-1px); }
    .btn.red {
      background: linear-gradient(180deg, var(--red-hi), var(--red-lo));
      box-shadow: 0 0 0 1px rgba(255, 150, 140, .35) inset, 0 6px 20px rgba(225, 6, 0, .3);
    }
    .btn.red:hover {
      filter: brightness(1.08);
      box-shadow: 0 0 0 1px rgba(255, 170, 160, .6) inset, 0 10px 30px rgba(225, 6, 0, .5);
    }
    .btn.ghost {
      background: #24262B;
      box-shadow: 0 0 0 1px #3A3C42 inset;
    }
    .btn.ghost:hover { box-shadow: 0 0 0 1px var(--silver) inset; }

    /* Pills / tags de estado */
    .tag {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      font: 600 11.5px var(--body);
      padding: 2px 9px;
      border-radius: var(--r-pill);
      background: rgba(199, 203, 209, .1);
      color: var(--ink-2);
      box-shadow: inset 0 0 0 1px rgba(199, 203, 209, .18);
    }
    .tag.live { background: rgba(51, 209, 122, .12); color: var(--green-tx); box-shadow: inset 0 0 0 1px rgba(51, 209, 122, .35); }
    .tag.warn { background: rgba(242, 185, 43, .12); color: var(--gold); box-shadow: inset 0 0 0 1px rgba(242, 185, 43, .35); }
    .tag.done { background: rgba(30, 111, 232, .14); color: var(--blue-tx); box-shadow: inset 0 0 0 1px rgba(30, 111, 232, .4); }
    .tag.bad  { background: rgba(225, 6, 0, .12); color: var(--red-tx); box-shadow: inset 0 0 0 1px rgba(225, 6, 0, .4); }
    .tag.violet { background: rgba(162, 75, 255, .14); color: var(--violet-tx); box-shadow: inset 0 0 0 1px rgba(162, 75, 255, .4); }
    .tag.live::before {
      content: "";
      width: 7px;
      height: 7px;
      border-radius: 50%;
      background: var(--green);
      box-shadow: 0 0 8px var(--green);
      animation: lsaPulse 1.6s ease-in-out infinite;
    }
    @keyframes lsaPulse {
      0%, 100% { opacity: 1; }
      50% { opacity: .35; }
    }

    /* Superficies nivel 1 (tarjetas bento) */
    .card {
      background: linear-gradient(180deg, var(--deck-2), var(--deck));
      border: 1px solid var(--wire);
      border-radius: var(--r-lg);
      transition: border-color .15s, transform .15s;
    }
    .card.hot {
      background:
        radial-gradient(120% 120% at 100% 0%, rgba(225, 6, 0, .20), transparent 55%),
        linear-gradient(180deg, var(--deck-2), var(--deck));
    }

    /* Kicker / sobretítulo */
    .kick {
      font: 700 11px var(--display);
      letter-spacing: .12em;
      text-transform: uppercase;
      color: var(--mute);
    }

    /* Barra segmentada */
    .seg {
      display: flex;
      gap: 4px;
      padding: 4px;
      border-radius: var(--r-md);
      background: var(--well);
      border: 1px solid var(--wire);
    }

    /* Social circle buttons */
    .soc-btn {
      display: grid;
      place-items: center;
      width: 34px;
      height: 34px;
      border: 1px solid var(--wire);
      border-radius: var(--r-pill);
      color: var(--mute);
      transition: all .15s;
    }
    .soc-btn:hover {
      color: #fff;
      border-color: var(--silver);
      transform: scale(1.06);
    }

    /* Tabla de tiempos (tabular-nums + sticky + sectores + FLIP) */
    .tt {
      width: 100%;
      border-collapse: separate;
      border-spacing: 0;
      font: 400 14px var(--body);
      text-align: left;
    }
    .tt th {
      position: sticky;
      top: 0;
      z-index: 2;
      font: 600 11.5px var(--body);
      color: var(--mute-2);
      padding: 9px 6px;
      background: #151517;
      border-bottom: 1px solid var(--wire);
      white-space: nowrap;
    }
    .tt td {
      padding: 8px 6px;
      border-bottom: 1px solid rgba(42, 44, 49, .55);
      font-variant-numeric: tabular-nums;
      white-space: nowrap;
    }
    .tt tbody tr {
      transition: background .15s;
      cursor: pointer;
    }
    .tt tbody tr:hover td {
      background: rgba(199, 203, 209, .045);
    }
    .tt tbody tr.me td {
      background: rgba(225, 6, 0, .07);
    }
    .tt tbody tr.me td:first-child {
      box-shadow: inset 3px 0 0 var(--red);
    }
    @keyframes gainRow { from { background: rgba(51, 209, 122, .18); } to { background: transparent; } }
    @keyframes lossRow { from { background: rgba(225, 6, 0, .14); } to { background: transparent; } }
    .tt tbody tr.gain td { animation: gainRow 1.2s ease-out; }
    .tt tbody tr.loss td { animation: lossRow 1.2s ease-out; }

    .sec {
      display: inline-block;
      min-width: 44px;
      padding: 2px 5px;
      border-radius: 7px;
      text-align: center;
      font: 600 12px var(--display);
      font-variant-numeric: tabular-nums;
      background: rgba(242, 185, 43, .10);
      color: rgba(242, 185, 43, .75);
    }
    .sec.pb { background: rgba(51, 209, 122, .14); color: var(--green-tx); }
    .sec.sb { background: rgba(162, 75, 255, .20); color: var(--violet-tx); }
    .sec.inv { background: rgba(225, 6, 0, .12); color: var(--red-tx); text-decoration: line-through; }

    /* Responsive columnas de tabla */
    @media (max-width: 760px) {
      .tt .col-sec, .tt .col-int, .tt .col-hits { display: none; }
    }
    @media (max-width: 480px) {
      .tt .col-laps, .tt .col-last, .tt .col-speed { display: none; }
    }

    /* Telemetry Map Viewport & Smooth Markers (Carbono 2026) */
    .map-viewport {
      position: relative;
      width: 100%;
      height: 580px;
      background: radial-gradient(circle at center, #16171A 0%, #0B0B0C 100%);
      border-radius: var(--r-sm);
      overflow: hidden;
      display: flex;
      align-items: center;
      justify-content: center;
      user-select: none;
    }
    .map-grid-overlay {
      position: absolute;
      inset: 0;
      background-size: 32px 32px;
      background-image:
        linear-gradient(to right, rgba(255, 255, 255, 0.025) 1px, transparent 1px),
        linear-gradient(to bottom, rgba(255, 255, 255, 0.025) 1px, transparent 1px);
      pointer-events: none;
    }
    #map-zoom-layer {
      display: flex;
      align-items: center;
      justify-content: center;
      width: 100%;
      height: 100%;
      padding: 44px 28px;
      box-sizing: border-box;
      transition: transform 0.2s cubic-bezier(0.16, 1, 0.3, 1);
    }
    #map-wrapper {
      position: relative;
      display: inline-block;
      line-height: 0;
    }
    #map-img {
      display: block;
      max-width: 100%;
      max-height: 440px;
      width: auto;
      height: auto;
      object-fit: contain;
    }
    @media (max-width: 767px) {
      .map-viewport { height: 420px; }
      #map-zoom-layer { padding: 36px 24px; }
      #map-img { max-height: 312px; }
    }
    #map-markers-overlay {
      position: absolute;
      inset: 0;
      pointer-events: none;
    }

    /* Fluid Car Marker (60fps rAF GPU transform3d) */
    .car-marker {
      position: absolute;
      left: 0;
      top: 0;
      width: 0;
      height: 0;
      will-change: transform;
      z-index: 20;
      pointer-events: none;
    }
    .car-marker-dot {
      position: absolute;
      width: 13px;
      height: 13px;
      border-radius: 9999px;
      border: 2px solid var(--night);
      transform: translate(-50%, -50%);
      box-shadow: 0 0 6px currentColor;
    }
    .car-marker-tag {
      position: absolute;
      left: 10px;
      top: 0;
      transform: translateY(-50%);
      background: rgba(14, 14, 16, 0.94);
      border: 1px solid var(--wire);
      border-radius: 6px;
      padding: 1px 6px;
      display: flex;
      align-items: center;
      gap: 5px;
      white-space: nowrap;
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.65);
    }

    /* Crash pulse ring */
    .crash-marker {
      position: absolute;
      width: 0;
      height: 0;
      z-index: 30;
      pointer-events: none;
    }
    .crash-marker-ring {
      position: absolute;
      width: 38px;
      height: 38px;
      border-radius: 9999px;
      border: 2px solid var(--red);
      background: rgba(225, 6, 0, 0.25);
      transform: translate(-50%, -50%);
      animation: pingSlow 1.1s infinite;
    }
    @keyframes pingSlow {
      0% { transform: translate(-50%, -50%) scale(0.8); opacity: 1; }
      100% { transform: translate(-50%, -50%) scale(2.2); opacity: 0; }
    }

    @media (prefers-reduced-motion: reduce) {
      *:not(.car-marker), *::before, *::after {
        animation-duration: .01ms !important;
        animation-iteration-count: 1 !important;
        transition-duration: .01ms !important;
      }
    }
  </style>
</head>
<body class="min-h-screen flex flex-col selection:bg-lsa-red selection:text-white">

  <!-- CABECERA PRINCIPAL (Navbar vidrio sticky LSA 2026) -->
  <header class="site">
    <div class="max-w-[1620px] mx-auto px-4 sm:px-6 h-[88px] flex items-center justify-between md:grid md:grid-cols-[1fr_auto_1fr] gap-4">

      <!-- LOGO LSA HORIZONTAL TINTA BLANCA TRANSPARENTE -->
      <div class="flex items-center gap-4 md:justify-self-start">
        <a href="https://latamsimracing.com/" target="_blank" rel="noopener noreferrer" class="block shrink-0">
          <img
            src="/logo-horizontal.svg"
            alt="LATAM SimRacing Alliance"
            class="h-[82px] sm:h-[94px] w-auto object-contain"
          />
        </a>
      </div>

      <!-- NAVBAR (Siempre centrada y fija en escritorio) -->
      <nav class="hidden md:flex items-center gap-2 site-nav-menu md:justify-self-center">
        <a href="/" class="cur-page flex items-center gap-2" aria-current="page">
          <span class="relative flex h-2 w-2 shrink-0 items-center justify-center">
            <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-lsa-red opacity-75"></span>
            <span class="relative inline-flex rounded-full h-2 w-2 bg-lsa-red"></span>
          </span>
          <span>Assetto Corsa</span>
        </a>

        <a href="/acc" class="flex items-center gap-2">
          <span>Assetto Corsa Competizione</span>
        </a>
      </nav>

      <!-- ACCIONES -->
      <div class="flex items-center gap-3 md:justify-self-end">
        <a id="btn-join-cm" href="https://acstuff.club/s/q:race/online/join?ip=24.152.39.252&httpPort=8520&password=flV6UHgAHgEP" target="_blank" rel="noopener noreferrer" class="hidden sm:inline-flex btn red" title="Entrar a Pista directamente con Content Manager">
          <i data-lucide="zap" class="w-4 h-4"></i>
          <span>Entrar a pista</span>
        </a>

        <div class="flex items-center gap-2 pl-1 sm:pl-2 sm:border-l sm:border-lsa-wire">
          <a href="https://discord.gg/V9hq2EBSA" target="_blank" rel="noopener noreferrer" class="soc-btn" title="Discord Oficial LSA">
            <svg class="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994.021-.041.001-.09-.041-.106a13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.929 1.793 8.18 1.793 12.061 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.894.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.028zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z"/></svg>
          </a>
          <a href="https://www.instagram.com/latam_simracing_alliance/" target="_blank" rel="noopener noreferrer" class="soc-btn" title="Instagram Oficial LSA">
            <svg class="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
          </a>
        </div>
      </div>
    </div>

    <!-- SWITCHER MÓVIL DE LIVE TIMING (AC / ACC) -->
    <div class="md:hidden border-t border-lsa-wire/70 px-4 py-2 bg-[#0B0B0C]/80">
      <div class="seg grid grid-cols-2">
        <a href="/" aria-current="page" class="h-8 px-2 rounded-[10px] text-xs font-display font-semibold flex items-center justify-center gap-1.5 bg-lsa-raise text-white shadow">
          <span class="w-2 h-2 rounded-full bg-lsa-red animate-pulse"></span>
          Assetto Corsa
        </a>
        <a href="/acc" class="h-9 px-2 rounded-[10px] text-[11px] font-display font-semibold flex items-center justify-center text-center leading-tight text-lsa-mute hover:text-white">
          Assetto Corsa Competizione
        </a>
      </div>
    </div>
  </header>

  <!-- CONTENIDO PRINCIPAL (Bento 12-col) -->
  <main class="flex-1 max-w-[1620px] w-full mx-auto px-4 sm:px-6 py-5 space-y-4">

    <!-- HERO CIRCUIT & SESSION CARD (.card.hot) -->
    <section class="relative card hot overflow-hidden">
      <div id="hero-bg" class="absolute inset-0 bg-cover bg-center opacity-15 transition-all duration-700"></div>
      <div class="absolute inset-0 bg-gradient-to-r from-[#0B0B0C] via-[#0B0B0C]/90 to-[#0B0B0C]/70"></div>

      <div class="relative z-10 p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5">
        <div class="space-y-2.5">
          <div class="flex flex-wrap items-center gap-2">
            <span class="kick">Telemetría oficial</span>
            <div id="live-championship-pill" class="hidden items-center gap-1.5 tag warn">
              <i data-lucide="trophy" class="w-3.5 h-3.5"></i>
              <span id="live-championship-name">Campeonato oficial</span>
            </div>
            <span id="live-session-badge" class="tag live">Práctica</span>
            <span id="live-location-badge" class="tag">Cargando ubicación...</span>
            <span id="live-length-badge" class="tag font-mono" title="Longitud del trazado">-- km</span>
            <span class="tag font-mono tabular-nums">Hora: <strong id="live-updated-clock" class="text-white ml-1">--:--</strong></span>
          </div>

          <h1 id="live-track-title" class="font-display italic font-bold text-3xl sm:text-4xl text-white tracking-wide uppercase leading-none">
            Conectando con el servidor
          </h1>

          <!-- DETALLES CON TABULAR-NUMS -->
          <div class="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-lsa-mute pt-1">
            <span class="flex items-center gap-1.5 text-lsa-ink2">
              <i data-lucide="thermometer" class="w-3.5 h-3.5 text-lsa-mute"></i>
              Clima: <strong id="live-ambient" class="font-mono text-white tabular-nums">--°C</strong> ambiente / <strong id="live-road" class="font-mono text-lsa-ink2 tabular-nums">--°C</strong> pista
            </span>
            <span class="text-lsa-wire hidden sm:inline">|</span>
            <span class="flex items-center gap-1.5">
              <i data-lucide="clock" class="w-3.5 h-3.5 text-lsa-redtx"></i>
              Restante: <strong id="live-remaining" class="font-display font-bold text-white text-sm tabular-nums">--:--</strong>
            </span>
            <span class="flex items-center gap-1.5">
              <i data-lucide="users" class="w-3.5 h-3.5 text-lsa-silver"></i>
              En pista: <strong id="live-drivers-count" class="font-display font-bold text-white text-sm tabular-nums">0</strong>
            </span>
            <span class="flex items-center gap-1.5">
              <i data-lucide="zap" class="w-3.5 h-3.5 text-lsa-violet"></i>
              Vuelta rápida: <strong id="live-fastest-session" class="font-mono text-[#C9A2FF] text-xs sm:text-sm tabular-nums">—</strong>
            </span>
            <span class="flex items-center gap-1.5">
              <i data-lucide="alert-triangle" class="w-3.5 h-3.5 text-lsa-redtx"></i>
              Incidentes: <strong id="live-incidents-total" class="font-display font-bold text-lsa-ink2 text-sm tabular-nums">0</strong>
            </span>
          </div>
        </div>

        <!-- Bandera -->
        <div class="flex flex-wrap items-center gap-3 font-mono text-xs text-lsa-mute">
          <div id="header-flag-banner" class="flex items-center gap-2 px-3.5 py-2 rounded-xl border bg-emerald-500/10 border-emerald-500/35 text-[#4ADE80] transition-all">
            <span id="header-flag-dot" class="w-2.5 h-2.5 rounded-full bg-[#33D17A]"></span>
            <span id="header-flag-title" class="font-display font-semibold text-xs tracking-wide">Pista libre</span>
          </div>
        </div>
      </div>
    </section>

    <!-- MAIN BENTO GRID (Móvil: Radar -> Timing -> Chat; Desktop: Radar+Chat izq [4], Timing der [8]) -->
    <div class="grid grid-cols-1 xl:grid-cols-12 gap-[14px] items-start">

      <!-- 1. RADAR EN TIEMPO REAL -->
      <section class="order-1 xl:order-none xl:col-span-4 xl:col-start-1 xl:row-start-1 card p-4 sm:p-5 flex flex-col">
          <div class="flex items-center justify-between pb-3 mb-3 border-b border-lsa-wire">
            <div>
              <div class="kick">Telemetría GPS</div>
              <h2 class="font-display italic font-bold text-lg text-white uppercase">
                Radar en tiempo real
              </h2>
            </div>
            <span class="tag">En pista</span>
          </div>

          <div class="map-viewport border border-lsa-wire">
            <div class="map-grid-overlay"></div>

            <!-- Controles flotantes de Zoom -->
            <div class="absolute top-3 right-3 z-30 flex items-center gap-1 bg-lsa-well/95 border border-lsa-wire rounded-lg p-1">
              <button onclick="adjustMapZoom(-0.2)" class="px-2 py-0.5 text-xs font-mono text-lsa-ink2 hover:text-white hover:bg-lsa-chip rounded" title="Alejar">-</button>
              <button onclick="resetMapZoom()" id="map-zoom-label" class="px-2 py-0.5 text-xs font-mono text-white hover:bg-lsa-chip rounded tabular-nums" title="Restaurar Zoom">100%</button>
              <button onclick="adjustMapZoom(0.2)" class="px-2 py-0.5 text-xs font-mono text-lsa-ink2 hover:text-white hover:bg-lsa-chip rounded" title="Acercar">+</button>
            </div>

            <!-- Bandera Flotante en el Mapa -->
            <div id="map-flag-pill" class="absolute top-3 left-3 z-30 flex items-center gap-2 px-3 py-1 rounded-full text-xs font-display font-semibold bg-lsa-well/95 border border-emerald-500/35 text-[#4ADE80]">
              <span id="map-flag-dot" class="w-2 h-2 rounded-full bg-[#33D17A]"></span>
              <span id="map-flag-text">Pista libre</span>
            </div>

            <!-- Capa de Zoom y Trazado -->
            <div id="map-zoom-layer">
              <div id="map-wrapper">
                <img id="map-img" src="" alt="Trazado del circuito" />
                <div id="map-markers-overlay"></div>
              </div>
            </div>
          </div>
      </section>

      <!-- 2. TIMING Y CLASIFICACIÓN (order-2 en móvil, col-span-8 derecha en desktop) -->
      <div class="order-2 xl:order-none xl:col-span-8 xl:col-start-5 xl:row-start-1 xl:row-span-2 flex flex-col gap-[14px]">

        <!-- SELECTOR DE SESIÓN (.seg: 2x2 en móvil sin scroll horizontal, 4 en fila en sm+) -->
        <div class="card p-2.5 sm:p-3 flex flex-col gap-2.5">
          <div class="seg grid grid-cols-2 sm:flex">
            <button id="tab-session-live" onclick="selectSessionCategory('live')" class="flex-1 h-9 px-2.5 sm:px-3.5 rounded-[10px] text-xs font-display font-semibold flex items-center justify-center gap-2 transition-all bg-lsa-raise text-white shadow">
              <span class="w-2 h-2 rounded-full bg-lsa-red animate-pulse"></span>
              En vivo
            </button>
            <button id="tab-session-practice" onclick="selectSessionCategory('practice')" class="flex-1 h-9 px-2.5 sm:px-3.5 rounded-[10px] text-xs font-display font-semibold flex items-center justify-center gap-1.5 transition-all text-lsa-mute hover:text-white">
              <i data-lucide="gauge" class="w-3.5 h-3.5"></i>
              Práctica
            </button>
            <button id="tab-session-qualifying" onclick="selectSessionCategory('qualifying')" class="flex-1 h-9 px-2.5 sm:px-3.5 rounded-[10px] text-xs font-display font-semibold flex items-center justify-center gap-1.5 transition-all text-lsa-mute hover:text-white">
              <i data-lucide="timer" class="w-3.5 h-3.5"></i>
              Clasificación
            </button>
            <button id="tab-session-race" onclick="selectSessionCategory('race')" class="flex-1 h-9 px-2.5 sm:px-3.5 rounded-[10px] text-xs font-display font-semibold flex items-center justify-center gap-1.5 transition-all text-lsa-mute hover:text-white">
              <i data-lucide="flag" class="w-3.5 h-3.5"></i>
              Carrera
            </button>
          </div>

          <div id="sub-sessions-container" class="hidden flex items-center gap-2 overflow-x-auto no-scrollbar pt-2 border-t border-lsa-wire/60">
            <span class="text-[11px] font-mono text-lsa-mute flex items-center gap-1 shrink-0">
              <i data-lucide="layers" class="w-3 h-3"></i>
              Sesión:
            </span>
            <div id="sub-sessions-pills" class="flex items-center gap-1.5 flex-nowrap shrink-0"></div>
          </div>
        </div>

        <!-- TABLA PRINCIPAL DE TIMING -->
        <section class="card p-4 sm:p-5">
          <div class="flex flex-wrap items-center justify-between gap-3 mb-3 pb-3 border-b border-lsa-wire">
            <div>
              <div class="kick">Timing oficial</div>
              <h2 id="timing-table-title" class="font-display italic font-bold text-xl sm:text-2xl text-white uppercase">
                Clasificación en vivo
              </h2>
            </div>

            <div class="flex flex-wrap items-center gap-3 text-xs text-lsa-ink2">
              <span class="flex items-center gap-1.5"><span class="w-2.5 h-2.5 rounded-full bg-[#A24BFF]"></span>Récord sesión</span>
              <span class="flex items-center gap-1.5"><span class="w-2.5 h-2.5 rounded-full bg-[#33D17A]"></span>Mejor personal</span>
              <span class="flex items-center gap-1.5"><span class="w-2.5 h-2.5 rounded-full bg-[#FF6B61]"></span>Corte de pista</span>
            </div>
          </div>

          <div class="overflow-x-auto no-scrollbar">
            <table class="tt">
              <thead>
                <tr>
                  <th class="text-center w-9">Pos</th>
                  <th>Piloto</th>
                  <th class="text-right col-laps">Vtas</th>
                  <th class="text-right"><span class="px-2">Mejor</span></th>
                  <th class="text-right">Gap</th>
                  <th class="text-right col-int">Int</th>
                  <th class="text-right col-last">Última</th>
                  <th class="text-right col-sec">S1</th>
                  <th class="text-right col-sec">S2</th>
                  <th class="text-right col-sec">S3</th>
                  <th class="text-right col-speed">Vel.</th>
                  <th class="text-center col-hits">Hits</th>
                </tr>
              </thead>
              <tbody id="timing-table-tbody">
                <tr>
                  <td colspan="12" class="py-12 text-center text-lsa-mute font-mono text-sm">
                    Todavía no hay datos registrados
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <!-- FOOTER: MEJORES SECTORES + TIP MI PILOTO -->
          <div class="mt-4 pt-3 border-t border-lsa-wire/70 flex flex-wrap items-center justify-between gap-3 text-xs">
            <span class="text-lsa-mute">
              Haz clic en un piloto para fijarlo en rojo.
            </span>
            <div class="flex items-center gap-2 font-mono tabular-nums">
              <span class="text-lsa-mute2 text-[11px]">S1:</span>
              <span id="best-sector-1" class="sec sb">—</span>
              <span class="text-lsa-mute2 text-[11px]">S2:</span>
              <span id="best-sector-2" class="sec sb">—</span>
              <span class="text-lsa-mute2 text-[11px]">S3:</span>
              <span id="best-sector-3" class="sec sb">—</span>
            </div>
          </div>
        </section>

      </div>

      <!-- 3. TABS: EVENTOS / CHAT EN PISTA (order-3 en móvil = al final, col-span-4 izq abajo en desktop) -->
      <section class="order-3 xl:order-none xl:col-span-4 xl:col-start-1 xl:row-start-2 card p-4 sm:p-5 flex flex-col">
        <div class="flex items-center justify-between border-b border-lsa-wire pb-3 mb-3 gap-2">
          <div class="flex items-center gap-1.5 flex-wrap">
            <button id="tab-btn-logs" onclick="switchLeftTab('logs')" class="px-3 py-1.5 rounded-lg text-xs font-display font-semibold bg-lsa-raise text-white border border-lsa-wire2 flex items-center gap-1.5">
              <i data-lucide="terminal" class="w-3.5 h-3.5"></i>
              Eventos y sanciones
            </button>
            <button id="tab-btn-chat" onclick="switchLeftTab('chat')" class="px-3 py-1.5 rounded-lg text-xs font-display font-semibold text-lsa-mute hover:text-white border border-transparent flex items-center gap-1.5">
              <i data-lucide="message-square" class="w-3.5 h-3.5"></i>
              Chat en pista
            </button>
          </div>
          <span id="tab-count-badge" class="text-[11px] font-mono text-lsa-mute tabular-nums shrink-0">0 eventos</span>
        </div>

        <div id="tab-content-logs" class="flex flex-col">
          <div id="server-logs-container" class="h-60 overflow-y-auto space-y-2 pr-1 font-mono text-xs">
            <div class="text-lsa-mute italic py-8 text-center">No hay eventos ni incidentes registrados en esta sesión.</div>
          </div>
        </div>

        <div id="tab-content-chat" class="hidden flex flex-col">
          <div id="chat-messages-container" class="h-60 overflow-y-auto space-y-2 pr-1 font-mono text-xs">
            <div class="text-lsa-mute italic py-8 text-center">Esperando mensajes en el chat del juego...</div>
          </div>
        </div>
      </section>

    </div>

  </main>

  <!-- PIE DE PÁGINA OFICIAL -->
  <footer class="bg-[#0B0B0C] border-t border-lsa-wire py-6 text-lsa-mute text-xs mt-8">
    <div class="max-w-[1620px] mx-auto px-4 sm:px-6 grid grid-cols-1 md:grid-cols-3 items-center gap-4">
      <div class="justify-self-center md:justify-self-start">
        <img
          src="/logo-horizontal.svg"
          alt="LATAM SimRacing Alliance"
          class="h-[74px] w-auto object-contain"
        />
      </div>
      <div class="text-center justify-self-center text-lsa-mute">
        © 2026 LATAM SimRacing Alliance
      </div>
      <div class="flex flex-wrap items-center justify-center md:justify-self-end gap-5 font-display font-semibold text-[13px]">
        <a href="https://latamsimracing.com/" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1.5 hover:text-white transition-colors">
          <svg class="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M2 12h20"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>
          <span>Web oficial</span>
        </a>
        <a href="https://discord.gg/V9hq2EBSA" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1.5 hover:text-white transition-colors">
          <svg class="w-4 h-4 fill-current shrink-0" viewBox="0 0 24 24" aria-hidden="true"><path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994.021-.041.001-.09-.041-.106a13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.929 1.793 8.18 1.793 12.061 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.894.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.028zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z"/></svg>
          <span>Discord</span>
        </a>
        <a href="https://www.instagram.com/latam_simracing_alliance/" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1.5 hover:text-white transition-colors">
          <svg class="w-4 h-4 fill-current shrink-0" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
          <span>Instagram</span>
        </a>
      </div>
    </div>
  </footer>

  <!-- JAVASCRIPT APPLICATION -->
  <script>
    if (window.lucide) lucide.createIcons();
    let currentState = null;
    let currentMapZoom = 1;
    let displayedMarkersMap = new Map(); // guid -> DOM Element

    function escapeHtml(str) {
      if (!str) return '';
      return String(str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
    }

    function formatGear(rawGear) {
      if (rawGear === 0) return 'R';
      if (rawGear === 1) return 'N';
      if (rawGear > 1) return String(rawGear - 1);
      return 'N';
    }

    function gearBadgeClass(g) {
      if (g === 'R') return 'bg-[#E3261B] text-white';
      if (g === 'N') return 'bg-[#F2B92B] text-slate-950 font-bold';
      return 'bg-lsa-cyan text-slate-950 font-black';
    }

    function adjustMapZoom(delta) {
      currentMapZoom = Math.max(0.6, Math.min(2.5, currentMapZoom + delta));
      applyMapZoom();
    }

    function resetMapZoom() {
      currentMapZoom = 1;
      applyMapZoom();
    }

    function applyMapZoom() {
      const layer = document.getElementById('map-zoom-layer');
      const label = document.getElementById('map-zoom-label');
      if (layer) layer.style.transform = 'scale(' + currentMapZoom + ')';
      if (label) label.textContent = Math.round(currentMapZoom * 100) + '%';
    }
    applyMapZoom();

    let currentLeftTab = 'logs';
    function switchLeftTab(tab) {
      currentLeftTab = tab;
      const chatBtn = document.getElementById('tab-btn-chat');
      const logsBtn = document.getElementById('tab-btn-logs');
      const chatContent = document.getElementById('tab-content-chat');
      const logsContent = document.getElementById('tab-content-logs');
      const badge = document.getElementById('tab-count-badge');

      if (tab === 'chat') {
        chatBtn.className = 'px-3 py-1.5 rounded-lg text-xs font-display font-semibold bg-lsa-raise text-white border border-lsa-wire2 flex items-center gap-1.5';
        logsBtn.className = 'px-3 py-1.5 rounded-lg text-xs font-display font-semibold text-lsa-mute hover:text-white border border-transparent flex items-center gap-1.5';
        chatContent.classList.remove('hidden');
        logsContent.classList.add('hidden');
        if (badge && currentState) badge.textContent = (currentState.chat?.length || 0) + ' msgs';
      } else {
        logsBtn.className = 'px-3 py-1.5 rounded-lg text-xs font-display font-semibold bg-lsa-raise text-white border border-lsa-wire2 flex items-center gap-1.5';
        chatBtn.className = 'px-3 py-1.5 rounded-lg text-xs font-display font-semibold text-lsa-mute hover:text-white border border-transparent flex items-center gap-1.5';
        logsContent.classList.remove('hidden');
        chatContent.classList.add('hidden');
        if (badge && currentState) badge.textContent = (currentState.serverLogs?.length || 0) + ' eventos';
      }
    }

    // Countdown Timer ticking every second synchronized with Emperor
    setInterval(() => {
      if (!currentState) return;
      const timerEl = document.getElementById('live-remaining');
      const startMs = currentState.sessionStartTime ? new Date(currentState.sessionStartTime).getTime() : Date.now();
      const nowMs = Date.now();
      const elapsedMs = Math.max(0, nowMs - startMs);
      const waitMs = (currentState.sessionWaitTimeSeconds || 0) * 1000;

      if (elapsedMs < waitMs) {
        const waitSec = Math.ceil((waitMs - elapsedMs) / 1000);
        const m = Math.floor(waitSec / 60);
        const s = waitSec % 60;
        timerEl.textContent = 'Inicio en: ' + (m < 10 ? '0' : '') + m + ':' + (s < 10 ? '0' : '') + s;
      } else if (currentState.sessionDurationMinutes > 0) {
        const totalMs = currentState.sessionDurationMinutes * 60 * 1000 + waitMs;
        const remainMs = totalMs - elapsedMs;
        if (remainMs <= 0) {
          timerEl.textContent = 'Tiempo Cumplido';
        } else {
          const remainSec = Math.floor(remainMs / 1000);
          const m = Math.floor(remainSec / 60);
          const s = remainSec % 60;
          timerEl.textContent = (m < 10 ? '0' : '') + m + ':' + (s < 10 ? '0' : '') + s;
        }
      } else if (currentState.sessionLaps > 0) {
        const leaderLaps = currentState.drivers && currentState.drivers[0] ? currentState.drivers[0].numLaps : 0;
        const remainLaps = Math.max(0, currentState.sessionLaps - leaderLaps);
        timerEl.textContent = remainLaps + ' vtas restantes';
      }
    }, 1000);

    function updateLiveDashboard(state) {
      if (!state) return;
      currentState = state;

      // Header & top telemetry
      const topServerEl = document.getElementById('top-server-name');
      const topTrackEl = document.getElementById('top-track-name');
      if (topServerEl) topServerEl.textContent = state.serverName || 'Servidor Oficial';
      if (topTrackEl) topTrackEl.textContent = (state.trackTitle || state.trackId || 'Circuito') + (state.trackLayout ? ' (' + state.trackLayout + ')' : '');

      // Clima debajo del nombre del circuito
      const ambientEl = document.getElementById('live-ambient');
      const roadEl = document.getElementById('live-road');
      if (ambientEl) ambientEl.textContent = (state.ambientTemp ?? 20) + '°C';
      if (roadEl) roadEl.textContent = (state.roadTemp ?? 26) + '°C';

      // Join button URL (solo visible en desktop, abre en nueva ventana)
      const joinBtn = document.getElementById('btn-join-cm');
      if (joinBtn) {
        joinBtn.target = '_blank';
        joinBtn.rel = 'noopener noreferrer';
        if (state.joinUrl) {
          joinBtn.href = state.joinUrl;
        }
      }

      // Hero banner
      document.getElementById('live-session-badge').textContent = state.sessionType || 'Práctica';
      document.getElementById('live-location-badge').textContent = [state.trackCity, state.trackCountry].filter(Boolean).join(', ') || 'En línea';
      
      // Formatear longitud de pista (ej: 3703 m -> 3.7 km)
      const lengthBadge = document.getElementById('live-length-badge');
      if (lengthBadge) {
        const rawMeters = parseInt(state.trackLength, 10);
        if (!isNaN(rawMeters) && rawMeters > 0) {
          lengthBadge.textContent = rawMeters >= 1000 ? (rawMeters / 1000).toFixed(1) + ' km' : rawMeters + ' m';
        } else {
          lengthBadge.textContent = state.trackLength || '-- m';
        }
      }

      const trackTitleEl = document.getElementById('live-track-title');
      if (trackTitleEl) {
        const titleText = (state.trackTitle || state.trackId || 'Circuito en vivo').toUpperCase();
        trackTitleEl.innerHTML = escapeHtml(titleText);
      }

      document.getElementById('live-drivers-count').textContent = state.drivers ? state.drivers.filter(d => d.isOnline && d.status !== 'gone').length : 0;
      document.getElementById('live-incidents-total').textContent = state.collisions ? state.collisions.length : 0;
      
      // Hora sin segundos (ej: 20:30)
      const clockEl = document.getElementById('live-updated-clock');
      if (clockEl) {
        clockEl.textContent = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      }

      const mapImg = document.getElementById('map-img');
      if (state.mapImageUrl && mapImg.src !== state.mapImageUrl) {
        mapImg.src = state.mapImageUrl;
      }
      const heroBg = document.getElementById('hero-bg');
      if (state.previewImageUrl && heroBg) {
        heroBg.style.backgroundImage = 'url("' + state.previewImageUrl + '")';
      }

      // Sincronizar velocidad de transición del radar con el intervalo real de cambio de posición (+12% overlap)
      if (state.realtimePosIntervalMs && state.realtimePosIntervalMs >= 50) {
        const transSec = Math.max(0.22, Math.min(1.5, (state.realtimePosIntervalMs * 1.12) / 1000)).toFixed(3);
        document.documentElement.style.setProperty('--car-trans', transSec + 's');
      }

      // Fastest Lap in session
      const validLaps = (state.drivers || state.storedTimes || [])
        .filter(t => t.bestLapMs > 0)
        .sort((a, b) => a.bestLapMs - b.bestLapMs);
      const fastestLap = validLaps[0];
      document.getElementById('live-fastest-session').textContent = fastestLap
        ? (fastestLap.bestLapFormatted + ' (' + fastestLap.name + ')')
        : '—';

      // Championship badge
      const champPill = document.getElementById('live-championship-pill');
      const champNameEl = document.getElementById('live-championship-name');
      if (champPill && champNameEl) {
        if (state.championshipName) {
          champNameEl.textContent = state.championshipName;
          champPill.classList.remove('hidden');
          champPill.classList.add('inline-flex');
        } else {
          champPill.classList.add('hidden');
          champPill.classList.remove('inline-flex');
        }
      }

      // Best sectors footer
      if (state.bestSectors) {
        const s1El = document.getElementById('best-sector-1');
        const s2El = document.getElementById('best-sector-2');
        const s3El = document.getElementById('best-sector-3');
        if (s1El) s1El.textContent = state.bestSectors[0] || '—';
        if (s2El) s2El.textContent = state.bestSectors[1] || '—';
        if (s3El) s3El.textContent = state.bestSectors[2] || '—';
      }

      // Flags
      try { updateFlagBanners(state); } catch (e) { console.error('Error in updateFlagBanners:', e); }

      // Render smooth persistent map markers
      try { renderSmoothMapMarkers(state.drivers || [], state.collisions || []); } catch (e) { console.error('Error in renderSmoothMapMarkers:', e); }

      // Render timing table (only if in live view)
      if (currentSessionView === 'live') {
        try { renderTimingTable(state.drivers || state.storedTimes || [], fastestLap, state.bestSectors); } catch (e) { console.error('Error in renderTimingTable:', e); }
      }

      // Render in-game chat and server logs
      try { renderChat(state.chat || []); } catch (e) { console.error('Error in renderChat:', e); }
      try { renderServerLogs(state.serverLogs || []); } catch (e) { console.error('Error in renderServerLogs:', e); }
    }

    function updateFlagBanners(state) {
      const banner = document.getElementById('header-flag-banner');
      const dot = document.getElementById('header-flag-dot');
      const title = document.getElementById('header-flag-title');
      const pill = document.getElementById('map-flag-pill');
      const pillDot = document.getElementById('map-flag-dot');
      const pillText = document.getElementById('map-flag-text');

      if (title) title.textContent = state.trackFlagTitle || 'Pista libre';

      if (state.trackFlag === 'yellow') {
        if (banner) banner.className = 'flex items-center gap-2 px-3.5 py-2 rounded-xl border bg-amber-500/12 border-amber-500/45 text-[#F2B92B] transition-all';
        if (dot) dot.className = 'w-2.5 h-2.5 rounded-full bg-[#F2B92B] animate-ping';
        if (pill) pill.className = 'absolute top-3 left-3 z-30 flex items-center gap-2 px-3 py-1 rounded-full text-xs font-display font-semibold bg-lsa-well/95 border border-amber-500/45 text-[#F2B92B]';
        if (pillDot) pillDot.className = 'w-2 h-2 rounded-full bg-[#F2B92B] animate-ping';
        if (pillText) pillText.textContent = 'Amarilla S' + (state.yellowSectors || []).join(',');
      } else if (state.trackFlag === 'checkered') {
        if (banner) banner.className = 'flex items-center gap-2 px-3.5 py-2 rounded-xl border bg-purple-500/14 border-purple-500/45 text-[#C9A2FF] transition-all';
        if (dot) dot.className = 'w-2.5 h-2.5 rounded-full bg-[#A24BFF]';
        if (pill) pill.className = 'absolute top-3 left-3 z-30 flex items-center gap-2 px-3 py-1 rounded-full text-xs font-display font-semibold bg-lsa-well/95 border border-purple-500/45 text-[#C9A2FF]';
        if (pillDot) pillDot.className = 'w-2 h-2 rounded-full bg-[#A24BFF]';
        if (pillText) pillText.textContent = 'Bandera a cuadros';
      } else {
        if (banner) banner.className = 'flex items-center gap-2 px-3.5 py-2 rounded-xl border bg-emerald-500/10 border-emerald-500/35 text-[#4ADE80] transition-all';
        if (dot) dot.className = 'w-2.5 h-2.5 rounded-full bg-[#33D17A]';
        if (pill) pill.className = 'absolute top-3 left-3 z-30 flex items-center gap-2 px-3 py-1 rounded-full text-xs font-display font-semibold bg-lsa-well/95 border border-emerald-500/35 text-[#4ADE80]';
        if (pillDot) pillDot.className = 'w-2 h-2 rounded-full bg-[#33D17A]';
        if (pillText) pillText.textContent = 'Pista libre';
      }
    }

    // PERSISTENT DOM MARKERS WITH TRUE 60FPS REQUESTANIMATIONFRAME INTERPOLATION
    let mapRafRunning = false;

    function tickMapMarkers(nowPerf) {
      if (displayedMarkersMap.size === 0) {
        mapRafRunning = false;
        return;
      }
      const overlay = document.getElementById('map-markers-overlay');
      if (overlay) {
        const overlayW = overlay.clientWidth;
        const overlayH = overlay.clientHeight;
        if (overlayW > 0 && overlayH > 0) {
          for (const markerEl of displayedMarkersMap.values()) {
            const anim = markerEl._anim;
            if (!anim) continue;
            const t = anim.duration > 0 ? Math.min(1, Math.max(0, (nowPerf - anim.startTime) / anim.duration)) : 1;
            anim.curX = anim.fromX + (anim.toX - anim.fromX) * t;
            anim.curY = anim.fromY + (anim.toY - anim.fromY) * t;
            const pxX = (anim.curX / 100) * overlayW;
            const pxY = (anim.curY / 100) * overlayH;
            markerEl.style.transform = 'translate3d(' + pxX.toFixed(1) + 'px,' + pxY.toFixed(1) + 'px,0)';
          }
        }
      }
      requestAnimationFrame(tickMapMarkers);
    }

    function ensureMapRaf() {
      if (!mapRafRunning && displayedMarkersMap.size > 0) {
        mapRafRunning = true;
        requestAnimationFrame(tickMapMarkers);
      }
    }

    function renderSmoothMapMarkers(drivers, collisions) {
      const overlay = document.getElementById('map-markers-overlay');
      if (!overlay) return;

      const nowPerf = performance.now();
      const baseInterval = (currentState && currentState.realtimePosIntervalMs >= 100) ? currentState.realtimePosIntervalMs : 1000;
      const interpDuration = Math.max(250, Math.min(1600, Math.round(baseInterval * 1.12)));
      const activeGuids = new Set();

      for (const d of drivers) {
        if (!d.hasPosition || d.isOnline === false || d.status === 'gone') continue;
        activeGuids.add(d.guid);

        const pctX = Math.max(0, Math.min(100, d.mapPercentX || 0));
        const pctY = Math.max(0, Math.min(100, d.mapPercentY || 0));
        const dotColor = d.yellowFlag ? '#F2B92B' : d.blueFlag ? '#23B6E0' : d.isInPits ? '#F2B92B' : (d.color || '#23B6E0');
        const gDisplay = d.gearDisplay || formatGear(d.gear);
        const speedOrBox = d.isInPits ? 'BOX' : (d.speedKmh + ' km/h');

        let markerEl = displayedMarkersMap.get(d.guid);

        if (!markerEl) {
          markerEl = document.createElement('div');
          markerEl.className = 'car-marker';
          markerEl.id = 'car-marker-' + d.guid;
          markerEl.innerHTML = \`
            <div class="car-marker-dot" style="background: \${dotColor}; color: \${dotColor};"></div>
            <div class="car-marker-tag">
              <span class="marker-pos font-mono font-bold text-[11px]" style="color: \${dotColor};">P\${d.position}</span>
              <span class="marker-gear px-1 py-0.2 rounded text-[10px] font-mono font-bold bg-amber-400 text-slate-950">M\${gDisplay}</span>
              <span class="marker-name font-semibold text-xs text-white">\${escapeHtml(d.initials || d.name)}</span>
              <span class="marker-speed font-mono text-[10px] text-slate-300">\${speedOrBox}</span>
            </div>
          \`;
          overlay.appendChild(markerEl);
          displayedMarkersMap.set(d.guid, markerEl);
          markerEl._anim = {
            fromX: pctX, fromY: pctY,
            toX: pctX, toY: pctY,
            curX: pctX, curY: pctY,
            startTime: nowPerf,
            duration: interpDuration,
          };
          markerEl._lastPits = d.isInPits;
        } else {
          const posText = 'P' + d.position;
          const gearText = 'M' + gDisplay;
          const gearCls = 'marker-gear px-1 py-0.2 rounded text-[10px] font-mono font-bold ' + gearBadgeClass(gDisplay);
          const nameText = d.initials || d.name;

          if (markerEl._lastPos !== posText) {
            const posEl = markerEl.querySelector('.marker-pos');
            if (posEl) posEl.textContent = posText;
            markerEl._lastPos = posText;
          }
          if (markerEl._lastGear !== gearText) {
            const gearEl = markerEl.querySelector('.marker-gear');
            if (gearEl) {
              gearEl.textContent = gearText;
              gearEl.className = gearCls;
            }
            markerEl._lastGear = gearText;
          }
          if (markerEl._lastName !== nameText) {
            const nameEl = markerEl.querySelector('.marker-name');
            if (nameEl) nameEl.textContent = nameText;
            markerEl._lastName = nameText;
          }
          if (markerEl._lastSpeed !== speedOrBox) {
            const speedEl = markerEl.querySelector('.marker-speed');
            if (speedEl) speedEl.textContent = speedOrBox;
            markerEl._lastSpeed = speedOrBox;
          }
          if (markerEl._lastColor !== dotColor) {
            const dotEl = markerEl.querySelector('.car-marker-dot');
            if (dotEl) {
              dotEl.style.backgroundColor = dotColor;
              dotEl.style.color = dotColor;
            }
            markerEl._lastColor = dotColor;
          }

          const anim = markerEl._anim;
          const dist = Math.hypot(pctX - anim.toX, pctY - anim.toY);
          const pitChanged = markerEl._lastPits !== undefined && markerEl._lastPits !== d.isInPits;

          if (dist > 25 || pitChanged) {
            // Anti-warp (teletransporte a boxes / reset)
            anim.fromX = pctX;
            anim.fromY = pctY;
            anim.toX = pctX;
            anim.toY = pctY;
            anim.curX = pctX;
            anim.curY = pctY;
            anim.startTime = nowPerf;
            anim.duration = 0;
          } else if (pctX !== anim.toX || pctY !== anim.toY) {
            anim.fromX = anim.curX;
            anim.fromY = anim.curY;
            anim.toX = pctX;
            anim.toY = pctY;
            anim.startTime = nowPerf;
            anim.duration = interpDuration;
          }

          markerEl._lastPits = d.isInPits;
        }
      }

      // Remove disconnected drivers
      for (const [guid, el] of displayedMarkersMap.entries()) {
        if (!activeGuids.has(guid)) {
          el.remove();
          displayedMarkersMap.delete(guid);
        }
      }

      ensureMapRaf();
    }

    let currentSessionCategory = 'live'; // 'live' | 'practice' | 'qualifying' | 'race'
    let currentSessionView = 'live';
    let savedSessionsList = [];

    function getSessionsForCategory(cat) {
      if (!Array.isArray(savedSessionsList)) return [];
      return savedSessionsList.filter(s => {
        const type = (s.sessionType || '').toLowerCase();
        const name = (s.sessionName || '').toLowerCase();
        if (cat === 'practice') {
          return type.includes('práctica') || type.includes('practica') || type.includes('practice') || type.includes('fp') || name.includes('fp') || name.includes('practice') || name.includes('práctica') || type.includes('booking');
        }
        if (cat === 'qualifying') {
          return type.includes('clasif') || type.includes('qual') || name.includes('qual') || name.includes('clasif');
        }
        if (cat === 'race') {
          return type.includes('carrera') || type.includes('race') || name.includes('race') || name.includes('carrera');
        }
        return false;
      });
    }

    function updateSessionTabsUi() {
      const tabs = {
        live: document.getElementById('tab-session-live'),
        practice: document.getElementById('tab-session-practice'),
        qualifying: document.getElementById('tab-session-qualifying'),
        race: document.getElementById('tab-session-race'),
      };

      Object.entries(tabs).forEach(([cat, el]) => {
        if (!el) return;
        const isActive = currentSessionCategory === cat;
        if (cat === 'live') {
          el.className = isActive
            ? 'flex-1 h-9 px-3.5 rounded-[10px] text-xs font-display font-semibold flex items-center justify-center gap-2 transition-all bg-lsa-raise text-white shadow'
            : 'flex-1 h-9 px-3.5 rounded-[10px] text-xs font-display font-semibold flex items-center justify-center gap-2 transition-all text-lsa-mute hover:text-white';
        } else {
          el.className = isActive
            ? 'flex-1 h-9 px-3.5 rounded-[10px] text-xs font-display font-semibold flex items-center justify-center gap-1.5 transition-all bg-lsa-raise text-white shadow'
            : 'flex-1 h-9 px-3.5 rounded-[10px] text-xs font-display font-semibold flex items-center justify-center gap-1.5 transition-all text-lsa-mute hover:text-white';
        }
      });
    }

    function selectSessionPill(btn) {
      if (!btn) return;
      const id = btn.getAttribute('data-session-id');
      if (id) switchToSession(id);
    }

    function selectSessionCategory(cat) {
      currentSessionCategory = cat;
      updateSessionTabsUi();

      const subContainer = document.getElementById('sub-sessions-container');
      const subPills = document.getElementById('sub-sessions-pills');
      const tableTitle = document.getElementById('timing-table-title');

      if (cat === 'live') {
        if (subContainer) subContainer.classList.add('hidden');
        switchToSession('live');
        return;
      }

      const matching = getSessionsForCategory(cat);
      const catLabels = {
        practice: 'Práctica',
        qualifying: 'Clasificación',
        race: 'Carrera'
      };

      if (matching.length === 0) {
        if (subContainer) subContainer.classList.add('hidden');
        currentSessionView = 'history_' + cat;
        if (tableTitle) {
          tableTitle.innerHTML = escapeHtml(catLabels[cat] || 'Sesión') + ' · <span class="text-lsa-mute font-normal text-base">Historial</span>';
        }
        renderTimingTable([], null, ['', '', '']);
        const s1El = document.getElementById('best-sector-1');
        const s2El = document.getElementById('best-sector-2');
        const s3El = document.getElementById('best-sector-3');
        if (s1El) s1El.textContent = '—';
        if (s2El) s2El.textContent = '—';
        if (s3El) s3El.textContent = '—';
        return;
      }

      // Render sub-pills
      if (subContainer && subPills) {
        subContainer.classList.remove('hidden');
        let pillsHtml = '';
        matching.forEach((s, idx) => {
          const isSel = currentSessionView === s.id || (idx === 0 && !matching.some(m => m.id === currentSessionView));
          const activeClass = isSel ? 'bg-lsa-raise text-white border-lsa-wire2 font-semibold' : 'bg-lsa-well text-lsa-mute border-lsa-wire hover:text-white hover:border-lsa-wire2';
          const timeStr = s.savedAt ? new Date(s.savedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : '';
          const displayLabel = s.sessionType + (timeStr ? (' (' + timeStr + ')') : '');
          pillsHtml += '<button data-session-id="' + escapeHtml(s.id) + '" onclick="selectSessionPill(this)" class="shrink-0 whitespace-nowrap px-2.5 py-1 text-xs font-mono rounded-lg border transition-colors ' + activeClass + '">' + escapeHtml(displayLabel) + '</button>';
        });
        subPills.innerHTML = pillsHtml;
      }

      const targetSession = matching.find(m => m.id === currentSessionView) || matching[0];
      switchToSession(targetSession.id);
    }

    async function fetchSavedSessions() {
      try {
        const res = await fetch('/api/sessions');
        if (!res.ok) return;
        const list = await res.json();
        if (Array.isArray(list)) {
          savedSessionsList = list;
          if (currentSessionCategory !== 'live') {
            const matching = getSessionsForCategory(currentSessionCategory);
            const subContainer = document.getElementById('sub-sessions-container');
            const subPills = document.getElementById('sub-sessions-pills');
            if (matching.length > 0 && subContainer && subPills) {
              subContainer.classList.remove('hidden');
              let pillsHtml = '';
              matching.forEach(s => {
                const isSel = currentSessionView === s.id;
                const activeClass = isSel ? 'bg-lsa-raise text-white border-lsa-wire2 font-semibold' : 'bg-lsa-well text-lsa-mute border-lsa-wire hover:text-white hover:border-lsa-wire2';
                const timeStr = s.savedAt ? new Date(s.savedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : '';
                const displayLabel = s.sessionType + (timeStr ? (' (' + timeStr + ')') : '');
                pillsHtml += '<button data-session-id="' + escapeHtml(s.id) + '" onclick="selectSessionPill(this)" class="shrink-0 whitespace-nowrap px-2.5 py-1 text-xs font-mono rounded-lg border transition-colors ' + activeClass + '">' + escapeHtml(displayLabel) + '</button>';
              });
              subPills.innerHTML = pillsHtml;
            }
          }
        }
      } catch (e) {
        // ignore
      }
    }

    async function switchToSession(mode) {
      currentSessionView = mode;
      const tableTitle = document.getElementById('timing-table-title');

      if (mode === 'live') {
        currentSessionCategory = 'live';
        updateSessionTabsUi();
        const subContainer = document.getElementById('sub-sessions-container');
        if (subContainer) subContainer.classList.add('hidden');

        if (tableTitle) {
          tableTitle.textContent = 'Clasificación en vivo';
        }
        if (currentState) {
          const fastestLap = (currentState.drivers || []).filter(d => d.bestLapMs > 0).sort((a,b) => a.bestLapMs - b.bestLapMs)[0];
          renderTimingTable(currentState.drivers || [], fastestLap, currentState.bestSectors);
          if (currentState.bestSectors) {
            const s1El = document.getElementById('best-sector-1');
            const s2El = document.getElementById('best-sector-2');
            const s3El = document.getElementById('best-sector-3');
            if (s1El) s1El.textContent = currentState.bestSectors[0] || '—';
            if (s2El) s2El.textContent = currentState.bestSectors[1] || '—';
            if (s3El) s3El.textContent = currentState.bestSectors[2] || '—';
          }
        }
        return;
      }

      try {
        const res = await fetch('/api/sessions/' + encodeURIComponent(mode));
        if (!res.ok) return;
        const session = await res.json();
        if (!session) return;

        const sType = (session.sessionType || '').toLowerCase();
        if (sType.includes('clasif') || sType.includes('qual')) currentSessionCategory = 'qualifying';
        else if (sType.includes('carrera') || sType.includes('race')) currentSessionCategory = 'race';
        else currentSessionCategory = 'practice';
        updateSessionTabsUi();

        const matching = getSessionsForCategory(currentSessionCategory);
        const subContainer = document.getElementById('sub-sessions-container');
        const subPills = document.getElementById('sub-sessions-pills');
        if (matching.length > 0 && subContainer && subPills) {
          subContainer.classList.remove('hidden');
          let pillsHtml = '';
          matching.forEach(s => {
            const isSel = currentSessionView === s.id;
            const activeClass = isSel ? 'bg-lsa-raise text-white border-lsa-wire2 font-semibold' : 'bg-lsa-well text-lsa-mute border-lsa-wire hover:text-white hover:border-lsa-wire2';
            const timeStr = s.savedAt ? new Date(s.savedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : '';
            const displayLabel = s.sessionType + (timeStr ? (' (' + timeStr + ')') : '');
            pillsHtml += '<button data-session-id="' + escapeHtml(s.id) + '" onclick="selectSessionPill(this)" class="shrink-0 whitespace-nowrap px-2.5 py-1 text-xs font-mono rounded-lg border transition-colors ' + activeClass + '">' + escapeHtml(displayLabel) + '</button>';
          });
          subPills.innerHTML = pillsHtml;
        }

        if (tableTitle) {
          tableTitle.innerHTML = escapeHtml(session.sessionType || 'Sesión') + ' · <span class="text-lsa-ink2 font-normal text-base">' + escapeHtml(session.trackName || '') + '</span>';
        }

        const fastestLap = (session.drivers || []).filter(d => d.bestLapMs > 0).sort((a,b) => a.bestLapMs - b.bestLapMs)[0];
        renderTimingTable(session.drivers || [], fastestLap, session.bestSectors || ['', '', '']);

        if (session.bestSectors) {
          const s1El = document.getElementById('best-sector-1');
          const s2El = document.getElementById('best-sector-2');
          const s3El = document.getElementById('best-sector-3');
          if (s1El) s1El.textContent = session.bestSectors[0] || '—';
          if (s2El) s2El.textContent = session.bestSectors[1] || '—';
          if (s3El) s3El.textContent = session.bestSectors[2] || '—';
        }
      } catch (e) {
        console.error('Error cargando sesión:', e);
      }
    }

    // Sticky navbar scroll class + Mi piloto fijado
    const siteHeaderEl = document.querySelector('.site');
    if (siteHeaderEl) {
      addEventListener('scroll', () => siteHeaderEl.classList.toggle('sc', scrollY > 10), { passive: true });
    }

    let pinnedDriverKey = '';
    try { pinnedDriverKey = localStorage.getItem('lsa_pinned_driver') || ''; } catch (e) {}

    function togglePinDriver(key) {
      pinnedDriverKey = (pinnedDriverKey === key) ? '' : key;
      try { localStorage.setItem('lsa_pinned_driver', pinnedDriverKey); } catch (e) {}
      const tbody = document.getElementById('timing-table-tbody');
      if (tbody) {
        tbody.querySelectorAll('tr[data-driver-key]').forEach((tr) => {
          tr.classList.toggle('me', tr.getAttribute('data-driver-key') === pinnedDriverKey);
        });
      }
    }

    const timingRowsMap = new Map();
    const prevPositionsMap = new Map();

    let prevTableOrderSig = '';

    function renderTimingTable(drivers, fastestLap, bestSectors) {
      const tbody = document.getElementById('timing-table-tbody');
      if (!tbody) return;

      if (!drivers || drivers.length === 0) {
        timingRowsMap.clear();
        prevPositionsMap.clear();
        prevTableOrderSig = '';
        tbody.innerHTML = '<tr><td colspan="12" class="py-12 text-center text-lsa-mute font-mono text-sm">Todavía no hay datos registrados</td></tr>';
        return;
      }

      // Quitar fila vacía si existía
      if (timingRowsMap.size === 0 && tbody.children.length > 0) {
        tbody.innerHTML = '';
      }

      // Solo medir getBoundingClientRect() si realmente cambió el orden de las filas (evita reflow en cada tick)
      const newOrderSig = drivers.map((d, idx) => String(d.guid || d.name || idx)).join('|');
      const orderChanged = prevTableOrderSig !== '' && prevTableOrderSig !== newOrderSig;
      prevTableOrderSig = newOrderSig;

      const oldTops = new Map();
      if (orderChanged) {
        for (const [key, tr] of timingRowsMap.entries()) {
          oldTops.set(key, tr.getBoundingClientRect().top);
        }
      }

      const activeKeys = new Set();

      const buildSectorHtml = (sec, secState) => {
        if (!sec || sec === '—') return '<span class="text-lsa-mute2 font-mono text-xs">—</span>';
        if (secState === 'session') return '<span class="sec sb">' + escapeHtml(sec) + '</span>';
        if (secState === 'personal') return '<span class="sec pb">' + escapeHtml(sec) + '</span>';
        return '<span class="sec">' + escapeHtml(sec) + '</span>';
      };

      const setCellHtml = (cell, html) => {
        if (cell && cell._lastHtml !== html) {
          cell.innerHTML = html;
          cell._lastHtml = html;
        }
      };

      const orderedRows = [];

      drivers.forEach((d, idx) => {
        const key = String(d.guid || d.name || idx);
        activeKeys.add(key);

        const pos = d.position || idx + 1;
        const isFastestInSession = fastestLap && d.bestLapMs > 0 && d.bestLapMs === fastestLap.bestLapMs;
        const isSessionBestLap = d.bestState === 'session' || isFastestInSession;

        // Pill de estado (LSA 2026)
        let statusBadge = '<span class="ml-1.5 tag live text-[10px]">En pista</span>';
        if (d.status === 'gone' || d.isOnline === false) {
          statusBadge = '<span class="ml-1.5 tag text-[10px]">Fuera</span>';
        } else if (d.isInPits || d.status === 'pit') {
          statusBadge = '<span class="ml-1.5 tag done text-[10px]">PIT</span>';
        }

        // Posición (dorado solo para P1, plata P2, bronce P3)
        let posColor = 'text-lsa-silver';
        if (pos === 1) posColor = 'text-[#F2B92B]';
        else if (pos === 2) posColor = 'text-[#E3E5E8]';
        else if (pos === 3) posColor = 'text-[#C77B3B]';
        const posHtml = '<span class="font-display italic font-bold text-lg ' + posColor + '">' + pos + '</span>';

        // Piloto + auto
        const driverHtml =
          '<div class="flex items-center">' +
            '<span class="font-semibold text-white text-xs sm:text-sm">' + escapeHtml(d.name) + '</span>' +
            statusBadge +
          '</div>' +
          '<div class="text-[11px] text-lsa-mute leading-tight mt-0.5 max-w-[205px] truncate">' +
            escapeHtml(d.carName || d.carModel || 'Auto') + ' · <span class="text-lsa-mute2">' + escapeHtml(d.skinName || d.tyres || 'Standard') + '</span>' +
          '</div>';

        // Mejor tiempo
        let bestHtml = '<span class="inline-block px-2 py-0.5 text-lsa-mute2 font-mono text-xs">—</span>';
        const bestFormatted = d.bestLapFormatted || d.bestLap;
        if (bestFormatted && bestFormatted !== '—' && bestFormatted !== 'Sin tiempo') {
          if (isSessionBestLap) {
            bestHtml = '<span class="inline-block px-2 py-0.5 rounded-lg bg-[#A24BFF]/20 text-[#C9A2FF] font-display font-semibold text-xs sm:text-sm">' + escapeHtml(bestFormatted) + '</span>';
          } else {
            bestHtml = '<span class="inline-block px-2 py-0.5 font-display font-semibold text-xs sm:text-sm text-[#4ADE80]">' + escapeHtml(bestFormatted) + '</span>';
          }
        }

        // Última vuelta
        let lastHtml = '<span class="text-lsa-mute2 font-mono text-xs">—</span>';
        const lastFormatted = d.lastLapFormatted || d.lastLap;
        if (lastFormatted && lastFormatted !== '—' && lastFormatted !== 'Sin tiempo') {
          if (d.lastState === 'cut') {
            lastHtml = '<span class="px-1.5 py-0.5 rounded-lg bg-[#E10600]/15 text-[#FF6B61] line-through font-display font-semibold text-xs" title="Corte de pista">' + escapeHtml(lastFormatted) + '</span>';
          } else if (d.lastState === 'personal') {
            lastHtml = '<span class="px-1.5 py-0.5 rounded-lg bg-[#33D17A]/15 text-[#4ADE80] font-display font-semibold text-xs">' + escapeHtml(lastFormatted) + '</span>';
          } else {
            lastHtml = '<span class="font-display text-lsa-ink2 text-xs sm:text-sm">' + escapeHtml(lastFormatted) + '</span>';
          }
        }

        const gapText = d.gap && d.gap.trim() ? escapeHtml(d.gap) : (pos === 1 ? '<span class="text-lsa-mute">Líder</span>' : '—');
        const intText = d.interval && d.interval.trim() ? escapeHtml(d.interval) : (pos === 1 ? '—' : '—');
        const speedText = d.speedKmh > 0 ? (d.speedKmh + ' km/h') : '—';
        const hitsCount = d.hits ?? d.incidentsCount ?? 0;
        const hitsHtml = hitsCount > 0 ? ('<span class="text-[#F2B92B] font-semibold">' + hitsCount + '</span>') : '<span class="text-lsa-mute2">—</span>';
        const lapsCount = typeof d.numLaps === 'number'
          ? d.numLaps
          : (typeof d.laps === 'number' ? d.laps : (Array.isArray(d.laps) ? d.laps.length : 0));

        let tr = timingRowsMap.get(key);
        if (!tr) {
          tr = document.createElement('tr');
          tr.setAttribute('data-driver-key', key);
          tr.addEventListener('click', () => togglePinDriver(key));
          for (let c = 0; c < 12; c++) {
            tr.appendChild(document.createElement('td'));
          }
          tr.cells[0].className = 'text-center';
          tr.cells[2].className = 'text-right text-lsa-ink2 text-xs col-laps';
          tr.cells[3].className = 'text-right';
          tr.cells[4].className = 'text-right text-lsa-ink2 text-xs';
          tr.cells[5].className = 'text-right text-lsa-mute text-xs col-int';
          tr.cells[6].className = 'text-right col-last';
          tr.cells[7].className = 'text-right col-sec';
          tr.cells[8].className = 'text-right col-sec';
          tr.cells[9].className = 'text-right col-sec';
          tr.cells[10].className = 'text-right text-lsa-ink2 text-xs col-speed';
          tr.cells[11].className = 'text-center text-xs col-hits';
          timingRowsMap.set(key, tr);
        }

        tr.classList.toggle('me', key === pinnedDriverKey);

        const prevPos = prevPositionsMap.get(key);
        if (prevPos !== undefined && prevPos !== pos) {
          tr.classList.remove('gain', 'loss');
          void tr.offsetWidth;
          tr.classList.add(pos < prevPos ? 'gain' : 'loss');
        }
        prevPositionsMap.set(key, pos);

        setCellHtml(tr.cells[0], posHtml);
        setCellHtml(tr.cells[1], driverHtml);
        setCellHtml(tr.cells[2], String(lapsCount));
        setCellHtml(tr.cells[3], bestHtml);
        setCellHtml(tr.cells[4], gapText);
        setCellHtml(tr.cells[5], intText);
        setCellHtml(tr.cells[6], lastHtml);
        setCellHtml(tr.cells[7], buildSectorHtml(d.sectors?.[0], d.sectorStates?.[0]));
        setCellHtml(tr.cells[8], buildSectorHtml(d.sectors?.[1], d.sectorStates?.[1]));
        setCellHtml(tr.cells[9], buildSectorHtml(d.sectors?.[2], d.sectorStates?.[2]));
        setCellHtml(tr.cells[10], speedText);
        setCellHtml(tr.cells[11], hitsHtml);

        orderedRows.push(tr);
      });

      // Remover pilotos que ya no están en la tabla
      for (const [key, tr] of timingRowsMap.entries()) {
        if (!activeKeys.has(key)) {
          tr.remove();
          timingRowsMap.delete(key);
          prevPositionsMap.delete(key);
        }
      }

      // Reordenar SOLO las filas cuya posición en el DOM cambió (evita flickering)
      orderedRows.forEach((tr, idx) => {
        const currentAtIdx = tbody.children[idx];
        if (currentAtIdx !== tr) {
          tbody.insertBefore(tr, currentAtIdx || null);
        }
      });

      // FLIP: deslizar filas solo cuando cambió el orden
      if (orderChanged) {
        for (const [key, tr] of timingRowsMap.entries()) {
          const oldTop = oldTops.get(key);
          if (oldTop === undefined) continue;
          const newTop = tr.getBoundingClientRect().top;
          const delta = oldTop - newTop;
          if (Math.abs(delta) > 1) {
            tr.style.transition = 'none';
            tr.style.transform = 'translateY(' + delta + 'px)';
            requestAnimationFrame(() => {
              tr.style.transition = 'transform 300ms cubic-bezier(.2,.8,.2,1)';
              tr.style.transform = '';
            });
          }
        }
      }
    }

    let lastChatSig = '';
    function renderChat(chatList) {
      const container = document.getElementById('chat-messages-container');
      const badge = document.getElementById('chat-count-badge');
      if (!container) return;

      const sig = chatList ? (chatList.length + ':' + (chatList[0]?.id || chatList[0]?.time || '')) : '0';
      if (sig === lastChatSig) return;
      lastChatSig = sig;

      if (badge) badge.textContent = (chatList ? chatList.length : 0) + ' msgs';

      if (!chatList || chatList.length === 0) {
        container.innerHTML = '<div class="text-lsa-mute italic py-8 text-center">Esperando mensajes en el chat del juego...</div>';
        return;
      }

      let html = '';
      chatList.forEach(c => {
        html += \`
          <div class="bg-lsa-deck border border-lsa-wire p-2.5">
            <div class="flex items-center justify-between text-[11px] text-lsa-mute mb-0.5">
              <span class="font-bold text-lsa-cyan">\${escapeHtml(c.driverName)}</span>
              <span class="text-slate-500">\${escapeHtml(c.timeFormatted)}</span>
            </div>
            <div class="text-slate-200 text-xs break-words">\${escapeHtml(c.message)}</div>
          </div>
        \`;
      });
      container.innerHTML = html;
    }

    function formatTimeAgo(agoSeconds, isoTime) {
      let sec = typeof agoSeconds === 'number' && agoSeconds > 0 ? agoSeconds : 0;
      if (!sec && isoTime) {
        const diff = Math.floor((Date.now() - new Date(isoTime).getTime()) / 1000);
        if (diff > 0) sec = diff;
      }
      if (!sec || sec < 30) return 'hace un momento';
      const mins = Math.floor(sec / 60);
      if (mins < 60) return 'hace ' + mins + ' min';
      const hours = Math.floor(mins / 60);
      const remMins = mins % 60;
      if (hours < 24) return remMins > 0 ? 'hace ' + hours + ' h ' + remMins + ' min' : 'hace ' + hours + ' h';
      const days = Math.floor(hours / 24);
      return 'hace ' + days + ' d';
    }

    let lastLogsSig = '';
    function renderServerLogs(serverLogs) {
      const container = document.getElementById('server-logs-container');
      if (!container) return;

      if (currentLeftTab === 'logs') {
        const badge = document.getElementById('tab-count-badge');
        if (badge) badge.textContent = (serverLogs ? serverLogs.length : 0) + ' eventos';
      }
      const sig = serverLogs ? (serverLogs.length + ':' + (serverLogs[0]?.id || '')) : '0';
      if (sig === lastLogsSig) return;
      lastLogsSig = sig;

      if (!serverLogs || serverLogs.length === 0) {
        container.innerHTML = '<div class="text-lsa-mute italic py-8 text-center">No hay eventos ni incidentes registrados en esta sesión.</div>';
        return;
      }

      let html = '';
      serverLogs.forEach(l => {
        const kind = l.kind || '';
        const type = l.type || '';

        let dotClass = 'bg-slate-400';
        let badgeClass = 'text-sky-400 bg-sky-500/10 border-sky-500/30';
        let badgeText = type || 'EVENTO';

        if (kind === 'personal' || type === 'Mejora') {
          dotClass = 'bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.5)]';
          badgeClass = 'text-emerald-400 bg-emerald-500/15 border-emerald-500/30';
          badgeText = 'MEJORA';
        } else if (kind === 'best' || kind === 'fastest' || type === 'Récord') {
          dotClass = 'bg-purple-400 shadow-[0_0_8px_rgba(192,132,252,0.5)]';
          badgeClass = 'text-purple-300 bg-purple-500/15 border-purple-500/30';
          badgeText = 'RÉCORD';
        } else if (kind === 'session' || type === 'Sesión') {
          dotClass = 'bg-zinc-300';
          badgeClass = 'text-zinc-200 bg-white/10 border-white/20';
          badgeText = 'SESIÓN';
        } else if (kind === 'cut' || type === 'Corte') {
          dotClass = 'bg-amber-400';
          badgeClass = 'text-amber-400 bg-amber-500/15 border-amber-500/30';
          badgeText = 'CORTE';
        } else if (kind === 'wall' || kind === 'contact' || type === 'Incidente') {
          dotClass = 'bg-rose-500 shadow-[0_0_8px_rgba(244,63,94,0.5)]';
          badgeClass = 'text-rose-400 bg-rose-500/15 border-rose-500/30';
          badgeText = 'INCIDENTE';
        } else if (kind === 'join' || kind === 'leave' || type === 'Conexión') {
          dotClass = kind === 'join' ? 'bg-sky-400' : 'bg-slate-500';
          badgeClass = 'text-sky-400 bg-sky-500/15 border-sky-500/30';
          badgeText = 'CONEXIÓN';
        }

        let descHtml = '';
        const driverSafe = escapeHtml(l.driverName || 'Piloto');
        const lapSafe = escapeHtml(String(l.lap || ''));

        if (kind === 'personal' || type === 'Mejora') {
          descHtml = '<strong class="text-white font-semibold">' + driverSafe + '</strong> mejora' + (lapSafe ? ' a <span class="px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-mono font-bold text-xs">' + lapSafe + '</span>' : '');
        } else if (kind === 'best' || kind === 'fastest' || type === 'Récord') {
          descHtml = '<strong class="text-white font-semibold">' + driverSafe + '</strong> récord de sesión' + (lapSafe ? ' en <span class="px-1.5 py-0.5 rounded bg-purple-500/20 text-purple-200 font-mono font-bold text-xs">' + lapSafe + '</span>' : '');
        } else if (kind === 'session' || type === 'Sesión') {
          const sLower = (l.driverName || '').toLowerCase();
          const sName = sLower.includes('race') ? 'Carrera' : sLower.includes('qual') ? 'Clasificación' : sLower.includes('pract') ? 'Práctica' : driverSafe;
          descHtml = 'Sesión de <strong class="text-white font-semibold">' + escapeHtml(sName) + '</strong> iniciada';
        } else if (kind === 'cut' || type === 'Corte') {
          const cuts = l.cuts || 1;
          descHtml = '<strong class="text-white font-semibold">' + driverSafe + '</strong> vuelta <span class="px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-300 font-mono font-bold text-xs line-through">' + lapSafe + '</span> no cuenta: ' + cuts + (cuts === 1 ? ' corte' : ' cortes');
        } else if (kind === 'wall') {
          const spd = l.speed ? ' a <span class="font-mono text-zinc-300">' + l.speed + ' km/h</span>' : '';
          const whr = l.where ? ' en <span class="font-mono text-zinc-300">' + escapeHtml(l.where) + '</span>' : '';
          descHtml = '<strong class="text-white font-semibold">' + driverSafe + '</strong> choca contra el muro' + spd + whr;
        } else if (kind === 'contact') {
          const spd = l.speed ? ' a <span class="font-mono text-zinc-300">' + l.speed + ' km/h</span>' : '';
          descHtml = '<strong class="text-white font-semibold">' + driverSafe + '</strong> choque con otro auto' + spd;
        } else if (kind === 'join') {
          descHtml = '<strong class="text-white font-semibold">' + driverSafe + '</strong> se unió a la sesión';
        } else if (kind === 'leave') {
          descHtml = '<strong class="text-white font-semibold">' + driverSafe + '</strong> salió de la sesión';
        } else {
          descHtml = '<strong class="text-white font-semibold">' + driverSafe + '</strong> ' + escapeHtml(l.name || '');
        }

        const agoText = formatTimeAgo(l.agoSeconds, l.time);
        const carText = l.carModel || l.carName || '';
        const subParts = [agoText, carText].filter(Boolean).map(escapeHtml).join(' · ');

        html += \`
          <div class="bg-lsa-deck border border-lsa-wire p-2.5 hover:border-lsa-wire/80 transition-colors">
            <div class="flex items-center justify-between text-[11px] mb-1.5">
              <div class="flex items-center gap-2">
                <span class="w-2 h-2 rounded-full shrink-0 \${dotClass}"></span>
                <span class="px-1.5 py-0.2 border text-[9px] font-bold font-display uppercase tracking-wider rounded \${badgeClass}">\${badgeText}</span>
              </div>
              <span class="text-slate-500 text-[10px] font-mono">\${escapeHtml(l.timeFormatted || '')}</span>
            </div>
            <div class="text-zinc-200 text-xs pl-4 leading-relaxed">\${descHtml}</div>
            \${subParts ? \`<div class="text-[11px] text-lsa-mute pl-4 mt-1 font-sans">\${subParts}</div>\` : ''}
          </div>
        \`;
      });
      container.innerHTML = html;
    }

    // Connect via SSE Stream with Instant Realtime Fallback
    function connectSse() {
      const indicator = document.getElementById('ws-indicator');
      const eventSource = new EventSource('/api/live/stream');

      eventSource.onmessage = (event) => {
        try {
          const state = JSON.parse(event.data);
          updateLiveDashboard(state);
          if (indicator) {
            indicator.innerHTML = '<span class="w-2 h-2 rounded-full bg-emerald-400" title="En vivo"></span>';
            indicator.className = 'inline-flex items-center';
          }
        } catch (e) {
          console.error('Error parsing SSE telemetry:', e);
        }
      };

      eventSource.onerror = () => {
        if (indicator) {
          indicator.innerHTML = '<span class="w-2 h-2 rounded-full bg-amber-400 animate-pulse" title="Reconectando stream..."></span>';
          indicator.className = 'inline-flex items-center';
        }
        eventSource.close();
        setTimeout(connectSse, 2500);
      };
    }

    // Initial fetch snapshot + SSE connect + load saved sessions
    fetchSavedSessions();
    setInterval(fetchSavedSessions, 20000);

    fetch('/api/live')
      .then(r => r.json())
      .then(state => updateLiveDashboard(state))
      .catch(e => console.warn('Snapshot fetch error:', e))
      .finally(() => {
        connectSse();
      });

  </script>
</body>
</html>
`;

export const ACC_COMING_SOON_HTML = `<!DOCTYPE html>
<html lang="es" class="dark">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Assetto Corsa Competizione — LATAM SimRacing Alliance</title>
  <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
  <link rel="icon" type="image/png" sizes="48x48" href="/favicon-48x48.png" />
  <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
  <link rel="icon" type="image/png" sizes="512x512" href="/android-chrome-512x512.png" />
  <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
  <link rel="shortcut icon" href="/favicon.ico" />

  <!-- Google Fonts: Chakra Petch (Display), Saira (Body), JetBrains Mono -->
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Chakra+Petch:ital,wght@0,500;0,600;0,700;1,600;1,700&family=JetBrains+Mono:wght@400;500;600;700&family=Saira:wght@400;500;600;700&display=swap" rel="stylesheet">

  <!-- Tailwind CSS CDN -->
  <script src="https://cdn.tailwindcss.com"></script>
  <!-- Lucide Icons -->
  <script src="https://unpkg.com/lucide@latest"></script>

  <script>
    tailwind.config = {
      darkMode: 'class',
      theme: {
        extend: {
          fontFamily: {
            display: ['"Chakra Petch"', '"Arial Narrow"', 'Arial', 'sans-serif'],
            sans: ['Saira', '"Segoe UI"', 'Roboto', 'sans-serif'],
            mono: ['"JetBrains Mono"', 'ui-monospace', 'Consolas', 'monospace'],
          },
          colors: {
            lsa: {
              night: '#0B0B0C',
              alt: '#101012',
              well: '#0E0E10',
              deck: '#151517',
              deck2: '#1B1C1F',
              raise: '#1F2024',
              chip: '#26282D',
              wire: '#2A2C31',
              wire2: '#3A3D44',
              ink: '#F2F2F3',
              ink2: '#CFD1D5',
              mute: '#9A9DA4',
              mute2: '#8E9198',
              red: '#E10600',
              redtx: '#FF6B61',
              silver: '#C7CBD1',
              gold: '#F2B92B',
              green: '#33D17A',
              blue: '#1E6FE8',
              violet: '#A24BFF',
              bronze: '#C77B3B',
            }
          }
        }
      }
    };
  </script>

  <style>
    :root {
      --night: #0B0B0C;
      --alt: #101012;
      --well: #0E0E10;
      --deck: #151517;
      --deck-2: #1B1C1F;
      --raise: #1F2024;
      --chip: #26282D;
      --wire: #2A2C31;
      --wire-2: #3A3D44;
      --ink: #F2F2F3;
      --ink-2: #CFD1D5;
      --mute: #9A9DA4;
      --mute-2: #8E9198;
      --red: #E10600;
      --red-tx: #FF6B61;
      --silver: #C7CBD1;
      --gold: #F2B92B;
      --green: #33D17A;
      --green-tx: #4ADE80;
      --blue: #1E6FE8;
      --blue-tx: #7FB0FF;
      --violet: #A24BFF;
      --violet-tx: #C9A2FF;
      --display: "Chakra Petch", "Arial Narrow", Arial, sans-serif;
      --body: "Saira", "Segoe UI", Roboto, Arial, sans-serif;
      --mono: "JetBrains Mono", ui-monospace, Consolas, monospace;
      --r-sm: 10px;
      --r-md: 14px;
      --r-lg: 16px;
      --r-pill: 999px;
      --ring: 0 0 0 3px rgba(225, 6, 0, .18);
    }

    body {
      background-color: var(--night);
      color: var(--ink);
      font-family: var(--body);
      overflow-x: clip;
      margin: 0;
      -webkit-font-smoothing: antialiased;
    }

    :focus-visible { outline: 0; box-shadow: var(--ring); }
    ::-webkit-scrollbar { width: 6px; height: 6px; }
    ::-webkit-scrollbar-track { background: var(--night); }
    ::-webkit-scrollbar-thumb { background: var(--wire); border-radius: 4px; }
    .no-scrollbar { scrollbar-width: none; -ms-overflow-style: none; }
    .no-scrollbar::-webkit-scrollbar { display: none; }

    .site {
      position: sticky;
      top: 0;
      z-index: 60;
      background: linear-gradient(180deg, rgba(11, 11, 12, .82), rgba(11, 11, 12, .55));
      -webkit-backdrop-filter: blur(8px);
      backdrop-filter: blur(8px);
      transform: translateZ(0);
      border-bottom: 1px solid rgba(255, 255, 255, .06);
      transition: background .25s, box-shadow .25s, border-color .25s;
    }
    .site.sc {
      background: rgba(11, 11, 12, .85);
      border-bottom-color: rgba(42, 44, 49, .9);
      box-shadow: 0 12px 30px rgba(0, 0, 0, .35);
    }
    .site-nav-menu > a {
      font: 600 14px var(--body);
      color: var(--ink-2);
      border-radius: var(--r-pill);
      padding: 7px 14px;
      display: inline-flex;
      align-items: center;
      transition: background .15s, color .15s;
    }
    .site-nav-menu > a:hover { background: rgba(255, 255, 255, .07); color: #fff; }
    .site-nav-menu > a[aria-current="page"], .site-nav-menu .cur-page {
      background: rgba(255, 255, 255, .08);
      color: #fff;
    }

    .card {
      background: linear-gradient(180deg, var(--deck-2), var(--deck));
      border: 1px solid var(--wire);
      border-radius: var(--r-lg);
      transition: border-color .15s;
    }
    .card.hot {
      background:
        radial-gradient(120% 120% at 100% 0%, rgba(225, 6, 0, .18), transparent 55%),
        linear-gradient(180deg, var(--deck-2), var(--deck));
    }

    .kick {
      font: 700 11px var(--display);
      letter-spacing: .12em;
      text-transform: uppercase;
      color: var(--mute);
    }

    .tag {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      font: 600 11.5px var(--body);
      padding: 2px 9px;
      border-radius: var(--r-pill);
      background: rgba(199, 203, 209, .1);
      color: var(--ink-2);
      box-shadow: inset 0 0 0 1px rgba(199, 203, 209, .18);
    }
    .tag.live { background: rgba(51, 209, 122, .12); color: var(--green-tx); box-shadow: inset 0 0 0 1px rgba(51, 209, 122, .35); }
    .tag.warn { background: rgba(242, 185, 43, .12); color: var(--gold); box-shadow: inset 0 0 0 1px rgba(242, 185, 43, .35); }
    .tag.done { background: rgba(30, 111, 232, .14); color: var(--blue-tx); box-shadow: inset 0 0 0 1px rgba(30, 111, 232, .4); }
    .tag.bad  { background: rgba(225, 6, 0, .12); color: var(--red-tx); box-shadow: inset 0 0 0 1px rgba(225, 6, 0, .4); }
    .tag.violet { background: rgba(162, 75, 255, .14); color: var(--violet-tx); box-shadow: inset 0 0 0 1px rgba(162, 75, 255, .4); }

    .seg {
      display: flex;
      gap: 4px;
      padding: 4px;
      border-radius: var(--r-md);
      background: var(--well);
      border: 1px solid var(--wire);
    }

    .soc-btn {
      display: grid;
      place-items: center;
      width: 34px;
      height: 34px;
      border: 1px solid var(--wire);
      border-radius: var(--r-pill);
      color: var(--mute);
      transition: all .15s;
    }
    .soc-btn:hover { color: #fff; border-color: var(--silver); transform: scale(1.06); }

    .tt { width: 100%; border-collapse: separate; border-spacing: 0; font: 400 13.5px var(--body); text-align: left; }
    .tt th {
      font: 600 11.5px var(--body);
      color: var(--mute-2);
      padding: 9px 8px;
      border-bottom: 1px solid var(--wire);
      white-space: nowrap;
    }
    .tt td {
      padding: 9px 8px;
      border-bottom: 1px solid rgba(42, 44, 49, .55);
      font-variant-numeric: tabular-nums;
      white-space: nowrap;
    }
    .tt tbody tr:hover td { background: rgba(199, 203, 209, .045); }

    @media (prefers-reduced-motion: reduce) {
      *:not(.car-marker), *::before, *::after {
        animation-duration: .01ms !important;
        animation-iteration-count: 1 !important;
        transition-duration: .01ms !important;
      }
    }
  </style>
</head>
<body class="min-h-screen flex flex-col justify-between selection:bg-lsa-red selection:text-white">

  <div>
    <!-- CABECERA PRINCIPAL (Navbar vidrio sticky LSA 2026) -->
    <header class="site">
      <div class="max-w-[1620px] mx-auto px-4 sm:px-6 h-[88px] flex items-center justify-between md:grid md:grid-cols-[1fr_auto_1fr] gap-4">

        <!-- LOGO LSA HORIZONTAL -->
        <div class="flex items-center gap-4 md:justify-self-start">
          <a href="https://latamsimracing.com/" target="_blank" rel="noopener noreferrer" class="block shrink-0">
            <img
              src="/logo-horizontal.svg"
              alt="LATAM SimRacing Alliance"
              class="h-[82px] sm:h-[94px] w-auto object-contain"
            />
          </a>
        </div>

        <!-- NAVBAR (Siempre centrada y fija en escritorio) -->
        <nav class="hidden md:flex items-center gap-2 site-nav-menu md:justify-self-center">
          <a href="/" class="flex items-center gap-2">
            <span>Assetto Corsa</span>
          </a>

          <a href="/acc" class="cur-page flex items-center gap-2" aria-current="page">
            <span class="relative flex h-2 w-2 shrink-0 items-center justify-center">
              <span class="relative inline-flex rounded-full h-2 w-2 bg-lsa-red"></span>
            </span>
            <span>Assetto Corsa Competizione</span>
          </a>
        </nav>

        <!-- REDES SOCIALES -->
        <div class="flex items-center gap-2 md:justify-self-end">
          <a href="https://discord.gg/V9hq2EBSA" target="_blank" rel="noopener noreferrer" class="soc-btn" title="Discord Oficial LSA">
            <svg class="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994.021-.041.001-.09-.041-.106a13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.929 1.793 8.18 1.793 12.061 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.894.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.028zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z"/></svg>
          </a>
          <a href="https://www.instagram.com/latam_simracing_alliance/" target="_blank" rel="noopener noreferrer" class="soc-btn" title="Instagram Oficial LSA">
            <svg class="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
          </a>
        </div>
      </div>

      <!-- SWITCHER MÓVIL DE LIVE TIMING (AC / ACC) -->
      <div class="md:hidden border-t border-lsa-wire/70 px-4 py-2 bg-[#0B0B0C]/80">
        <div class="seg grid grid-cols-2">
          <a href="/" class="h-9 px-2 rounded-[10px] text-xs font-display font-semibold flex items-center justify-center gap-1.5 text-lsa-mute hover:text-white">
            Assetto Corsa
          </a>
          <a href="/acc" aria-current="page" class="h-9 px-2 rounded-[10px] text-[11px] font-display font-semibold flex items-center justify-center text-center leading-tight bg-lsa-raise text-white shadow">
            Assetto Corsa Competizione
          </a>
        </div>
      </div>
    </header>

    <!-- RESULTADOS ACC -->
    <main class="max-w-[1620px] mx-auto px-4 sm:px-6 py-6 space-y-5">
      <div class="card hot p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div class="space-y-1.5">
          <div class="flex flex-wrap items-center justify-between lg:justify-start gap-2.5">
            <span class="kick">Resultados oficiales</span>
            <span id="acc-live-badge" class="tag font-mono">● Broadcast desconectado</span>
          </div>
          <h1 class="font-display italic font-bold text-2xl sm:text-3xl text-white uppercase tracking-wide leading-tight">
            Assetto Corsa Competizione
          </h1>
        </div>
        <div class="w-full lg:w-auto" id="acc-filters">
          <div class="seg grid grid-cols-4 sm:inline-flex w-full lg:w-auto">
            <button data-filter="ALL" class="acc-filter-btn h-8 px-2 sm:px-3.5 rounded-[10px] text-xs font-display font-semibold bg-lsa-raise text-white shadow">Todas</button>
            <button data-filter="Race" class="acc-filter-btn h-8 px-2 sm:px-3.5 rounded-[10px] text-xs font-display font-semibold text-lsa-mute hover:text-white">Carrera</button>
            <button data-filter="Qualifying" class="acc-filter-btn h-8 px-2 sm:px-3.5 rounded-[10px] text-xs font-display font-semibold text-lsa-mute hover:text-white">Qualy</button>
            <button data-filter="Practice" class="acc-filter-btn h-8 px-2 sm:px-3.5 rounded-[10px] text-xs font-display font-semibold text-lsa-mute hover:text-white">Práctica</button>
          </div>
        </div>
      </div>

      <!-- LIVE TIMING + MINIMAPA EN VIVO (solo visible cuando hay señal Broadcast) -->
      <section id="acc-live-panel" class="hidden card hot p-4 sm:p-6 space-y-5">
        <div class="flex flex-wrap items-center justify-between gap-4 border-b border-lsa-wire pb-4">
          <div class="space-y-1.5">
            <div class="flex flex-wrap items-center gap-2.5">
              <span class="tag live text-[11px]">En vivo</span>
              <h2 id="acc-live-track" class="font-display italic font-bold text-xl sm:text-2xl text-white uppercase tracking-wide">—</h2>
              <span id="acc-live-flag" class="tag live text-[11px]">Bandera verde</span>
            </div>
            <p id="acc-live-meta" class="text-xs font-mono text-lsa-mute flex flex-wrap items-center gap-x-3 gap-y-1 tabular-nums">—</p>
          </div>
          <div class="px-4 py-2 rounded-xl bg-lsa-well border border-lsa-wire text-right font-mono tabular-nums">
            <div class="kick">Mejor vuelta sesión</div>
            <div id="acc-live-best" class="text-[#C9A2FF] font-bold text-lg leading-tight">—</div>
          </div>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-12 gap-[14px] items-stretch">
          <div class="lg:col-span-5 bg-lsa-well border border-lsa-wire rounded-xl p-3 flex items-center justify-center min-h-[420px]">
            <canvas id="acc-live-canvas" width="520" height="420" class="w-full h-auto block"></canvas>
          </div>
          <div class="lg:col-span-7 bg-lsa-well/70 border border-lsa-wire rounded-xl p-3 sm:p-4 overflow-x-auto no-scrollbar flex flex-col">
            <table class="tt">
              <thead>
                <tr>
                  <th>#</th>
                  <th>Piloto</th>
                  <th class="text-right">Vel</th>
                  <th class="text-right">Actual</th>
                  <th class="text-right"><span class="px-2">Mejor</span></th>
                  <th class="text-right hidden md:table-cell">S1</th>
                  <th class="text-right hidden md:table-cell">S2</th>
                  <th class="text-right hidden md:table-cell">S3</th>
                  <th class="text-right">Gap</th>
                </tr>
              </thead>
              <tbody id="acc-live-tbody"></tbody>
            </table>
          </div>
        </div>
      </section>

      <div class="grid grid-cols-1 lg:grid-cols-12 gap-[14px] items-start">
        <section class="lg:col-span-4 card p-4 space-y-3 max-h-[75vh] overflow-y-auto">
          <div class="flex items-center justify-between border-b border-lsa-wire pb-2.5">
            <h2 class="font-display italic font-bold uppercase tracking-wider text-sm text-white">Sesiones recientes</h2>
            <span id="acc-sessions-count" class="text-xs font-mono text-lsa-mute tabular-nums">—</span>
          </div>
          <div id="acc-sessions-list" class="space-y-2 text-sm text-lsa-mute">
            Cargando sesiones de ACC...
          </div>
        </section>

        <section class="lg:col-span-8 card p-4 sm:p-5 space-y-4">
          <div id="acc-detail-header" class="border-b border-lsa-wire pb-3 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 id="acc-detail-title" class="font-display italic font-bold text-xl text-white uppercase">Selecciona una sesión</h2>
              <p id="acc-detail-subtitle" class="text-xs text-lsa-mute mt-0.5">Haz clic en cualquier sesión de la izquierda para ver la clasificación.</p>
            </div>
            <div id="acc-detail-best" class="hidden text-right font-mono text-xs tabular-nums">
              <div class="kick">Vuelta rápida</div>
              <div id="acc-detail-best-lap" class="text-[#C9A2FF] font-bold text-base">—</div>
              <div id="acc-detail-best-splits" class="text-lsa-mute">—</div>
            </div>
          </div>

          <div class="overflow-x-auto no-scrollbar">
            <table class="tt">
              <thead>
                <tr>
                  <th>#</th>
                  <th>Piloto</th>
                  <th>Auto</th>
                  <th class="text-right">Vueltas</th>
                  <th class="text-right"><span class="px-2">Mejor</span></th>
                  <th class="text-right hidden md:table-cell">S1 / S2 / S3</th>
                  <th class="text-right">Gap</th>
                  <th class="text-right">Vál/Inv</th>
                </tr>
              </thead>
              <tbody id="acc-standings-body">
                <tr><td colspan="8" class="py-8 text-center text-lsa-mute font-sans">Sin datos seleccionados</td></tr>
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </main>
  </div>

  <!-- PIE DE PÁGINA OFICIAL -->
  <footer class="bg-[#0B0B0C] border-t border-lsa-wire py-6 text-lsa-mute text-xs mt-8">
    <div class="max-w-[1620px] mx-auto px-4 sm:px-6 grid grid-cols-1 md:grid-cols-3 items-center gap-4">
      <div class="justify-self-center md:justify-self-start">
        <img
          src="/logo-horizontal.svg"
          alt="LATAM SimRacing Alliance"
          class="h-[74px] w-auto object-contain"
        />
      </div>
      <div class="text-center justify-self-center text-lsa-mute">
        © 2026 LATAM SimRacing Alliance
      </div>
      <div class="flex flex-wrap items-center justify-center md:justify-self-end gap-5 font-display font-semibold text-[13px]">
        <a href="https://latamsimracing.com/" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1.5 hover:text-white transition-colors">
          <svg class="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M2 12h20"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>
          <span>Web oficial</span>
        </a>
        <a href="https://discord.gg/V9hq2EBSA" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1.5 hover:text-white transition-colors">
          <svg class="w-4 h-4 fill-current shrink-0" viewBox="0 0 24 24" aria-hidden="true"><path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994.021-.041.001-.09-.041-.106a13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.929 1.793 8.18 1.793 12.061 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.894.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.028zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z"/></svg>
          <span>Discord</span>
        </a>
        <a href="https://www.instagram.com/latam_simracing_alliance/" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1.5 hover:text-white transition-colors">
          <svg class="w-4 h-4 fill-current shrink-0" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
          <span>Instagram</span>
        </a>
      </div>
    </div>
  </footer>

  <script>
    if (window.lucide) lucide.createIcons();
    const accHeaderEl = document.querySelector('.site');
    if (accHeaderEl) {
      addEventListener('scroll', () => accHeaderEl.classList.toggle('sc', scrollY > 10), { passive: true });
    }

    let accAllSessions = [];
    let accActiveFilter = 'ALL';
    let accSelectedFile = '';

    function escapeHtml(str) {
      return String(str || '').replace(/[&<>"']/g, (m) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
    }

    function translateAccSessionType(type) {
      const t = String(type || '').trim().toLowerCase();
      if (!t) return 'Sesión';
      if (t === 'r' || t.includes('race') || t.includes('carrera')) return 'Carrera';
      if (t === 'q' || t.includes('qual') || t.includes('clasif')) return 'Clasificación';
      if (t === 'fp' || t.startsWith('fp') || t.includes('pract')) return 'Práctica';
      if (t.includes('superpole')) return 'Superpole';
      if (t.includes('hotlap')) return 'Vuelta rápida';
      if (t.includes('hotstint')) return 'Stint rápido';
      return type;
    }

    function renderSessionList() {
      const listEl = document.getElementById('acc-sessions-list');
      const countEl = document.getElementById('acc-sessions-count');
      const filtered = accActiveFilter === 'ALL'
        ? accAllSessions
        : accAllSessions.filter((s) => {
            const raw = (s.sessionType || '').toLowerCase();
            const f = accActiveFilter.toLowerCase();
            if (f === 'race') return raw === 'r' || raw.includes('race') || raw.includes('carrera');
            if (f === 'qualifying') return raw === 'q' || raw.includes('qual') || raw.includes('clasif');
            if (f === 'practice') return raw === 'fp' || raw.startsWith('fp') || raw.includes('pract');
            return raw === f;
          });

      countEl.textContent = filtered.length + ' sesiones';
      if (filtered.length === 0) {
        listEl.innerHTML = '<div class="py-6 text-center text-lsa-mute">No hay sesiones para este filtro.</div>';
        return;
      }

      listEl.innerHTML = filtered.map((s) => {
        const active = s.filename === accSelectedFile;
        const labelEs = translateAccSessionType(s.sessionType);
        const badgeClass = labelEs === 'Carrera'
          ? 'tag bad text-[10px]'
          : labelEs === 'Clasificación'
            ? 'tag warn text-[10px]'
            : 'tag done text-[10px]';
        return \`
          <button onclick="loadAccDetail('\${escapeHtml(s.filename)}')" class="w-full text-left p-3 rounded-xl border transition-all \${active ? 'bg-lsa-raise border-lsa-wire2 shadow-lg' : 'bg-lsa-well border-lsa-wire hover:border-lsa-wire2'}">
            <div class="flex items-center justify-between gap-2">
              <span class="font-display font-bold text-white uppercase text-sm">\${escapeHtml(s.trackName)}</span>
              <span class="\${badgeClass}">\${escapeHtml(labelEs)}</span>
            </div>
            <div class="text-[11px] text-lsa-mute truncate mt-1">\${escapeHtml(s.serverName)}</div>
            <div class="flex items-center justify-between text-[11px] font-mono text-lsa-mute mt-1.5">
              <span>\${escapeHtml(s.dateFormatted)}</span>
              <span>\${s.cars} autos \${s.wet ? '🌧️' : ''}</span>
            </div>
          </button>
        \`;
      }).join('');
    }

    async function loadAccDetail(filename) {
      accSelectedFile = filename;
      renderSessionList();
      const tbody = document.getElementById('acc-standings-body');
      tbody.innerHTML = '<tr><td colspan="8" class="py-8 text-center text-lsa-mute font-sans">Cargando clasificación...</td></tr>';

      try {
        const resp = await fetch('/api/acc/results/' + encodeURIComponent(filename));
        if (!resp.ok) throw new Error('HTTP ' + resp.status);
        const detail = await resp.json();

        document.getElementById('acc-detail-title').textContent = (detail.track || '').toUpperCase() + ' — ' + translateAccSessionType(detail.sessionType);
        document.getElementById('acc-detail-subtitle').textContent = detail.serverName + ' • ' + detail.totalLaps + ' vueltas totales' + (detail.isWet ? ' • Pista húmeda' : '');
        const bestBox = document.getElementById('acc-detail-best');
        bestBox.classList.remove('hidden');
        document.getElementById('acc-detail-best-lap').textContent = detail.bestLapFormatted || '—';
        document.getElementById('acc-detail-best-splits').textContent = (detail.bestSplitsFormatted || []).join(' / ');

        if (!detail.standings || detail.standings.length === 0) {
          tbody.innerHTML = '<tr><td colspan="8" class="py-8 text-center text-lsa-mute font-sans">Sin vueltas registradas en esta sesión.</td></tr>';
          return;
        }

        tbody.innerHTML = detail.standings.map((r) => \`
          <tr class="hover:bg-white/[0.03]">
            <td class="py-2.5 pr-2 font-bold \${r.position === 1 ? 'text-lsa-gold' : 'text-white'}">\${r.position}</td>
            <td class="py-2.5 pr-3 font-sans">
              <div class="font-semibold text-white">\${escapeHtml(r.driverName)}</div>
              <div class="text-[11px] text-lsa-mute">#\${r.raceNumber} \${r.teamName ? '• ' + escapeHtml(r.teamName) : ''}</div>
            </td>
            <td class="py-2.5 pr-3 font-sans text-lsa-ink/90">\${escapeHtml(r.carModel)}</td>
            <td class="py-2.5 pr-3 text-right text-white">\${r.lapCount}</td>
            <td class="py-2.5 pr-3 text-right font-bold \${r.bestLapFormatted === detail.bestLapFormatted ? 'text-[#C9A2FF]' : 'text-[#4ADE80]'}">\${escapeHtml(r.bestLapFormatted)}</td>
            <td class="py-2.5 pr-3 text-right text-lsa-mute hidden md:table-cell">\${escapeHtml((r.bestSplitsFormatted || []).join(' / '))}</td>
            <td class="py-2.5 pr-3 text-right text-lsa-mute">\${escapeHtml(r.gapFormatted || '—')}</td>
            <td class="py-2.5 text-right">
              <span class="text-emerald-400">\${r.validLaps}</span>/<span class="text-rose-400">\${r.invalidLaps}</span>
            </td>
          </tr>
        \`).join('');
      } catch {
        tbody.innerHTML = '<tr><td colspan="8" class="py-8 text-center text-rose-400 font-sans">Error al cargar el detalle de la sesión.</td></tr>';
      }
    }

    document.querySelectorAll('.acc-filter-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        accActiveFilter = btn.getAttribute('data-filter') || 'ALL';
        document.querySelectorAll('.acc-filter-btn').forEach((b) => {
          b.className = 'acc-filter-btn h-8 px-3 rounded-[10px] text-xs font-display font-semibold text-lsa-mute hover:text-white';
        });
        btn.className = 'acc-filter-btn h-8 px-3 rounded-[10px] text-xs font-display font-semibold bg-lsa-raise text-white shadow';
        renderSessionList();
      });
    });

    (async function initAcc() {
      try {
        const resp = await fetch('/api/acc/results');
        accAllSessions = await resp.json();
        renderSessionList();
        if (accAllSessions.length > 0) {
          await loadAccDetail(accAllSessions[0].filename);
        }
      } catch {
        document.getElementById('acc-sessions-list').innerHTML = '<div class="py-6 text-center text-rose-400">Error al conectar con la API de ACC.</div>';
      }

      // Conectar al stream SSE de Broadcast en vivo con interpolación a 60 FPS
      const livePanel = document.getElementById('acc-live-panel');
      const liveBadge = document.getElementById('acc-live-badge');
      const liveFlag = document.getElementById('acc-live-flag');
      const canvas = document.getElementById('acc-live-canvas');
      const ctx = canvas ? canvas.getContext('2d') : null;

      let latestLiveState = null;
      let lastTickTime = performance.now();
      let interpDuration = 500;
      const carAnim = new Map();

      function renderAccLive(state) {
        if (!state || !state.liveConnected) {
          latestLiveState = null;
          livePanel.classList.add('hidden');
          liveBadge.textContent = '● Broadcast desconectado';
          liveBadge.className = 'tag font-mono';
          return;
        }

        const nowPerf = performance.now();
        if (latestLiveState && nowPerf - lastTickTime > 80) {
          interpDuration = Math.min(1200, Math.max(200, nowPerf - lastTickTime));
        }
        lastTickTime = nowPerf;
        latestLiveState = state;

        const drivers = state.drivers || [];
        drivers.forEach((d) => {
          const prev = carAnim.get(d.carId);
          if (!prev) {
            carAnim.set(d.carId, {
              fromX: d.mapPercentX, fromY: d.mapPercentY,
              toX: d.mapPercentX, toY: d.mapPercentY,
              curX: d.mapPercentX, curY: d.mapPercentY,
              fromSpline: d.splinePct || 0, toSpline: d.splinePct || 0, curSpline: d.splinePct || 0,
              color: d.color, raceNumber: d.raceNumber, isInPits: d.isInPits,
            });
          } else {
            prev.fromX = prev.curX;
            prev.fromY = prev.curY;
            prev.toX = d.mapPercentX;
            prev.toY = d.mapPercentY;
            prev.fromSpline = prev.curSpline;
            prev.toSpline = d.splinePct || 0;
            prev.color = d.color;
            prev.raceNumber = d.raceNumber;
            prev.isInPits = d.isInPits;
          }
        });

        livePanel.classList.remove('hidden');
        liveBadge.textContent = 'En vivo (' + drivers.length + ')';
        liveBadge.className = 'tag live font-mono';

        const ySecs = state.yellowSectors || [];
        if (ySecs.length > 0) {
          liveFlag.textContent = 'BANDERA AMARILLA — SECTOR ' + ySecs.join(', ');
          liveFlag.className = 'text-[10px] font-bold px-2 py-0.5 rounded border uppercase bg-amber-500/20 text-amber-300 border-amber-500/50 animate-pulse';
        } else {
          liveFlag.textContent = 'BANDERA VERDE';
          liveFlag.className = 'text-[10px] font-bold px-2 py-0.5 rounded border uppercase bg-emerald-500/15 text-emerald-300 border-emerald-500/40';
        }

        document.getElementById('acc-live-track').textContent = (state.trackName || 'ACC').toUpperCase() + ' — ' + translateAccSessionType(state.sessionType);
        document.getElementById('acc-live-meta').textContent =
          'Restante: ' + (state.timeLeftFormatted || '--:--') +
          ' • Aire: ' + state.ambientTemp + '°C • Pista: ' + state.trackTemp + '°C' +
          (state.rainLevel > 0 ? ' • Lluvia: ' + state.rainLevel + '%' : '');
        document.getElementById('acc-live-best').textContent = state.bestSessionLapFormatted || '—';

        const bestSplits = state.bestSessionSplitsMs || [0, 0, 0];
        const tbody = document.getElementById('acc-live-tbody');
        tbody.innerHTML = drivers.map((d) => {
          const splitCells = [0, 1, 2].map((i) => {
            const txt = (d.splitsFormatted && d.splitsFormatted[i]) || '—';
            const ms = (d.splitsMs && d.splitsMs[i]) || 0;
            const isBest = ms > 0 && bestSplits[i] > 0 && ms <= bestSplits[i];
            return \`<td class="py-2.5 pr-2 text-right hidden md:table-cell \${isBest ? 'text-purple-400 font-bold' : 'text-lsa-mute'}">\${escapeHtml(txt)}</td>\`;
          }).join('');
          const posBadge = d.position === 1
            ? 'bg-lsa-gold/20 text-lsa-gold border-lsa-gold/40'
            : d.position === 2
              ? 'bg-slate-300/15 text-slate-200 border-slate-300/30'
              : d.position === 3
                ? 'bg-amber-600/20 text-amber-300 border-amber-500/40'
                : 'bg-white/5 text-lsa-mute border-lsa-wire';
          return \`
            <tr class="hover:bg-white/[0.04] transition-colors \${d.isInPits ? 'opacity-75' : ''}">
              <td class="py-2.5 pr-2">
                <span class="inline-flex items-center justify-center w-6 h-6 rounded border text-[11px] font-bold \${posBadge}">\${d.position}</span>
              </td>
              <td class="py-2.5 pr-3 font-sans">
                <div class="flex items-center gap-2">
                  <span class="inline-block w-2.5 h-2.5 rounded-full ring-2 ring-white/30" style="background:\${d.color}"></span>
                  <span class="font-semibold text-white">\${escapeHtml(d.driverName)}</span>
                  <span class="text-[10px] font-mono px-1.5 py-0.5 rounded bg-white/10 text-lsa-ink">#\${d.raceNumber}</span>
                  \${d.isInPits ? '<span class="text-[10px] font-bold px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/40">PIT</span>' : ''}
                </div>
                <div class="text-[11px] text-lsa-mute pl-4 mt-0.5">\${escapeHtml(d.carModel)} • \${d.laps} v</div>
              </td>
              <td class="py-2.5 pr-2 text-right text-lsa-ink">\${d.kmh} <span class="text-[10px] text-lsa-mute">km/h</span></td>
              <td class="py-2.5 pr-2 text-right text-white">\${escapeHtml(d.currentLapFormatted || '—')}</td>
              <td class="py-2.5 pr-2 text-right font-bold text-lsa-cyan">\${escapeHtml(d.bestLapFormatted)}</td>
              \${splitCells}
              <td class="py-2.5 text-right text-lsa-mute">\${escapeHtml(d.gapFormatted || '—')}</td>
            </tr>
          \`;
        }).join('');
      }

      function drawCanvasLoop(nowPerf) {
        if (ctx && canvas && latestLiveState && latestLiveState.liveConnected) {
          ctx.clearRect(0, 0, canvas.width, canvas.height);
          const pathPts = latestLiveState.trackPath || [];
          if (pathPts.length > 2) {
            ctx.lineJoin = 'round';
            ctx.lineCap = 'round';
            ctx.strokeStyle = '#334155';
            ctx.lineWidth = 8;
            ctx.beginPath();
            for (let i = 0; i < pathPts.length; i++) {
              const pt = pathPts[i];
              const x = (pt[0] / 100) * canvas.width;
              const y = (pt[1] / 100) * canvas.height;
              const prev = i > 0 ? pathPts[i - 1] : null;
              const bCur = typeof pt[2] === 'number' ? pt[2] : i;
              const bPrev = prev ? (typeof prev[2] === 'number' ? prev[2] : i - 1) : bCur;
              const isLoopClose = i === pathPts.length - 1 && bCur <= 4 && bPrev >= 195;
              if (i === 0 || (!isLoopClose && bCur - bPrev > 4)) {
                ctx.moveTo(x, y);
              } else {
                const next = i + 1 < pathPts.length ? pathPts[i + 1] : null;
                const bNext = next ? (typeof next[2] === 'number' ? next[2] : i + 1) : bCur;
                if (next && bNext - bCur <= 4) {
                  const nx = (next[0] / 100) * canvas.width;
                  const ny = (next[1] / 100) * canvas.height;
                  ctx.quadraticCurveTo(x, y, (x + nx) / 2, (y + ny) / 2);
                } else {
                  ctx.lineTo(x, y);
                }
              }
            }
            ctx.stroke();

            // Línea de meta en el primer punto del spline
            const s0 = pathPts[0];
            ctx.fillStyle = '#E3261B';
            ctx.beginPath();
            ctx.arc((s0[0] / 100) * canvas.width, (s0[1] / 100) * canvas.height, 4, 0, Math.PI * 2);
            ctx.fill();
          }

          const t = Math.min(1, Math.max(0, (nowPerf - lastTickTime) / interpDuration));
          const activeIds = new Set((latestLiveState.drivers || []).map((d) => d.carId));
          carAnim.forEach((c, carId) => {
            if (!activeIds.has(carId) || c.isInPits) return;
            c.curX = c.fromX + (c.toX - c.fromX) * t;
            c.curY = c.fromY + (c.toY - c.fromY) * t;
            const x = (c.curX / 100) * canvas.width;
            const y = (c.curY / 100) * canvas.height;

            ctx.fillStyle = c.color || '#23B6E0';
            ctx.beginPath();
            ctx.arc(x, y, 6, 0, Math.PI * 2);
            ctx.fill();
            ctx.lineWidth = 1.8;
            ctx.strokeStyle = '#FFFFFF';
            ctx.stroke();

            ctx.font = 'bold 11px monospace';
            ctx.fillStyle = '#E8EEF7';
            ctx.fillText('#' + c.raceNumber, x + 9, y + 4);
          });
        }
        requestAnimationFrame(drawCanvasLoop);
      }
      requestAnimationFrame(drawCanvasLoop);

      function connectAccSse() {
        try {
          const es = new EventSource('/api/acc/live/stream');
          es.onmessage = (ev) => {
            try { renderAccLive(JSON.parse(ev.data)); } catch {}
          };
          es.onerror = () => {
            es.close();
            setTimeout(connectAccSse, 3000);
          };
        } catch {}
      }
      connectAccSse();
    })();
  </script>
</body>
</html>
`;

export const MAINTENANCE_HTML = `<!DOCTYPE html>
<html lang="es" class="dark">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>En Mantenimiento — LATAM SimRacing Alliance</title>
  <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
  <link rel="icon" type="image/png" sizes="48x48" href="/favicon-48x48.png" />
  <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
  <link rel="icon" type="image/png" sizes="512x512" href="/android-chrome-512x512.png" />
  <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
  <link rel="shortcut icon" href="/favicon.ico" />

  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Chakra+Petch:ital,wght@0,500;0,600;0,700;1,600;1,700&family=JetBrains+Mono:wght@400;500;600;700&family=Saira:wght@400;500;600;700&display=swap" rel="stylesheet">

  <script src="https://cdn.tailwindcss.com"></script>
  <script src="https://unpkg.com/lucide@latest"></script>

  <script>
    tailwind.config = {
      darkMode: 'class',
      theme: {
        extend: {
          fontFamily: {
            display: ['"Chakra Petch"', '"Arial Narrow"', 'sans-serif'],
            sans: ['Saira', '"Segoe UI"', 'Roboto', 'sans-serif'],
            mono: ['"JetBrains Mono"', 'monospace'],
          },
          colors: {
            lsa: {
              night: '#060A13',
              deck: '#0C1322',
              deck2: '#111A2D',
              wire: '#1D2940',
              ink: '#E8EEF7',
              mute: '#8D9AB0',
              cyan: '#23B6E0',
              gold: '#F2B92B',
              red: '#E3261B',
            }
          }
        }
      }
    };
  </script>

  <style>
    :root {
      --night: #060A13;
      --deck: #0C1322;
      --deck2: #111A2D;
      --wire: #1D2940;
      --ink: #E8EEF7;
      --mute: #8D9AB0;
      --cyan: #23B6E0;
      --gold: #F2B92B;
      --red: #E3261B;
      --display: "Chakra Petch", "Arial Narrow", Arial, sans-serif;
      --body: "Saira", "Segoe UI", Roboto, Arial, sans-serif;
      --cut: 16px;
    }

    body {
      background-color: var(--night);
      background-image:
        radial-gradient(60% 70% at 78% 30%, rgba(35, 182, 224, 0.12), transparent 60%),
        radial-gradient(50% 60% at 15% 80%, rgba(227, 38, 27, 0.10), transparent 60%),
        linear-gradient(to bottom, #060A13, #090E1A);
      color: var(--ink);
      font-family: var(--body);
      overflow-x: clip;
      margin: 0;
      -webkit-font-smoothing: antialiased;
    }

    .tri {
      height: 4px;
      display: grid;
      grid-template-columns: 1fr 1fr 1fr;
      width: 100%;
    }
    .tri i:nth-child(1) { background: var(--cyan); }
    .tri i:nth-child(2) { background: var(--gold); }
    .tri i:nth-child(3) { background: var(--red); }

    .cut {
      clip-path: polygon(0 0, 100% 0, 100% calc(100% - var(--cut)), calc(100% - var(--cut)) 100%, 0 100%);
    }

    .tri-word {
      background: linear-gradient(90deg, #23B6E0 0 33%, #F2B92B 33% 66%, #E3261B 66%);
      -webkit-background-clip: text;
      background-clip: text;
      color: transparent;
      font-style: italic;
    }

    .pill {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      text-decoration: none;
      font: 700 13px var(--display);
      text-transform: uppercase;
      letter-spacing: .08em;
      padding: 11px 22px;
      border-radius: 999px;
      background: linear-gradient(180deg, #2a8fd8, #155fb0);
      color: #fff;
      box-shadow: 0 0 0 1px rgba(120, 190, 255, .35) inset, 0 8px 30px rgba(35, 140, 230, .35);
      transition: all 0.2s ease;
      cursor: pointer;
      white-space: nowrap;
    }
    .pill:hover {
      box-shadow: 0 0 0 1px rgba(160, 210, 255, .6) inset, 0 8px 40px rgba(35, 140, 230, .55);
      transform: translateY(-1px);
    }
    .pill.ghost {
      background: transparent;
      box-shadow: 0 0 0 1px var(--wire) inset;
      color: var(--ink);
    }
    .pill.ghost:hover {
      box-shadow: 0 0 0 1px var(--cyan) inset;
      color: #fff;
    }

    .soc-btn {
      display: grid;
      place-items: center;
      width: 36px;
      height: 36px;
      border: 1px solid var(--wire);
      border-radius: 999px;
      color: var(--mute);
      transition: all 0.2s;
    }
    .soc-btn:hover {
      color: #fff;
      border-color: var(--cyan);
      box-shadow: 0 0 16px rgba(35, 182, 224, 0.35);
    }

    .lsa-panel2 {
      background: var(--deck2);
      border: 1px solid var(--wire);
    }
  </style>
</head>
<body class="min-h-screen flex flex-col justify-between selection:bg-lsa-cyan selection:text-slate-950">

  <div>
    <div class="tri"><i></i><i></i><i></i></div>

    <header class="sticky top-0 z-40 bg-[#060A13]/95 backdrop-blur-md border-b border-lsa-wire shadow-2xl">
      <div class="max-w-[1720px] mx-auto px-4 sm:px-6 h-[66px] flex items-center justify-between gap-4">
        <div class="flex items-center gap-4">
          <a href="https://latamsimracing.com/" target="_blank" rel="noopener noreferrer" class="block">
            <img
              src="/logo-horizontal.svg"
              alt="LATAM SimRacing Alliance"
              class="h-[38px] w-auto object-contain"
            />
          </a>
        </div>

        <div class="flex items-center gap-2">
          <a href="https://discord.gg/V9hq2EBSA" target="_blank" rel="noopener noreferrer" class="soc-btn" title="Discord Oficial LSA">
            <svg class="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994.021-.041.001-.09-.041-.106a13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.929 1.793 8.18 1.793 12.061 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.894.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.028zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z"/></svg>
          </a>
          <a href="https://www.instagram.com/latam_simracing_alliance/" target="_blank" rel="noopener noreferrer" class="soc-btn" title="Instagram Oficial LSA">
            <svg class="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
          </a>
        </div>
      </div>

      <!-- SWITCHER MÓVIL DE LIVE TIMING (AC / ACC) -->
      <div class="md:hidden border-t border-lsa-wire/70 px-4 py-2 bg-[#060A13]/90">
        <div class="grid grid-cols-2 gap-1 p-1 rounded-xl bg-black/40 border border-lsa-wire">
          <a href="/" class="h-8 px-2 rounded-lg text-xs font-display font-semibold flex items-center justify-center gap-1.5 text-lsa-mute hover:text-white">
            Assetto Corsa
          </a>
          <a href="/acc" aria-current="page" class="h-9 px-2 rounded-lg text-[11px] font-display font-semibold flex items-center justify-center text-center leading-tight bg-lsa-wire text-white shadow">
            Assetto Corsa Competizione
          </a>
        </div>
      </div>
    </header>

    <main class="max-w-[1200px] mx-auto px-4 sm:px-6 py-16 sm:py-24">
      <div class="lsa-panel2 cut p-8 sm:p-14 text-center max-w-[800px] mx-auto shadow-2xl relative overflow-hidden">
        <div class="absolute -right-16 -top-16 w-56 h-56 bg-amber-500/10 rounded-full blur-3xl pointer-events-none"></div>
        <div class="absolute -left-16 -bottom-16 w-56 h-56 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none"></div>

        <div class="relative z-10 space-y-5">
          <div class="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-display italic font-bold uppercase tracking-wider bg-lsa-red/15 text-lsa-red border border-lsa-red/30">
            <i data-lucide="wrench" class="w-3.5 h-3.5"></i>
            <span>CERRADO POR MANTENIMIENTO</span>
          </div>

          <h1 class="font-display italic font-bold text-3xl sm:text-5xl text-white uppercase tracking-wide">
            LIVE TIMING <span class="tri-word">EN MANTENIMIENTO</span>
          </h1>

          <p class="text-lsa-ink/90 text-base sm:text-lg max-w-[580px] mx-auto font-sans leading-relaxed">
            Estamos realizando tareas de mantenimiento y pruebas de estabilidad en nuestros servidores de <strong>Assetto Corsa</strong>.
          </p>

          <p class="text-lsa-mute text-sm max-w-[500px] mx-auto">
            El servidor en pista sigue funcionando con normalidad. Mientras terminamos las pruebas, puedes consultar el Live Timing provisional en el siguiente enlace:
          </p>

          <div class="pt-6 flex flex-wrap items-center justify-center gap-4">
            <a href="https://br.assettohosting.com:10520/live" target="_blank" rel="noopener noreferrer" class="pill">
              <i data-lucide="activity" class="w-4 h-4"></i>
              <span>Live Timing Provisional</span>
            </a>
            <a href="https://discord.gg/V9hq2EBSA" target="_blank" rel="noopener noreferrer" class="pill ghost">
              <i data-lucide="message-square" class="w-4 h-4 text-[#5865F2]"></i>
              <span>Avisos en Discord</span>
            </a>
          </div>
        </div>
      </div>
    </main>
  </div>

  <div>
    <div class="tri"><i></i><i></i><i></i></div>

    <footer class="bg-[#060A13] border-t border-lsa-wire py-8 text-lsa-mute text-xs">
      <div class="max-w-[1720px] mx-auto px-4 sm:px-6 flex flex-wrap items-center justify-between gap-4">
        <div class="flex items-center gap-4">
          <img
            src="/logo-horizontal.svg"
            alt="LSA"
            class="h-[30px] w-auto object-contain"
          />
          <span>© 2026 LATAM SimRacing Alliance</span>
        </div>
        <div class="flex flex-wrap items-center gap-5 font-display uppercase tracking-wider text-[12px]">
          <a href="https://latamsimracing.com/" target="_blank" rel="noopener noreferrer" class="hover:text-white transition-colors">Web Oficial</a>
          <a href="https://discord.gg/V9hq2EBSA" target="_blank" rel="noopener noreferrer" class="hover:text-white transition-colors">Discord</a>
          <a href="https://www.instagram.com/latam_simracing_alliance/" target="_blank" rel="noopener noreferrer" class="hover:text-white transition-colors">Instagram</a>
        </div>
      </div>
    </footer>
  </div>

  <script>
    if (window.lucide) lucide.createIcons();

    let accAllSessions = [];
    let accActiveFilter = 'ALL';
    let accSelectedFile = '';

    function escapeHtml(str) {
      return String(str || '').replace(/[&<>"']/g, (m) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
    }

    function translateAccSessionType(type) {
      const t = String(type || '').trim().toLowerCase();
      if (!t) return 'Sesión';
      if (t === 'r' || t.includes('race') || t.includes('carrera')) return 'Carrera';
      if (t === 'q' || t.includes('qual') || t.includes('clasif')) return 'Clasificación';
      if (t === 'fp' || t.startsWith('fp') || t.includes('pract')) return 'Práctica';
      if (t.includes('superpole')) return 'Superpole';
      if (t.includes('hotlap')) return 'Vuelta rápida';
      if (t.includes('hotstint')) return 'Stint rápido';
      return type;
    }

    function renderSessionList() {
      const listEl = document.getElementById('acc-sessions-list');
      const countEl = document.getElementById('acc-sessions-count');
      const filtered = accActiveFilter === 'ALL'
        ? accAllSessions
        : accAllSessions.filter((s) => {
            const raw = (s.sessionType || '').toLowerCase();
            const f = accActiveFilter.toLowerCase();
            if (f === 'race') return raw === 'r' || raw.includes('race') || raw.includes('carrera');
            if (f === 'qualifying') return raw === 'q' || raw.includes('qual') || raw.includes('clasif');
            if (f === 'practice') return raw === 'fp' || raw.startsWith('fp') || raw.includes('pract');
            return raw === f;
          });

      countEl.textContent = filtered.length + ' sesiones';
      if (filtered.length === 0) {
        listEl.innerHTML = '<div class="py-6 text-center text-lsa-mute">No hay sesiones para este filtro.</div>';
        return;
      }

      listEl.innerHTML = filtered.map((s) => {
        const active = s.filename === accSelectedFile;
        const labelEs = translateAccSessionType(s.sessionType);
        const badgeClass = labelEs === 'Carrera'
          ? 'tag bad text-[10px]'
          : labelEs === 'Clasificación'
            ? 'tag warn text-[10px]'
            : 'tag done text-[10px]';
        return \`
          <button onclick="loadAccDetail('\${escapeHtml(s.filename)}')" class="w-full text-left p-3 rounded-xl border transition-all \${active ? 'bg-lsa-raise border-lsa-wire2 shadow-lg' : 'bg-lsa-well border-lsa-wire hover:border-lsa-wire2'}">
            <div class="flex items-center justify-between gap-2">
              <span class="font-display font-bold text-white uppercase text-sm">\${escapeHtml(s.trackName)}</span>
              <span class="\${badgeClass}">\${escapeHtml(labelEs)}</span>
            </div>
            <div class="text-[11px] text-lsa-mute truncate mt-1">\${escapeHtml(s.serverName)}</div>
            <div class="flex items-center justify-between text-[11px] font-mono text-lsa-mute mt-1.5">
              <span>\${escapeHtml(s.dateFormatted)}</span>
              <span>\${s.cars} autos \${s.wet ? '🌧️' : ''}</span>
            </div>
          </button>
        \`;
      }).join('');
    }

    async function loadAccDetail(filename) {
      accSelectedFile = filename;
      renderSessionList();
      const tbody = document.getElementById('acc-standings-body');
      tbody.innerHTML = '<tr><td colspan="8" class="py-8 text-center text-lsa-mute font-sans">Cargando clasificación...</td></tr>';

      try {
        const resp = await fetch('/api/acc/results/' + encodeURIComponent(filename));
        if (!resp.ok) throw new Error('HTTP ' + resp.status);
        const detail = await resp.json();

        document.getElementById('acc-detail-title').textContent = (detail.track || '').toUpperCase() + ' — ' + translateAccSessionType(detail.sessionType);
        document.getElementById('acc-detail-subtitle').textContent = detail.serverName + ' • ' + detail.totalLaps + ' vueltas totales' + (detail.isWet ? ' • Pista húmeda' : '');
        const bestBox = document.getElementById('acc-detail-best');
        bestBox.classList.remove('hidden');
        document.getElementById('acc-detail-best-lap').textContent = detail.bestLapFormatted || '—';
        document.getElementById('acc-detail-best-splits').textContent = (detail.bestSplitsFormatted || []).join(' / ');

        if (!detail.standings || detail.standings.length === 0) {
          tbody.innerHTML = '<tr><td colspan="8" class="py-8 text-center text-lsa-mute font-sans">Sin vueltas registradas en esta sesión.</td></tr>';
          return;
        }

        tbody.innerHTML = detail.standings.map((r) => \`
          <tr class="hover:bg-white/[0.03]">
            <td class="py-2.5 pr-2 font-bold \${r.position === 1 ? 'text-lsa-gold' : 'text-white'}">\${r.position}</td>
            <td class="py-2.5 pr-3 font-sans">
              <div class="font-semibold text-white">\${escapeHtml(r.driverName)}</div>
              <div class="text-[11px] text-lsa-mute">#\${r.raceNumber} \${r.teamName ? '• ' + escapeHtml(r.teamName) : ''}</div>
            </td>
            <td class="py-2.5 pr-3 font-sans text-lsa-ink/90">\${escapeHtml(r.carModel)}</td>
            <td class="py-2.5 pr-3 text-right text-white">\${r.lapCount}</td>
            <td class="py-2.5 pr-3 text-right font-bold \${r.bestLapFormatted === detail.bestLapFormatted ? 'text-[#C9A2FF]' : 'text-[#4ADE80]'}">\${escapeHtml(r.bestLapFormatted)}</td>
            <td class="py-2.5 pr-3 text-right text-lsa-mute hidden md:table-cell">\${escapeHtml((r.bestSplitsFormatted || []).join(' / '))}</td>
            <td class="py-2.5 pr-3 text-right text-lsa-mute">\${escapeHtml(r.gapFormatted || '—')}</td>
            <td class="py-2.5 text-right">
              <span class="text-emerald-400">\${r.validLaps}</span>/<span class="text-rose-400">\${r.invalidLaps}</span>
            </td>
          </tr>
        \`).join('');
      } catch {
        tbody.innerHTML = '<tr><td colspan="8" class="py-8 text-center text-rose-400 font-sans">Error al cargar el detalle de la sesión.</td></tr>';
      }
    }

    document.querySelectorAll('.acc-filter-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        accActiveFilter = btn.getAttribute('data-filter') || 'ALL';
        document.querySelectorAll('.acc-filter-btn').forEach((b) => {
          b.className = 'acc-filter-btn h-8 px-3 rounded-[10px] text-xs font-display font-semibold text-lsa-mute hover:text-white';
        });
        btn.className = 'acc-filter-btn h-8 px-3 rounded-[10px] text-xs font-display font-semibold bg-lsa-raise text-white shadow';
        renderSessionList();
      });
    });

    (async function initAcc() {
      try {
        const resp = await fetch('/api/acc/results');
        accAllSessions = await resp.json();
        renderSessionList();
        if (accAllSessions.length > 0) {
          await loadAccDetail(accAllSessions[0].filename);
        }
      } catch {
        document.getElementById('acc-sessions-list').innerHTML = '<div class="py-6 text-center text-rose-400">Error al conectar con la API de ACC.</div>';
      }

      // Conectar al stream SSE de Broadcast en vivo con interpolación a 60 FPS
      const livePanel = document.getElementById('acc-live-panel');
      const liveBadge = document.getElementById('acc-live-badge');
      const liveFlag = document.getElementById('acc-live-flag');
      const canvas = document.getElementById('acc-live-canvas');
      const ctx = canvas ? canvas.getContext('2d') : null;

      let latestLiveState = null;
      let lastTickTime = performance.now();
      let interpDuration = 500;
      const carAnim = new Map();

      function renderAccLive(state) {
        if (!state || !state.liveConnected) {
          latestLiveState = null;
          livePanel.classList.add('hidden');
          liveBadge.textContent = '● Broadcast desconectado';
          liveBadge.className = 'tag font-mono';
          return;
        }

        const nowPerf = performance.now();
        if (latestLiveState && nowPerf - lastTickTime > 80) {
          interpDuration = Math.min(1200, Math.max(200, nowPerf - lastTickTime));
        }
        lastTickTime = nowPerf;
        latestLiveState = state;

        const drivers = state.drivers || [];
        drivers.forEach((d) => {
          const prev = carAnim.get(d.carId);
          if (!prev) {
            carAnim.set(d.carId, {
              fromX: d.mapPercentX, fromY: d.mapPercentY,
              toX: d.mapPercentX, toY: d.mapPercentY,
              curX: d.mapPercentX, curY: d.mapPercentY,
              fromSpline: d.splinePct || 0, toSpline: d.splinePct || 0, curSpline: d.splinePct || 0,
              color: d.color, raceNumber: d.raceNumber, isInPits: d.isInPits,
            });
          } else {
            prev.fromX = prev.curX;
            prev.fromY = prev.curY;
            prev.toX = d.mapPercentX;
            prev.toY = d.mapPercentY;
            prev.fromSpline = prev.curSpline;
            prev.toSpline = d.splinePct || 0;
            prev.color = d.color;
            prev.raceNumber = d.raceNumber;
            prev.isInPits = d.isInPits;
          }
        });

        livePanel.classList.remove('hidden');
        liveBadge.textContent = 'En vivo (' + drivers.length + ')';
        liveBadge.className = 'tag live font-mono';

        const ySecs = state.yellowSectors || [];
        if (ySecs.length > 0) {
          liveFlag.textContent = 'BANDERA AMARILLA — SECTOR ' + ySecs.join(', ');
          liveFlag.className = 'text-[10px] font-bold px-2 py-0.5 rounded border uppercase bg-amber-500/20 text-amber-300 border-amber-500/50 animate-pulse';
        } else {
          liveFlag.textContent = 'BANDERA VERDE';
          liveFlag.className = 'text-[10px] font-bold px-2 py-0.5 rounded border uppercase bg-emerald-500/15 text-emerald-300 border-emerald-500/40';
        }

        document.getElementById('acc-live-track').textContent = (state.trackName || 'ACC').toUpperCase() + ' — ' + translateAccSessionType(state.sessionType);
        document.getElementById('acc-live-meta').textContent =
          'Restante: ' + (state.timeLeftFormatted || '--:--') +
          ' • Aire: ' + state.ambientTemp + '°C • Pista: ' + state.trackTemp + '°C' +
          (state.rainLevel > 0 ? ' • Lluvia: ' + state.rainLevel + '%' : '');
        document.getElementById('acc-live-best').textContent = state.bestSessionLapFormatted || '—';

        const bestSplits = state.bestSessionSplitsMs || [0, 0, 0];
        const tbody = document.getElementById('acc-live-tbody');
        tbody.innerHTML = drivers.map((d) => {
          const splitCells = [0, 1, 2].map((i) => {
            const txt = (d.splitsFormatted && d.splitsFormatted[i]) || '—';
            const ms = (d.splitsMs && d.splitsMs[i]) || 0;
            const isBest = ms > 0 && bestSplits[i] > 0 && ms <= bestSplits[i];
            return \`<td class="py-2.5 pr-2 text-right hidden md:table-cell \${isBest ? 'text-purple-400 font-bold' : 'text-lsa-mute'}">\${escapeHtml(txt)}</td>\`;
          }).join('');
          const posBadge = d.position === 1
            ? 'bg-lsa-gold/20 text-lsa-gold border-lsa-gold/40'
            : d.position === 2
              ? 'bg-slate-300/15 text-slate-200 border-slate-300/30'
              : d.position === 3
                ? 'bg-amber-600/20 text-amber-300 border-amber-500/40'
                : 'bg-white/5 text-lsa-mute border-lsa-wire';
          return \`
            <tr class="hover:bg-white/[0.04] transition-colors \${d.isInPits ? 'opacity-75' : ''}">
              <td class="py-2.5 pr-2">
                <span class="inline-flex items-center justify-center w-6 h-6 rounded border text-[11px] font-bold \${posBadge}">\${d.position}</span>
              </td>
              <td class="py-2.5 pr-3 font-sans">
                <div class="flex items-center gap-2">
                  <span class="inline-block w-2.5 h-2.5 rounded-full ring-2 ring-white/30" style="background:\${d.color}"></span>
                  <span class="font-semibold text-white">\${escapeHtml(d.driverName)}</span>
                  <span class="text-[10px] font-mono px-1.5 py-0.5 rounded bg-white/10 text-lsa-ink">#\${d.raceNumber}</span>
                  \${d.isInPits ? '<span class="text-[10px] font-bold px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/40">PIT</span>' : ''}
                </div>
                <div class="text-[11px] text-lsa-mute pl-4 mt-0.5">\${escapeHtml(d.carModel)} • \${d.laps} v</div>
              </td>
              <td class="py-2.5 pr-2 text-right text-lsa-ink">\${d.kmh} <span class="text-[10px] text-lsa-mute">km/h</span></td>
              <td class="py-2.5 pr-2 text-right text-white">\${escapeHtml(d.currentLapFormatted || '—')}</td>
              <td class="py-2.5 pr-2 text-right font-bold text-lsa-cyan">\${escapeHtml(d.bestLapFormatted)}</td>
              \${splitCells}
              <td class="py-2.5 text-right text-lsa-mute">\${escapeHtml(d.gapFormatted || '—')}</td>
            </tr>
          \`;
        }).join('');
      }

      function drawCanvasLoop(nowPerf) {
        if (ctx && canvas && latestLiveState && latestLiveState.liveConnected) {
          ctx.clearRect(0, 0, canvas.width, canvas.height);
          const pathPts = latestLiveState.trackPath || [];
          if (pathPts.length > 2) {
            ctx.lineJoin = 'round';
            ctx.lineCap = 'round';
            ctx.strokeStyle = '#334155';
            ctx.lineWidth = 8;
            ctx.beginPath();
            for (let i = 0; i < pathPts.length; i++) {
              const pt = pathPts[i];
              const x = (pt[0] / 100) * canvas.width;
              const y = (pt[1] / 100) * canvas.height;
              const prev = i > 0 ? pathPts[i - 1] : null;
              const bCur = typeof pt[2] === 'number' ? pt[2] : i;
              const bPrev = prev ? (typeof prev[2] === 'number' ? prev[2] : i - 1) : bCur;
              const isLoopClose = i === pathPts.length - 1 && bCur <= 4 && bPrev >= 195;
              if (i === 0 || (!isLoopClose && bCur - bPrev > 4)) {
                ctx.moveTo(x, y);
              } else {
                const next = i + 1 < pathPts.length ? pathPts[i + 1] : null;
                const bNext = next ? (typeof next[2] === 'number' ? next[2] : i + 1) : bCur;
                if (next && bNext - bCur <= 4) {
                  const nx = (next[0] / 100) * canvas.width;
                  const ny = (next[1] / 100) * canvas.height;
                  ctx.quadraticCurveTo(x, y, (x + nx) / 2, (y + ny) / 2);
                } else {
                  ctx.lineTo(x, y);
                }
              }
            }
            ctx.stroke();

            // Línea de meta en el primer punto del spline
            const s0 = pathPts[0];
            ctx.fillStyle = '#E3261B';
            ctx.beginPath();
            ctx.arc((s0[0] / 100) * canvas.width, (s0[1] / 100) * canvas.height, 4, 0, Math.PI * 2);
            ctx.fill();
          }

          const t = Math.min(1, Math.max(0, (nowPerf - lastTickTime) / interpDuration));
          const activeIds = new Set((latestLiveState.drivers || []).map((d) => d.carId));
          carAnim.forEach((c, carId) => {
            if (!activeIds.has(carId) || c.isInPits) return;
            c.curX = c.fromX + (c.toX - c.fromX) * t;
            c.curY = c.fromY + (c.toY - c.fromY) * t;
            const x = (c.curX / 100) * canvas.width;
            const y = (c.curY / 100) * canvas.height;

            ctx.fillStyle = c.color || '#23B6E0';
            ctx.beginPath();
            ctx.arc(x, y, 6, 0, Math.PI * 2);
            ctx.fill();
            ctx.lineWidth = 1.8;
            ctx.strokeStyle = '#FFFFFF';
            ctx.stroke();

            ctx.font = 'bold 11px monospace';
            ctx.fillStyle = '#E8EEF7';
            ctx.fillText('#' + c.raceNumber, x + 9, y + 4);
          });
        }
        requestAnimationFrame(drawCanvasLoop);
      }
      requestAnimationFrame(drawCanvasLoop);

      function connectAccSse() {
        try {
          const es = new EventSource('/api/acc/live/stream');
          es.onmessage = (ev) => {
            try { renderAccLive(JSON.parse(ev.data)); } catch {}
          };
          es.onerror = () => {
            es.close();
            setTimeout(connectAccSse, 3000);
          };
        } catch {}
      }
      connectAccSse();
    })();
  </script>
</body>
</html>
`;
