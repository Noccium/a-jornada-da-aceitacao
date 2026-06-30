/**
 * audio.js — Gerenciamento de áudio global
 * A Jornada da Aceitação
 *
 * Uso: AudioManager.tocar('nome_do_arquivo');  // sem extensão
 * O controle de volume é inserido automaticamente em .game-header.
 * Arquivos esperados em: <raiz>/.claude/songs/<nome>.mp3
 */

const AudioManager = (() => {
  const VOL_KEY = 'taq_volume';
  const isRoot  = !window.location.pathname.replace(/\\/g, '/').includes('/telas/');
  const BASE    = isRoot ? '.claude/songs/' : '../songs/';

  const audio = new Audio();
  audio.loop = true;
  audio.volume = Math.max(0, Math.min(1, parseFloat(localStorage.getItem(VOL_KEY) ?? '0.6')));

  let btnEl    = null;
  let sliderEl = null;
  let prevVol  = audio.volume;

  // ── SVG icons (sem emoji) ────────────────────────────────────
  const SVG_HIGH = `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3A4.5 4.5 0 0 0 14 7.97v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z"/></svg>`;
  const SVG_LOW  = `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M18.5 12A4.5 4.5 0 0 0 16 7.97v8.05c1.48-.73 2.5-2.25 2.5-4.02zM5 9v6h4l5 5V4L9 9H5z"/></svg>`;
  const SVG_MUTE = `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M16.5 12A4.5 4.5 0 0 0 14 7.97v2.21l2.45 2.45c.03-.2.05-.41.05-.63zm2.5 0c0 .94-.2 1.82-.54 2.64l1.51 1.51C20.63 14.91 21 13.5 21 12c0-4.28-2.99-7.86-7-8.77v2.06c2.89.86 5 3.54 5 6.71zM4.27 3L3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25c-.67.52-1.42.93-2.25 1.18v2.06c1.38-.31 2.63-.95 3.69-1.81L19.73 21 21 19.73l-9-9L4.27 3zM12 4L9.91 6.09 12 8.18V4z"/></svg>`;

  // ── Reprodução ───────────────────────────────────────────────
  function tocar(nome) {
    audio.src = BASE + nome + '.mp3';
    audio.volume = Math.max(0, Math.min(1, parseFloat(localStorage.getItem(VOL_KEY) ?? '0.6')));

    const doPlay = () => {
      audio.play().catch(() => {
        // autoplay bloqueado: inicia na primeira interação do usuário
        const retry = () => audio.play().catch(() => {});
        document.addEventListener('mousemove', retry, { once: true });
        document.addEventListener('click',     retry, { once: true });
        document.addEventListener('keydown',   retry, { once: true });
      });
    };

    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', doPlay);
    } else {
      doPlay();
    }
  }

  // ── Volume ───────────────────────────────────────────────────
  function setVolume(v) {
    const val = Math.max(0, Math.min(1, v));
    audio.volume = val;
    localStorage.setItem(VOL_KEY, val);
    _syncIcone(val);
    if (sliderEl) sliderEl.value = val;
  }

  function _syncIcone(v) {
    if (!btnEl) return;
    btnEl.innerHTML = v === 0 ? SVG_MUTE : v < 0.4 ? SVG_LOW : SVG_HIGH;
  }

  // ── Controle de UI ───────────────────────────────────────────
  function _inserirControle() {
    if (document.querySelector('.audio-control')) return;

    const vol = parseFloat(localStorage.getItem(VOL_KEY) ?? '0.6');

    const wrap = document.createElement('div');

    const header  = document.querySelector('.game-header');
    const hpPanel = document.querySelector('.hp-flutuante');
    if (header) {
      wrap.className = 'audio-control';
      header.appendChild(wrap);
    } else if (hpPanel) {
      // Mapa: encaixa ao lado do painel de HP existente
      const sep = document.createElement('div');
      sep.style.cssText = 'width:1px;height:28px;background:rgba(200,160,64,0.25);flex-shrink:0;';
      hpPanel.appendChild(sep);
      wrap.className = 'audio-control';
      hpPanel.appendChild(wrap);
    } else {
      // Páginas sem header: widget fixo no canto superior direito
      wrap.className = 'audio-control audio-control-float';
      document.body.appendChild(wrap);
    }

    btnEl = document.createElement('button');
    btnEl.className = 'audio-btn';
    btnEl.title = 'Silenciar / Ativar áudio';

    sliderEl = document.createElement('input');
    sliderEl.type      = 'range';
    sliderEl.className = 'volume-slider';
    sliderEl.min       = '0';
    sliderEl.max       = '1';
    sliderEl.step      = '0.02';
    sliderEl.value     = vol;

    wrap.appendChild(btnEl);
    wrap.appendChild(sliderEl);

    _syncIcone(vol);

    sliderEl.addEventListener('input', e => {
      const v = parseFloat(e.target.value);
      if (v > 0) prevVol = v;
      setVolume(v);
    });

    btnEl.addEventListener('click', () => {
      if (audio.volume > 0) {
        prevVol = audio.volume;
        setVolume(0);
      } else {
        setVolume(prevVol || 0.6);
      }
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', _inserirControle);
  } else {
    _inserirControle();
  }

  return { tocar, setVolume };
})();
