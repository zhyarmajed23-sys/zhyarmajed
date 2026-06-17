// ═══════════════════════════════════════════════════════════════
//  نووری دڵ — rain.js
//  Rain Canvas Animation + Web Audio API Rain Sound
// ═══════════════════════════════════════════════════════════════

let rainActive = false;
let audioCtx = null;
let rainNode = null;
let rainGain = null;
let animFrame = null;

// Canvas setup
const canvas = document.getElementById('rainCanvas');
const ctx2d = canvas.getContext('2d');

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

// Drop pool
const drops = [];
const MAX_DROPS = 180;

function createDrop() {
    return {
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height * -1,
        len: Math.random() * 18 + 8,
        speed: Math.random() * 6 + 4,
        width: Math.random() * 1.2 + 0.3,
        alpha: Math.random() * 0.4 + 0.1
    };
}

function initDrops() {
    drops.length = 0;
    for (let i = 0; i < MAX_DROPS; i++) {
        const d = createDrop();
        d.y = Math.random() * canvas.height; // start spread across screen
        drops.push(d);
    }
}

function drawRain() {
    if (!rainActive) return;
    ctx2d.clearRect(0, 0, canvas.width, canvas.height);

    const isDark = document.body.classList.contains('dark-mode');
    const baseColor = isDark ? '180,220,255' : '100,160,220';

    ctx2d.lineCap = 'round';

    drops.forEach(d => {
        ctx2d.beginPath();
        ctx2d.strokeStyle = `rgba(${baseColor},${d.alpha})`;
        ctx2d.lineWidth = d.width;
        ctx2d.moveTo(d.x, d.y);
        ctx2d.lineTo(d.x - d.len * 0.18, d.y + d.len);
        ctx2d.stroke();

        d.y += d.speed;
        d.x -= d.speed * 0.18;

        // Splash at bottom
        if (d.y > canvas.height) {
            drawSplash(d.x, canvas.height - 2, d.alpha);
            Object.assign(d, createDrop());
        }
    });

    animFrame = requestAnimationFrame(drawRain);
}

function drawSplash(x, y, alpha) {
    const isDark = document.body.classList.contains('dark-mode');
    const baseColor = isDark ? '180,220,255' : '100,160,220';
    ctx2d.beginPath();
    ctx2d.arc(x, y, 2, 0, Math.PI * 2);
    ctx2d.strokeStyle = `rgba(${baseColor},${alpha * 0.5})`;
    ctx2d.lineWidth = 0.5;
    ctx2d.stroke();
}

// ── Web Audio Rain ─────────────────────────────────────────────
function createAudioRain() {
    if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    if (audioCtx.state === 'suspended') audioCtx.resume();

    // Generate white noise buffer
    const bufferSize = audioCtx.sampleRate * 3; // 3 seconds looped
    const buffer = audioCtx.createBuffer(2, bufferSize, audioCtx.sampleRate);

    for (let ch = 0; ch < 2; ch++) {
        const data = buffer.getChannelData(ch);
        for (let i = 0; i < bufferSize; i++) {
            data[i] = (Math.random() * 2 - 1) * 0.8;
        }
    }

    // Source
    rainNode = audioCtx.createBufferSource();
    rainNode.buffer = buffer;
    rainNode.loop = true;

    // Shaping filters
    const lowpass = audioCtx.createBiquadFilter();
    lowpass.type = 'lowpass';
    lowpass.frequency.value = 700;
    lowpass.Q.value = 0.5;

    const highpass = audioCtx.createBiquadFilter();
    highpass.type = 'highpass';
    highpass.frequency.value = 200;

    // Gain
    rainGain = audioCtx.createGain();
    const vol = document.getElementById('volumeSlider').value;
    rainGain.gain.value = parseFloat(vol) * 0.35;

    // Convolver for reverb feel
    const convolver = audioCtx.createConvolver();
    const revLen = audioCtx.sampleRate * 1.5;
    const revBuf = audioCtx.createBuffer(2, revLen, audioCtx.sampleRate);
    for (let ch = 0; ch < 2; ch++) {
        const d = revBuf.getChannelData(ch);
        for (let i = 0; i < revLen; i++) {
            d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / revLen, 2);
        }
    }
    convolver.buffer = revBuf;
    const wetGain = audioCtx.createGain();
    wetGain.gain.value = 0.3;

    // Connect chain
    rainNode.connect(highpass);
    highpass.connect(lowpass);
    lowpass.connect(rainGain);
    rainGain.connect(audioCtx.destination);
    rainNode.connect(convolver);
    convolver.connect(wetGain);
    wetGain.connect(audioCtx.destination);

    rainNode.start();
}

function stopAudioRain() {
    if (rainNode) {
        try {
            rainGain.gain.setTargetAtTime(0, audioCtx.currentTime, 0.5);
            setTimeout(() => { rainNode.stop(); rainNode = null; }, 600);
        } catch (e) { rainNode = null; }
    }
}

// ── Toggle Rain ────────────────────────────────────────────────
function toggleRain() {
    rainActive = !rainActive;
    const btn = document.getElementById('rainBtn');
    const vc = document.getElementById('volumeRow');

    if (rainActive) {
        btn.classList.add('active');
        btn.textContent = '⛈';
        canvas.classList.add('active');
        vc.classList.remove('hidden');
        initDrops();
        drawRain();
        createAudioRain();
    } else {
        btn.classList.remove('active');
        btn.textContent = '🌧';
        canvas.classList.remove('active');
        vc.classList.add('hidden');
        if (animFrame) { cancelAnimationFrame(animFrame); animFrame = null; }
        ctx2d.clearRect(0, 0, canvas.width, canvas.height);
        stopAudioRain();
    }
}

// Sync volume slider with rain audio
document.getElementById('volumeSlider').addEventListener('input', function () {
    if (rainGain) rainGain.gain.value = parseFloat(this.value) * 0.35;
});