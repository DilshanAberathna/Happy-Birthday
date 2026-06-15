/* ==========================================================================
   ROMANTIC BIRTHDAY WEBSITE – INTERACTIVE LOGIC v6
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

    // ── DOM REFS ──────────────────────────────────────────────────────────
    const introOverlay       = document.getElementById('introOverlay');
    const bgMusic            = document.getElementById('bgMusic');
    const starsContainer     = document.getElementById('starsContainer');
    const floatingHeartsContainer = document.getElementById('floatingHeartsContainer');
    const shootingStarsContainer  = document.getElementById('shootingStarsContainer');
    const fairyLights        = document.getElementById('fairyLights');
    const bulbsContainer     = document.getElementById('bulbsContainer');
    const bannerOverlay      = document.getElementById('bannerOverlay');
    const dashboard          = document.getElementById('dashboard');
    const typewriterSubtitle = document.getElementById('typewriterSubtitle');
    const headerSparkles     = document.getElementById('headerSparkles');

    const btnTurnOnLights = document.getElementById('btnTurnOnLights');
    const btnPlayMusic    = document.getElementById('btnPlayMusic');
    const btnDecorate     = document.getElementById('btnDecorate');
    const btnShowCake     = document.getElementById('btnShowCake');
    const btnOpenGift     = document.getElementById('btnOpenGift');
    const candleFlame     = document.getElementById('candleFlame');

    const tabButtons  = document.querySelectorAll('.tab-btn');
    const tabPanels   = document.querySelectorAll('.tab-panel');

    const envelopeWrapper = document.getElementById('envelopeWrapper');
    const loveLetterText  = document.getElementById('loveLetterText');
    const envelopeHint    = document.getElementById('envelopeHint');

    const cardsDeck     = document.getElementById('cardsDeck');
    const btnNextReason = document.getElementById('btnNextReason');
    const btnResetDeck  = document.getElementById('btnResetDeck');
    let activeCardIndex = 0;

    const polaroidCards  = document.querySelectorAll('.polaroid-card');
    const lightboxModal  = document.getElementById('lightboxModal');
    const lightboxMedia  = document.getElementById('lightboxMedia');
    const lightboxTitle  = document.getElementById('lightboxTitle');
    const lightboxDesc   = document.getElementById('lightboxDesc');
    const lightboxClose  = document.getElementById('lightboxClose');

    const musicToggleBtn = document.getElementById('musicToggleBtn');
    const pausePath      = musicToggleBtn.querySelector('.pause-path');
    const playPath       = musicToggleBtn.querySelector('.play-path');

    // ── STATE ──────────────────────────────────────────────────────────────
    let audioCtx        = null;
    let synthIntervalId = null;
    let isSynthPlaying  = false;
    let letterOpened    = false;

    // ── DATA ───────────────────────────────────────────────────────────────
    const memoriesData = [
        {
            title: 'Under the Stars ✨',
            desc: 'The magical night we stayed up just talking about everything and nothing. Looking at the stars, I realized the brightest star in the universe was sitting right next to me.',
            img: 'assets/couple.png'
        },
        {
            title: 'Spring Picnic 🌸',
            desc: 'A warm sunny afternoon under the cherry blossom trees. Petals were falling all around, but I couldn\'t take my eyes off how gorgeous you looked laughing in the sunshine.',
            img: 'assets/picnic.png'
        },
        {
            title: 'Rainy Days 🌧️',
            desc: 'Getting caught in a sudden storm, sharing a single umbrella. We got completely soaked — but I have never felt warmer or happier than when I was holding you close in the rain.',
            img: 'assets/walk.png'
        }
    ];

    const letterContent =
`Happy Birthday, my beautiful girl! 💖

Happy Birthday to the most precious person in my life. 🌹

Today is not just your birthday,it's the day the world was blessed with someone as beautiful, kind, and special as you. I hope this new year of your life brings you endless happiness, good health, success, peace, and all the love you deserve.

Thank you for being with me through my hardest times. When life became difficult, you stayed by my side, supported me, and never stopped believing in me. I will always be grateful for that.

Wuwy, I want you to know how much I love, respect, care for, and appreciate you. Your smile brightens my darkest days, and your presence makes my life better in ways I can never fully explain.

As you celebrate another year, my wish is that every dream you have comes true, every challenge makes you stronger, and every day gives you a new reason to smile. May your life be filled with beautiful memories, endless laughter, and all the happiness your heart can hold.

Thank you for choosing me and for being my safe place. I promise to always support you, protect you, and stand beside you through every chapter of life.

Happy Birthday, my beautiful Wuwy. ❤️

May this year be your happiest one yet.🌸

Happy Birthday, My Love! ✨`;

    // ──────────────────────────────────────────────────────────────────────
    //  1.  INTRO STEP TRANSITIONS
    // ──────────────────────────────────────────────────────────────────────
    function transitionStep(fromId, toId) {
        const from = document.getElementById(fromId);
        const to   = document.getElementById(toId);
        from.classList.remove('active');
        setTimeout(() => {
            from.classList.add('hidden');
            to.classList.remove('hidden');
            requestAnimationFrame(() => {
                requestAnimationFrame(() => to.classList.add('active'));
            });
        }, 750);
    }

    // STEP 1 → 2: Lights On
    btnTurnOnLights.addEventListener('click', () => {
        introOverlay.classList.add('lights-on');
        document.body.style.background = 'var(--bg-light-grad)';
        generateFairyLights();
        generateTwinklingStars();
        fairyLights.classList.add('show');
        transitionStep('step1', 'step2');
    });

    // STEP 2 → 3: Play Music
    btnPlayMusic.addEventListener('click', () => {
        initMusicBox();
        startFloatingHearts();
        startShootingStars();
        bgMusic.play().then(() => stopMusicBox()).catch(() => {});
        transitionStep('step2', 'step3');
    });

    // STEP 3 → 4: Decorate
    btnDecorate.addEventListener('click', () => {
        bannerOverlay.classList.add('show');
        transitionStep('step3', 'step4');
    });

    // STEP 4 → 5: Show Cake
    btnShowCake.addEventListener('click', () => {
        transitionStep('step4', 'step5');
    });

    // STEP 5: Blow out candle
    candleFlame.addEventListener('click', () => {
        // Extinguish flame
        const outer = candleFlame.querySelector('.flame-outer');
        const inner = candleFlame.querySelector('.flame-inner');
        const core  = candleFlame.querySelector('.flame-core');
        [outer, inner, core].forEach(el => {
            if (el) { el.style.transition = 'opacity 0.4s'; el.style.opacity = '0'; }
        });
        candleFlame.style.pointerEvents = 'none';

        // Puff of smoke emoji at flame position
        spawnSmokePuff();

        // Blow sound + confetti
        playBlowSound();
        triggerConfettiStorm();

        // Move to step 6
        setTimeout(() => transitionStep('step5', 'step6'), 1800);
    });

    // STEP 6 → DASHBOARD: "Open Your Gift" — SAND BLAST 💥
    btnOpenGift.addEventListener('click', () => {
        introOverlay.style.transition = 'opacity 0.9s ease';
        introOverlay.style.opacity = '0';
        introOverlay.style.pointerEvents = 'none';

        // Extra confetti burst when opening gift
        confetti({ particleCount: 120, spread: 120, origin: { y: 0.5 }, colors: ['#ff4d6d','#ffccd5','#fff','#ffcc00','#a855f7'] });

        setTimeout(() => {
            introOverlay.classList.add('hidden');
            dashboard.classList.remove('hidden');

            // ── SAND BLAST: all blast-target elements fly from random directions ──
            const blastTargets = Array.from(document.querySelectorAll('.blast-target'));

            blastTargets.forEach((el, i) => {
                const angle    = Math.random() * Math.PI * 2;
                const distance = 250 + Math.random() * 450;
                const bx  = Math.cos(angle) * distance;
                const by  = Math.sin(angle) * distance;
                const rot = (Math.random() - 0.5) * 480;
                const delay = Math.random() * 0.12; // staggered but almost simultaneous

                el.style.setProperty('--blast-x',     `${bx}px`);
                el.style.setProperty('--blast-y',     `${by}px`);
                el.style.setProperty('--blast-rot',   `${rot}deg`);
                el.style.setProperty('--blast-delay', `${delay}s`);
                el.classList.add('blasting');
            });

            // Show dashboard, start typewriter
            requestAnimationFrame(() => {
                dashboard.classList.add('show');
                setTimeout(() => {
                    typeWriterEffect(
                        typewriterSubtitle,
                        'Wishing you a day as beautiful, bright, and warm as your smile ❤️',
                        42
                    );
                    startHeaderSparkles();
                }, 200);
            });

            // Remove blast classes after animation completes
            setTimeout(() => {
                blastTargets.forEach(el => el.classList.remove('blasting'));
            }, 1400);

        }, 900);
    });

    // ──────────────────────────────────────────────────────────────────────
    //  2.  FAIRY LIGHTS & TWINKLING STARS
    // ──────────────────────────────────────────────────────────────────────
    function generateFairyLights() {
        const count = Math.floor(window.innerWidth / 44);
        bulbsContainer.innerHTML = '';
        for (let i = 0; i < count; i++) {
            const b = document.createElement('div');
            b.className = 'bulb';
            bulbsContainer.appendChild(b);
        }
    }

    function generateTwinklingStars() {
        starsContainer.innerHTML = '';
        for (let i = 0; i < 70; i++) {
            const s = document.createElement('div');
            s.className = 'star';
            const sz = Math.random() * 3 + 1;
            Object.assign(s.style, {
                width:          `${sz}px`,
                height:         `${sz}px`,
                left:           `${Math.random() * 100}%`,
                top:            `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 4}s`,
                animationDuration: `${2 + Math.random() * 2}s`
            });
            starsContainer.appendChild(s);
        }
    }

    window.addEventListener('resize', () => {
        if (introOverlay.classList.contains('lights-on')) generateFairyLights();
    });

    // ──────────────────────────────────────────────────────────────────────
    //  3.  FLOATING HEARTS
    // ──────────────────────────────────────────────────────────────────────
    const HEARTS = ['❤️','💖','💕','💗','🌸','✨','💫','🌷','🦋','⭐'];
    let heartsInterval = null;

    function startFloatingHearts() {
        if (heartsInterval) return;
        for (let i = 0; i < 8; i++) createHeart(true);
        heartsInterval = setInterval(() => createHeart(false), 1000);
    }

    function createHeart(randomY = false) {
        const el = document.createElement('div');
        el.className = 'heart-particle';
        el.innerHTML = HEARTS[Math.floor(Math.random() * HEARTS.length)];
        const dur   = 6 + Math.random() * 5;
        const delay = Math.random() * 2;
        const size  = 14 + Math.random() * 18;
        Object.assign(el.style, {
            left:              `${Math.random() * 100}%`,
            fontSize:          `${size}px`,
            animationDuration: `${dur}s`,
            animationDelay:    `${delay}s`
        });
        if (randomY) el.style.transform = `translateY(-${Math.random() * 80}vh)`;
        floatingHeartsContainer.appendChild(el);
        setTimeout(() => el.remove(), (dur + delay) * 1000);
    }

    // ──────────────────────────────────────────────────────────────────────
    //  4.  SHOOTING STARS ✦
    // ──────────────────────────────────────────────────────────────────────
    function startShootingStars() {
        setInterval(spawnShootingStar, 2200);
    }

    function spawnShootingStar() {
        const el = document.createElement('div');
        el.className = 'shooting-star';
        const startX   = Math.random() * 80;
        const startY   = Math.random() * 40;
        const length   = 120 + Math.random() * 200;
        const angle    = 20 + Math.random() * 25; // degrees going down-right
        const dur      = 0.8 + Math.random() * 0.6;
        const rad      = (angle * Math.PI) / 180;
        const travelX  = Math.cos(rad) * 600;
        const travelY  = Math.sin(rad) * 600;

        Object.assign(el.style, {
            left:              `${startX}%`,
            top:               `${startY}%`,
            width:             `${length}px`,
            '--angle':         `${angle}deg`,
            '--travel-x':      `${travelX}px`,
            '--travel-y':      `${travelY}px`,
            animationDuration: `${dur}s`
        });
        shootingStarsContainer.appendChild(el);
        setTimeout(() => el.remove(), dur * 1000 + 200);
    }

    // ──────────────────────────────────────────────────────────────────────
    //  5.  HEADER SPARKLES ✨
    // ──────────────────────────────────────────────────────────────────────
    const SPARKLE_EMOJIS = ['✨','⭐','💫','🌟','✦','❋'];

    function startHeaderSparkles() {
        setInterval(() => {
            const sp = document.createElement('div');
            sp.className = 'header-sparkle';
            sp.textContent = SPARKLE_EMOJIS[Math.floor(Math.random() * SPARKLE_EMOJIS.length)];
            Object.assign(sp.style, {
                left:           `${10 + Math.random() * 80}%`,
                top:            `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 0.5}s`,
                animationDuration: `${1.5 + Math.random() * 1}s`,
                fontSize:       `${12 + Math.random() * 10}px`
            });
            headerSparkles.appendChild(sp);
            setTimeout(() => sp.remove(), 2500);
        }, 400);
    }

    // ──────────────────────────────────────────────────────────────────────
    //  6.  SMOKE PUFF ON CANDLE BLOW
    // ──────────────────────────────────────────────────────────────────────
    function spawnSmokePuff() {
        const emojis = ['💨','🌫️'];
        for (let i = 0; i < 4; i++) {
            const puff = document.createElement('div');
            puff.style.cssText = `
                position: fixed;
                font-size: ${18 + i * 4}px;
                left: 50%;
                top: 50%;
                transform: translate(-50%, -50%);
                pointer-events: none;
                z-index: 200;
                animation: smokePuff ${0.8 + i * 0.15}s ease forwards;
                animation-delay: ${i * 0.08}s;
            `;
            puff.textContent = emojis[i % 2];
            document.body.appendChild(puff);
            setTimeout(() => puff.remove(), 1200);
        }

        // Inject keyframe if not present
        if (!document.getElementById('smokePuffStyle')) {
            const s = document.createElement('style');
            s.id = 'smokePuffStyle';
            s.textContent = `@keyframes smokePuff {
                0%   { opacity: 1;   transform: translate(-50%, -50%) scale(0.5); }
                50%  { opacity: 0.7; transform: translate(-50%, -120%) scale(1.3); }
                100% { opacity: 0;   transform: translate(-50%, -200%) scale(1.8); }
            }`;
            document.head.appendChild(s);
        }
    }

    // ──────────────────────────────────────────────────────────────────────
    //  7.  MUSIC BOX WEB AUDIO SYNTHESIZER
    // ──────────────────────────────────────────────────────────────────────
    function initMusicBox() {
        if (audioCtx) return;
        audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        isSynthPlaying = true;

        // Happy Birthday melody: note name → frequency
        const FREQS = {
            G3:196.00, A3:220.00, B3:246.94,
            C4:261.63, D4:293.66, E4:329.63, F4:349.23, G4:392.00, A4:440.00, B4:493.88,
            C5:523.25, D5:587.33, E5:659.25, F5:698.46, G5:783.99
        };

        const HBD = [
            {n:'G4',d:0.5},{n:'G4',d:0.5},{n:'A4',d:1},{n:'G4',d:1},{n:'C5',d:1},{n:'B4',d:2},
            {n:'G4',d:0.5},{n:'G4',d:0.5},{n:'A4',d:1},{n:'G4',d:1},{n:'D5',d:1},{n:'C5',d:2},
            {n:'G4',d:0.5},{n:'G4',d:0.5},{n:'G5',d:1},{n:'E5',d:1},{n:'C5',d:1},{n:'B4',d:1},{n:'A4',d:2},
            {n:'F5',d:0.5},{n:'F5',d:0.5},{n:'E5',d:1},{n:'C5',d:1},{n:'D5',d:1},{n:'C5',d:2.5}
        ];
        const ARPEG = [
            {n:'C4',d:0.5},{n:'E4',d:0.5},{n:'G4',d:0.5},{n:'C5',d:0.5},
            {n:'G3',d:0.5},{n:'B3',d:0.5},{n:'D4',d:0.5},{n:'G4',d:0.5},
            {n:'A3',d:0.5},{n:'C4',d:0.5},{n:'E4',d:0.5},{n:'A4',d:0.5},
            {n:'F3',d:0.5},{n:'A3',d:0.5},{n:'C4',d:0.5},{n:'F4',d:0.5}
        ];
        const SCORE = [...HBD, ...ARPEG];

        let nextTime = audioCtx.currentTime;
        let idx = 0;

        function scheduler() {
            while (nextTime < audioCtx.currentTime + 0.12) {
                if (!isSynthPlaying) return;
                playPluck(FREQS[SCORE[idx].n], nextTime, SCORE[idx].d);
                nextTime += SCORE[idx].d * 0.54;
                idx = (idx + 1) % SCORE.length;
            }
            if (isSynthPlaying) synthIntervalId = setTimeout(scheduler, 20);
        }
        scheduler();
    }

    function playPluck(freq, time, dur) {
        if (!audioCtx || !freq) return;
        const osc1 = audioCtx.createOscillator();
        const osc2 = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc1.type = 'sine';      osc1.frequency.setValueAtTime(freq, time);
        osc2.type = 'triangle';  osc2.frequency.setValueAtTime(freq * 2, time);
        gain.gain.setValueAtTime(0, time);
        gain.gain.linearRampToValueAtTime(0.22, time + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.001, time + dur * 0.85);
        osc1.connect(gain); osc2.connect(gain); gain.connect(audioCtx.destination);
        osc1.start(time); osc2.start(time);
        osc1.stop(time + dur); osc2.stop(time + dur);
    }

    function playBlowSound() {
        if (!audioCtx) return;
        const bufSz = audioCtx.sampleRate * 0.5;
        const buf   = audioCtx.createBuffer(1, bufSz, audioCtx.sampleRate);
        const data  = buf.getChannelData(0);
        for (let i = 0; i < bufSz; i++) data[i] = Math.random() * 2 - 1;
        const src  = audioCtx.createBufferSource();
        src.buffer = buf;
        const flt  = audioCtx.createBiquadFilter();
        flt.type   = 'lowpass';
        flt.frequency.setValueAtTime(900, audioCtx.currentTime);
        flt.frequency.exponentialRampToValueAtTime(10, audioCtx.currentTime + 0.4);
        const g = audioCtx.createGain();
        g.gain.setValueAtTime(0.28, audioCtx.currentTime);
        g.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.42);
        src.connect(flt); flt.connect(g); g.connect(audioCtx.destination);
        src.start();
    }

    function stopMusicBox() {
        isSynthPlaying = false;
        if (synthIntervalId) clearTimeout(synthIntervalId);
    }

    // ──────────────────────────────────────────────────────────────────────
    //  8.  CONFETTI STORM 🎊
    // ──────────────────────────────────────────────────────────────────────
    function triggerConfettiStorm() {
        confetti({ particleCount: 200, spread: 100, origin: { y: 0.6 }, colors: ['#ff4d6d','#ff9eb5','#ffccd5','#fff','#ffcc00','#a855f7'] });
        setTimeout(() => confetti({ particleCount: 70, angle: 60,  spread: 60, origin: { x: 0,   y: 0.75 }, colors: ['#ff4d6d','#ffccd5','#fff'] }), 350);
        setTimeout(() => confetti({ particleCount: 70, angle: 120, spread: 60, origin: { x: 1,   y: 0.75 }, colors: ['#ff4d6d','#ffccd5','#fff'] }), 700);
        setTimeout(() => confetti({ particleCount: 100, spread: 120, origin: { y: 0.4 }, colors: ['#ff3366','#ffb5a7','#fffbcc','#a8e6cf'] }), 1100);
    }

    // ──────────────────────────────────────────────────────────────────────
    //  9.  TYPEWRITER EFFECT
    // ──────────────────────────────────────────────────────────────────────
    function typeWriterEffect(el, text, speed = 45, cb = null) {
        el.innerHTML = '';
        let i = 0;
        function type() {
            if (i < text.length) {
                el.innerHTML += text[i] === '\n' ? '<br>' : text[i];
                i++;
                setTimeout(type, speed);
            } else if (cb) cb();
        }
        type();
    }

    // ──────────────────────────────────────────────────────────────────────
    // 10.  TAB SWITCHING
    // ──────────────────────────────────────────────────────────────────────
    tabButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            tabButtons.forEach(b => b.classList.remove('active'));
            tabPanels.forEach(p  => p.classList.remove('active'));
            btn.classList.add('active');
            const panel = document.getElementById(`tab-${btn.dataset.tab}`);
            panel.classList.add('active');
            if (btn.dataset.tab === 'letter' && letterOpened) triggerLetterTyping();
        });
    });

    // ──────────────────────────────────────────────────────────────────────
    // 11.  LOVE LETTER ENVELOPE
    // ──────────────────────────────────────────────────────────────────────
    envelopeWrapper.addEventListener('click', () => {
        if (!envelopeWrapper.classList.contains('open')) {
            envelopeWrapper.classList.add('open');
            envelopeHint.style.opacity = '0';
            letterOpened = true;
            setTimeout(triggerLetterTyping, 700);
        } else {
            envelopeWrapper.classList.remove('open');
            envelopeHint.style.opacity = '0.8';
            loveLetterText.innerHTML = '';
            letterOpened = false;
        }
    });

    function triggerLetterTyping() {
        if (!loveLetterText.innerHTML.trim()) {
            typeWriterEffect(loveLetterText, letterContent, 32);
        }
    }

    // ──────────────────────────────────────────────────────────────────────
    // 12.  MEMORIES GRID — load images/videos from assets/
    // ──────────────────────────────────────────────────────────────────────
    const memoriesGrid = document.getElementById('memories-grid');

    const defaultMediaAssets = {
        images: [
            'assets/images/WhatsApp Image 2026-06-16 at 12.05.14 AM.jpeg',
            'assets/images/WhatsApp Image 2026-06-16 at 12.05.18 AM.jpeg',
            'assets/images/WhatsApp Image 2026-06-16 at 12.05.34 AM.jpeg',
            'assets/images/WhatsApp Image 2026-06-16 at 12.05.39 AM.jpeg',
            'assets/images/WhatsApp Image 2026-06-16 at 12.05.43 AM.jpeg',
            'assets/images/WhatsApp Image 2026-06-16 at 12.05.44 AM.jpeg',
            'assets/images/WhatsApp Image 2026-06-16 at 12.05.44 AM (1).jpeg',
            'assets/images/WhatsApp Image 2026-06-16 at 12.05.50 AM.jpeg',
            'assets/images/WhatsApp Image 2026-06-16 at 12.05.50 AM (1).jpeg',
            'assets/images/WhatsApp Image 2026-06-16 at 12.05.51 AM.jpeg',
            'assets/images/WhatsApp Image 2026-06-16 at 12.05.51 AM (1).jpeg',
            'assets/images/WhatsApp Image 2026-06-16 at 12.05.52 AM.jpeg',
            'assets/images/WhatsApp Image 2026-06-16 at 12.05.52 AM (1).jpeg',
            'assets/images/WhatsApp Image 2026-06-16 at 12.05.53 AM.jpeg',
            'assets/images/WhatsApp Image 2026-06-16 at 12.05.53 AM (1).jpeg',
            'assets/images/WhatsApp Image 2026-06-16 at 12.05.53 AM (2).jpeg',
            'assets/images/WhatsApp Image 2026-06-16 at 12.05.54 AM.jpeg'
        ],
        videos: [
            'assets/videos/WhatsApp Video 2026-06-16 at 12.05.49 AM.mp4',
            'assets/videos/WhatsApp Video 2026-06-16 at 12.05.50 AM.mp4'
        ]
    };

    function createMediaElement(type, src) {
        const wrapper = document.createElement('div');
        wrapper.className = 'memory-item';
        if (type === 'image') {
            const img = document.createElement('img');
            img.src = src;
            img.loading = 'lazy';
            img.alt = '';
            img.addEventListener('click', () => showInLightbox('image', src));
            wrapper.appendChild(img);
        } else {
            const vid = document.createElement('video');
            vid.controls = true;
            vid.preload = 'metadata';
            const srcEl = document.createElement('source');
            srcEl.src = src;
            vid.appendChild(srcEl);
            vid.addEventListener('click', () => showInLightbox('video', src));
            wrapper.appendChild(vid);
        }
        return wrapper;
    }

    function showInLightbox(type, src) {
        if (!lightboxMedia) return;
        // remove previous media
        lightboxMedia.innerHTML = '';
        if (type === 'image') {
            const img = document.createElement('img');
            img.className = 'lightbox-media-element';
            img.src = src;
            img.alt = '';
            lightboxMedia.appendChild(img);
        } else if (type === 'video') {
            const video = document.createElement('video');
            video.className = 'lightbox-media-element';
            video.controls = true;
            video.autoplay = true;
            video.playsInline = true;
            const s = document.createElement('source');
            s.src = src;
            video.appendChild(s);
            lightboxMedia.appendChild(video);
            // attempt to play
            setTimeout(() => { try { video.play(); } catch (e) {} }, 50);
        }
        lightboxTitle.textContent = '';
        lightboxDesc.textContent = '';
        lightboxModal.classList.remove('hidden');
        requestAnimationFrame(() => lightboxModal.classList.add('show'));
    }

    async function loadMemories() {
        if (!memoriesGrid) return;
        memoriesGrid.innerHTML = '';
        let items = [];

        try {
            const res = await fetch('assets/media.json');
            if (res.ok) {
                const j = await res.json();
                if (Array.isArray(j.images)) items.push(...j.images.map(s => ({ type: 'image', src: s })));
                if (Array.isArray(j.videos)) items.push(...j.videos.map(s => ({ type: 'video', src: s })));
            }
        } catch (e) { /* ignore */ }

        if (items.length === 0) {
            if (defaultMediaAssets.images.length) items.push(...defaultMediaAssets.images.map(s => ({ type: 'image', src: s })));
            if (defaultMediaAssets.videos.length) items.push(...defaultMediaAssets.videos.map(s => ({ type: 'video', src: s })));
        }

        items.forEach(it => memoriesGrid.appendChild(createMediaElement(it.type, it.src)));
    }

    loadMemories();

    function closeModal() {
        // pause any playing video
        if (lightboxMedia) {
            const v = lightboxMedia.querySelector('video');
            if (v && !v.paused) try { v.pause(); } catch (e) {}
        }
        lightboxModal.classList.remove('show');
        setTimeout(() => lightboxModal.classList.add('hidden'), 420);
    }
    lightboxClose.addEventListener('click', closeModal);
    lightboxModal.addEventListener('click', e => { if (e.target === lightboxModal) closeModal(); });

    // ──────────────────────────────────────────────────────────────────────
    // 13.  REASONS CARD DECK (SWIPE)
    // ──────────────────────────────────────────────────────────────────────
    const cardsArray = Array.from(cardsDeck.children);

    btnNextReason.addEventListener('click', swipeTop);
    btnResetDeck.addEventListener('click',  resetDeck);

    function swipeTop() {
        if (activeCardIndex >= cardsArray.length) return;
        const card = cardsArray[cardsArray.length - 1 - activeCardIndex];
        card.classList.add(Math.random() > 0.5 ? 'swipe-right' : 'swipe-left');
        activeCardIndex++;
        if (activeCardIndex >= cardsArray.length) {
            setTimeout(() => {
                btnNextReason.classList.add('hidden');
                btnResetDeck.classList.remove('hidden');
            }, 400);
        }
    }

    function resetDeck() {
        activeCardIndex = 0;
        cardsArray.forEach((c, i) => {
            setTimeout(() => c.classList.remove('swipe-left','swipe-right'), (cardsArray.length - 1 - i) * 70);
        });
        btnResetDeck.classList.add('hidden');
        btnNextReason.classList.remove('hidden');
    }

    // Touch/mouse drag swipe
    let dragging = false, startX = 0, curX = 0;
    const THRESHOLD = 85;

    cardsDeck.addEventListener('mousedown', onDragStart);
    cardsDeck.addEventListener('touchstart', onDragStart, { passive: true });
    document.addEventListener('mousemove',  onDragMove);
    document.addEventListener('touchmove',  onDragMove, { passive: false });
    document.addEventListener('mouseup',    onDragEnd);
    document.addEventListener('touchend',   onDragEnd);

    function topCard() {
        return activeCardIndex < cardsArray.length ? cardsArray[cardsArray.length - 1 - activeCardIndex] : null;
    }

    function onDragStart(e) {
        const tc = topCard();
        if (!tc || !tc.contains(e.target)) return;
        dragging = true;
        startX   = e.type === 'touchstart' ? e.touches[0].clientX : e.clientX;
        tc.style.transition = 'none';
    }

    function onDragMove(e) {
        if (!dragging) return;
        const tc  = topCard();
        if (!tc) return;
        curX = e.type === 'touchmove' ? e.touches[0].clientX : e.clientX;
        const dx  = curX - startX;
        const rot = dx / 14;
        tc.style.transform = `translateX(${dx}px) rotate(${rot}deg) scale(1.04)`;
        if (e.type === 'touchmove') e.preventDefault();
    }

    function onDragEnd() {
        if (!dragging) return;
        dragging = false;
        const tc = topCard();
        if (!tc) return;
        tc.style.transition = '';
        const dx = curX - startX;
        if (dx > THRESHOLD)  { tc.classList.add('swipe-right'); registerSwipe(); }
        else if (dx < -THRESHOLD) { tc.classList.add('swipe-left'); registerSwipe(); }
        else { tc.style.transform = ''; }
        curX = startX = 0;
    }

    function registerSwipe() {
        activeCardIndex++;
        if (activeCardIndex >= cardsArray.length) {
            setTimeout(() => {
                btnNextReason.classList.add('hidden');
                btnResetDeck.classList.remove('hidden');
            }, 400);
        }
    }

    // ──────────────────────────────────────────────────────────────────────
    // 14.  MUSIC WIDGET TOGGLE
    // ──────────────────────────────────────────────────────────────────────
    musicToggleBtn.addEventListener('click', () => {
        if (audioCtx) {
            if (isSynthPlaying) {
                stopMusicBox();
                playPath.classList.remove('hidden');
                pausePath.classList.add('hidden');
            } else {
                isSynthPlaying = true;
                if (audioCtx.state === 'suspended') audioCtx.resume();
                initMusicBox();
                playPath.classList.add('hidden');
                pausePath.classList.remove('hidden');
            }
        } else {
            if (bgMusic.paused) {
                bgMusic.play();
                playPath.classList.add('hidden');
                pausePath.classList.remove('hidden');
            } else {
                bgMusic.pause();
                playPath.classList.remove('hidden');
                pausePath.classList.add('hidden');
            }
        }
    });

});
