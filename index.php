<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>Bleach Chronicles | Story & Themes</title>
  <meta name="description" content="Explore Bleach Chronicles with story themes, arc summaries, character profiles, and interactive guides." />
  <link rel="canonical" href="http://localhost/Bleach_Chronicles/" />
  <meta name="theme-color" content="#000000" />
  <meta http-equiv="Content-Security-Policy" content="default-src 'self'; img-src 'self' data:; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src https://fonts.gstatic.com; script-src 'self' https://unpkg.com; media-src 'self'; frame-src 'self' https://www.youtube.com https://www.youtube-nocookie.com; base-uri 'self';" />
  <link rel="icon" type="image/png" sizes="16x16" href="assets/images/favicon.png" />
  <link rel="stylesheet" href="assets/css/style.css" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Noto+Sans+JP:wght@700;800&family=Rajdhani:wght@400;600;700&family=Share+Tech+Mono&family=Space+Grotesk:wght@300;400;500;600&display=swap" rel="stylesheet" />
</head>
<body class="cyberpunk">
  <a class="skip-link" href="#hub">Skip to content</a>
  <div class="cyberpunk-bg" aria-hidden="true">
    <div class="bg-fog"></div>
    <div class="bg-grid"></div>
    <div class="bg-noise"></div>
  </div>
  <header class="site-header">
    <nav class="nav">
      <div class="brand">Bleach Chronicles</div>
      <div class="nav-links">
        <a href="#tybw">Intro</a>
        <a href="#telemetry">Status</a>
        <a href="#featured">Modules</a>
        <a href="#showcase">Gallery</a>
        <a href="#wallpapers">Wallpapers</a>
        <a href="#streaming-cta">Streaming</a>
        <a href="#hub">Codex</a>
        <a href="#credits">Credits</a>
        <a href="#privacy">Privacy</a>
      </div>
      <div class="system-indicators">
        <span>MODE: NIGHT</span>
        <span>SIGNAL: OK</span>
      </div>
      <div class="nav-actions">
        <a class="nav-cta" href="#hub">Enter Codex</a>
        <div class="audio-status" id="audio-status" aria-live="polite">
          Now Playing: TYBW Signal
        </div>
        <button class="icon-button menu-toggle" type="button" data-menu-toggle aria-label="Open menu" aria-controls="sidebar" aria-expanded="false">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M3 6h18M3 12h18M3 18h18" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
          </svg>
        </button>
        <button class="icon-button settings-toggle" type="button" data-settings-toggle aria-label="Open settings" aria-controls="settings-panel" aria-expanded="false">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M12 8a4 4 0 100 8 4 4 0 000-8zm9 4l-2.1-.7.3-2.2-2.1-1.2-1.6 1.5-2.1-.8L11 5h-2l-.4 2.6-2.1.8-1.6-1.5-2.1 1.2.3 2.2L3 12l2.1.7-.3 2.2 2.1 1.2 1.6-1.5 2.1.8L9 19h2l.4-2.6 2.1-.8 1.6 1.5 2.1-1.2-.3-2.2L21 12z" fill="currentColor" />
          </svg>
        </button>
        <button class="icon-button overflow-toggle" type="button" data-overflow-toggle aria-label="More options" aria-controls="overflow-menu" aria-expanded="false">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <circle cx="12" cy="5" r="2" fill="currentColor" />
            <circle cx="12" cy="12" r="2" fill="currentColor" />
            <circle cx="12" cy="19" r="2" fill="currentColor" />
          </svg>
        </button>
        <div class="overflow-menu" id="overflow-menu" role="menu" aria-label="Overflow menu">
          <button type="button" role="menuitem" data-overflow-action="share">Share page</button>
          <button type="button" role="menuitem" data-overflow-action="settings">Open settings</button>
          <button type="button" role="menuitem" data-overflow-action="top">Back to top</button>
        </div>
        <div class="settings-panel" id="settings-panel" role="dialog" aria-label="Site settings">
          <div class="settings-head">
            <strong>Site Settings</strong>
            <button class="icon-button" type="button" data-settings-close aria-label="Close settings">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M6 6l12 12M18 6l-12 12" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
              </svg>
            </button>
          </div>
          <label class="toggle">
            <input type="checkbox" id="toggle-cyberpunk" checked />
            <span>Cyberpunk mode</span>
          </label>
          <label class="toggle">
            <input type="checkbox" id="toggle-jp" checked />
            <span>Show JP accents</span>
          </label>
          <label class="toggle">
            <input type="checkbox" id="toggle-contrast" />
            <span>High contrast</span>
          </label>
          <label class="toggle">
            <input type="checkbox" id="toggle-motion" />
            <span>Reduce motion</span>
          </label>
          <label class="toggle">
            <input type="checkbox" id="toggle-bgm" />
            <span>Background music</span>
          </label>
          <label class="range-control">
            <span>Bass cue volume</span>
            <input type="range" id="bass-volume" min="0" max="100" value="50" />
          </label>
        </div>
      </div>
    </nav>
  </header>

  <aside class="sidebar" id="sidebar" aria-label="Site menu">
    <div class="sidebar-head">
      <strong>Navigation</strong>
      <button class="icon-button" type="button" data-sidebar-close aria-label="Close menu">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M6 6l12 12M18 6l-12 12" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
        </svg>
      </button>
    </div>
    <nav class="sidebar-links">
      <a href="#tybw">Intro</a>
      <a href="#telemetry">Status</a>
      <a href="#featured">Modules</a>
      <a href="#showcase">Gallery</a>
      <a href="#wallpapers">Wallpapers</a>
      <a href="#streaming-cta">Streaming</a>
      <a href="#hub">Codex</a>
      <a href="#credits">Credits</a>
      <a href="#privacy">Privacy</a>
    </nav>
    <div class="sidebar-panel">
      <p class="tag">Power Index</p>
      <p>Captains engaged: 13</p>
      <p>Quincy portals: Active</p>
      <p>Blood War status: Escalating</p>
    </div>
  </aside>
  <div class="sidebar-backdrop" data-sidebar-close aria-hidden="true"></div>

  <main id="app"></main>

  <footer class="site-footer">
    <div>Bleach fan experience. Built with React + PHP.</div>
    <div class="footer-links">
      <a href="#privacy">Privacy Policy</a>
      <a href="mailto:abirashraful2@gmail.com">Contact</a>
      <a href="https://github.com/AshAbiro" target="_blank" rel="noopener noreferrer">GitHub</a>
      <a href="admin.php">Admin</a>
    </div>
  </footer>

  <audio id="bgm-audio" preload="auto" loop hidden>
    <source src="assets/audio/bgm.mp3" type="audio/mpeg" />
  </audio>
  <?php $bassCueSrc = 'assets/audio/bass-cue.mp3'; ?>
  <audio
    id="bass-cue-audio"
    preload="none"
    hidden
    <?php echo file_exists(__DIR__ . '/' . $bassCueSrc) ? 'data-src="' . $bassCueSrc . '"' : ''; ?>
  ></audio>

  <script src="https://unpkg.com/react@18/umd/react.production.min.js"></script>
  <script src="https://unpkg.com/react-dom@18/umd/react-dom.production.min.js"></script>
  <script src="https://unpkg.com/htm@3.1.1/dist/htm.umd.js"></script>
  <script src="assets/js/app.js"></script>
</body>
</html>
