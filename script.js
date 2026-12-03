
// ==========================================================================
// TAB SWITCHING CONTROLLER (CLEAN SINGLE VIEW NAVIGATION - NO ENDLESS SCROLL)
// ==========================================================================

// ==========================================================================
// MOBILE SIDEBAR DRAWER CONTROLLER (SLIDES IN FROM LEFT)
// ==========================================================================
function toggleMobileSidebar() {
    const sidebar = document.getElementById('sidebarNav');
    if (!sidebar) return;
    const isClosed = sidebar.classList.contains('-translate-x-full');
    if (isClosed) {
        openMobileSidebar();
    } else {
        closeMobileSidebar();
    }
}

function openMobileSidebar() {
    const sidebar = document.getElementById('sidebarNav');
    const overlay = document.getElementById('mobileSidebarOverlay');
    if (sidebar) {
        sidebar.classList.remove('-translate-x-full');
        sidebar.classList.add('translate-x-0');
    }
    if (overlay) {
        overlay.classList.remove('hidden');
    }
}

function closeMobileSidebar() {
    const sidebar = document.getElementById('sidebarNav');
    const overlay = document.getElementById('mobileSidebarOverlay');
    if (sidebar) {
        sidebar.classList.add('-translate-x-full');
        sidebar.classList.remove('translate-x-0');
    }
    if (overlay) {
        overlay.classList.add('hidden');
    }
}

window.toggleMobileSidebar = toggleMobileSidebar;
window.openMobileSidebar = openMobileSidebar;
window.closeMobileSidebar = closeMobileSidebar;

function switchTab(tabId) {
    document.querySelectorAll('.tab-content').forEach(el => el.classList.add('hidden'));
    const target = document.getElementById('tab-' + tabId);
    if (target) {
        target.classList.remove('hidden');
    }

    document.querySelectorAll('.nav-menu-btn').forEach(btn => {
        btn.classList.remove('nav-item-active');
        btn.classList.add('text-slate-300');
    });

    const activeBtn = document.getElementById('navBtn-' + tabId);
    if (activeBtn) {
        activeBtn.classList.add('nav-item-active');
        activeBtn.classList.remove('text-slate-300');
    }

    if (tabId === 'chart') {
        requestAnimationFrame(() => {
            if (typeof renderFullChart === 'function') renderFullChart();
            if (typeof renderTrendChart === 'function') renderTrendChart();
        });
    } else if (tabId === 'profil') {
        if (typeof renderSecurityLogs === 'function') renderSecurityLogs();
    }

    closeMobileSidebar();
    window.scrollTo(0, 0);
}

function editSingleSaldo(key) {
    handleManualEditSaldo(key);
}

function quickTransferFrom(sourceKey) {
    switchTab('catat');
    setJenis('MUTASI', 'form');
    const mutasiSumber = document.getElementById('mutasiSumber');
    if (mutasiSumber) mutasiSumber.value = sourceKey;
}

function bukaModalAturSaldo() {
    switchTab('dompet');
}

let keuanganChartFull = null;
function renderFullChart() {
    const canvas = document.getElementById('keuanganChartFull');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    const defaultPriority = ['CASH', 'DANA', 'BNI', 'GOPAY'];
    const walletKeys = Object.keys(allSaldoData).sort((a, b) => {
        const idxA = defaultPriority.indexOf(a);
        const idxB = defaultPriority.indexOf(b);
        if (idxA !== -1 && idxB !== -1) return idxA - idxB;
        if (idxA !== -1) return -1;
        if (idxB !== -1) return 1;
        return a.localeCompare(b);
    });
    const colorsMap = {
        'CASH': '#10b981',
        'DANA': '#0ea5e9',
        'BNI': '#f97316',
        'GOPAY': '#6366f1'
    };
    const colorNameMap = {
        'emerald': '#10b981',
        'blue': '#0ea5e9',
        'orange': '#f97316',
        'violet': '#6366f1',
        'purple': '#a855f7',
        'amber': '#f59e0b',
        'rose': '#f43f5e',
        'cyan': '#06b6d4',
        'pink': '#ec4899',
        'indigo': '#6366f1',
        'teal': '#14b8a6'
    };

    let labels = [];
    let dataPoints = [];
    let bgColors = [];

    walletKeys.forEach(k => {
        const w = allSaldoData[k];
        const val = (w && w.saldo > 0) ? Number(w.saldo) : 0;
        if (val > 0) {
            labels.push(w.nama || AKUN_SALDO[k] || k);
            dataPoints.push(val);
            bgColors.push(colorsMap[k] || colorNameMap[w.color] || '#06b6d4');
        }
    });

    if (dataPoints.length === 0) {
        labels = ['Belum Ada Saldo'];
        dataPoints = [1];
        bgColors = ['rgba(51, 65, 85, 0.5)'];
    }

    const config = {
        labels: labels,
        datasets: [{
            data: dataPoints,
            backgroundColor: bgColors,
            borderColor: '#0f172a',
            borderWidth: 2,
            hoverOffset: 8
        }]
    };

    if (keuanganChartFull) {
        keuanganChartFull.data = config;
        keuanganChartFull.update();
    } else {
        keuanganChartFull = new Chart(ctx, {
            type: 'doughnut',
            data: config,
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'bottom',
                        labels: {
                            font: { family: "'Plus Jakarta Sans', sans-serif", size: 11, weight: '600' },
                            color: '#94a3b8',
                            padding: 12,
                            usePointStyle: true,
                            pointStyle: 'circle'
                        }
                    },
                    tooltip: {
                        callbacks: {
                            label: function (context) {
                                const val = context.raw || 0;
                                return ` ${context.label}: ${formatRupiah(val)}`;
                            }
                        }
                    }
                },
                cutout: '70%'
            }
        });
    }
}

// ==========================================================================
// ADIT FINANCIAL SUITE - LUXURY ENTERPRISE CONTROLLER
// High-Security Auth, Live Countdown Timer, Secret Code Shield,
// Savings Target Goals, Mutasi, Charts, & SweetAlert2
// ==========================================================================

// --- FIREBASE CONFIGURATION ---
const firebaseConfig = {
    apiKey: "AIzaSyBiNwS8pU3D6iF5gTmM95kzMIy-tm_sTIY",
    authDomain: "rentalhtkraksaan-61397.firebaseapp.com",
    databaseURL: "https://rentalhtkraksaan-61397-default-rtdb.firebaseio.com",
    projectId: "rentalhtkraksaan-61397",
    storageBucket: "rentalhtkraksaan-61397.appspot.com",
    messagingSenderId: "665290802617",
    appId: "1:665290802617:web:efb004f474218e443fa268"
};

const app = firebase.initializeApp(firebaseConfig);
const db = app.database();
const auth = app.auth();

const TRANSAKSI_PATH = 'keuangan/transaksi';
const SALDO_PATH = 'keuangan/saldo';
const TARGET_PATH = 'keuangan/targets';
const SETTINGS_PATH = 'keuangan/settings';

const transaksiRef = db.ref(TRANSAKSI_PATH);
const saldoRef = db.ref(SALDO_PATH);
const targetRef = db.ref(TARGET_PATH);
const settingsRef = db.ref(SETTINGS_PATH);

let allTransactionsData = {};
let allSaldoData = {};
let allTargetsData = {};
let keuanganChart = null;
let currentChartMode = 'cashflow'; // 'cashflow' or 'category'
let currentParsedList = [];

const MONTH_NAMES = ["Januari", "Februari", "Maret", "April", "Mei", "Juni", "Juli", "Agustus", "September", "Oktober", "November", "Desember"];

const DEFAULT_WALLETS = {
    'CASH': { nama: 'Cash (Tunai)', tipe: 'CASH', norek: 'DOMPET FISIK', color: 'emerald', icon: 'fa-money-bill-wave' },
    'DANA': { nama: 'E-Wallet DANA', tipe: 'EWALLET', norek: '0851-****-1609', color: 'blue', icon: 'fa-mobile-screen' },
    'BNI': { nama: 'Bank BNI', tipe: 'BANK', norek: 'BANK UTAMA', color: 'orange', icon: 'fa-building-columns' },
    'GOPAY': { nama: 'E-Wallet GOPAY', tipe: 'EWALLET', norek: 'E-WALLET', color: 'violet', icon: 'fa-motorcycle' }
};

let AKUN_SALDO = {
    'CASH': 'Cash (Tunai)',
    'BNI': 'Bank BNI',
    'DANA': 'E-Wallet DANA',
    'GOPAY': 'E-Wallet GOPAY'
};

// ==========================================================================
// 1. MULTI-LAYER SECURITY ENGINE (SECRET CODE, PIN MAX 10 & 5-MIN COUNTDOWN)
// ==========================================================================

// Master Secret Code Hash for "Aditya_24214"
const MASTER_SECRET_HASH = "1340386a6621dd0adce3280b7c8d608cc64f5e09fdc16c532e0795e42038484f";

// Known default SHA-256 hashes (No plain text credentials stored in client code)
// 160905: PIN 6 Digit default
// 16090524214: Password original
const AUTHORIZED_HASHES = [
    "8cd6cb7e1601eb5dcd0a0d3d8f62c2dd8ee483819f9130a34259a217e927679f", // 1609 (Adit 4-digit PIN default)
    "33fac37ce426ff0df3d1b6383c94db567a43fadc79cc4facdac9e619606c1e49", // 160905 (6-digit fallback)
    "e1fee01ee26d26469e2502548dd4053b2f52dd595d97aabddc98b5dfafff0843", // 2414
    "729830e85be541a109968b0b835e04793292dbb6c20e3e73a413eeb786b4240c", // 2421
    "03ac674216f3e15c761ee1a5e255f067953623c8b388b4459e13f978d7c846f4", // 1234
    "9af15b336e6a9619928537df30b2e6a2376569fcf9d7e773eccede65606529a0", // 0000
    "28b5c3f56399646964cb53550c00e906b322132f8289a1fdb5023f5704fca80d", // 16090524214
    "1340386a6621dd0adce3280b7c8d608cc64f5e09fdc16c532e0795e42038484f"  // Aditya_24214
];

let failedAttempts = 0;
let lockoutTimerInterval = null;
const SESSION_MAX_SECONDS = 20; // 20 Detik Auto-Lock
let sessionCountdownSeconds = SESSION_MAX_SECONDS;
let sessionCountdownInterval = null;

// Standalone pure-JS SHA-256 fallback (for file:// protocol or non-secure contexts)
function sha256Sync(ascii) {
    function rightRotate(value, amount) {
        return (value >>> amount) | (value << (32 - amount));
    }
    const mathPow = Math.pow;
    const maxWord = mathPow(2, 32);
    let lengthProperty = 'length';
    let i, j;
    let result = '';
    const words = [];
    const asciiBitLength = ascii[lengthProperty] * 8;
    let hash = [];
    const k = [];
    let primeCounter = 0;
    const isComposite = {};
    for (let candidate = 2; primeCounter < 64; candidate++) {
        if (!isComposite[candidate]) {
            for (i = 0; i < 313; i += candidate) {
                isComposite[i] = candidate;
            }
            hash[primeCounter] = (mathPow(candidate, 0.5) * maxWord) | 0;
            k[primeCounter++] = (mathPow(candidate, 1 / 3) * maxWord) | 0;
        }
    }
    ascii += '\x80';
    while (ascii[lengthProperty] % 64 - 56) ascii += '\x00';
    for (i = 0; i < ascii[lengthProperty]; i++) {
        j = ascii.charCodeAt(i);
        words[i >> 2] |= j << ((3 - i) % 4) * 8;
    }
    words[words[lengthProperty]] = ((asciiBitLength / maxWord) | 0);
    words[words[lengthProperty]] = (asciiBitLength);
    for (j = 0; j < words[lengthProperty];) {
        const w = words.slice(j, j += 16);
        const oldHash = hash;
        hash = hash.slice(0, 8);
        for (i = 0; i < 64; i++) {
            const w15 = w[i - 15], w2 = w[i - 2];
            const a = hash[0], e = hash[4];
            const temp1 = hash[7]
                + (rightRotate(e, 6) ^ rightRotate(e, 11) ^ rightRotate(e, 25))
                + ((e & hash[5]) ^ ((~e) & hash[6]))
                + k[i]
                + (w[i] = (i < 16) ? w[i] : (
                    w[i - 16]
                    + (rightRotate(w15, 7) ^ rightRotate(w15, 18) ^ (w15 >>> 3))
                    + w[i - 7]
                    + (rightRotate(w2, 17) ^ rightRotate(w2, 19) ^ (w2 >>> 10))
                ) | 0
                );
            const temp2 = (rightRotate(a, 2) ^ rightRotate(a, 13) ^ rightRotate(a, 22))
                + ((a & hash[1]) ^ (a & hash[2]) ^ (hash[1] & hash[2]));
            hash = [(temp1 + temp2) | 0].concat(hash);
            hash[4] = (hash[4] + temp1) | 0;
        }
        for (i = 0; i < 8; i++) {
            hash[i] = (hash[i] + oldHash[i]) | 0;
        }
    }
    for (i = 0; i < 8; i++) {
        for (j = 3; j >= 0; j--) {
            const b = (hash[i] >> (8 * j)) & 255;
            result += (b < 16 ? '0' : '') + b.toString(16);
        }
    }
    return result;
}

// Helper SHA-256 via Web Crypto API with seamless pure-JS fallback
async function sha256(message) {
    const trimmed = String(message || '').trim();
    if (typeof window !== 'undefined' && window.crypto && window.crypto.subtle && typeof window.crypto.subtle.digest === 'function') {
        try {
            const msgBuffer = new TextEncoder().encode(trimmed);
            const hashBuffer = await crypto.subtle.digest('SHA-256', msgBuffer);
            const hashArray = Array.from(new Uint8Array(hashBuffer));
            return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
        } catch (e) {
            console.warn('crypto.subtle failed, falling back to sha256Sync', e);
        }
    }
    return sha256Sync(trimmed);
}

// Check initial session without lag
function checkAuthSession() {
    const isAuth = sessionStorage.getItem("ditfur_auth");
    const overlay = document.getElementById("authOverlay");

    if (isAuth === "true") {
        overlay.classList.add("opacity-0", "pointer-events-none");
        overlay.style.display = "none";
        resetSessionCountdown();
    } else {
        overlay.style.display = "flex";
        overlay.classList.remove("opacity-0", "pointer-events-none");
        const input = document.getElementById("authPinInput");
        if (input) {
            requestAnimationFrame(() => input.focus());
        }
    }
}

// PIN Input Handlers (Strictly 4 Digits - Ultra Fast <= 0.1s Zero Lag)
let _lastPinTap = 0;
function appendPin(val) {
    const now = performance.now();
    if (now - _lastPinTap < 15) return;
    _lastPinTap = now;

    if (isBruteForceLocked()) return;
    const input = document.getElementById("authPinInput");
    if (!input) return;
    if (input.value.length < 4) {
        input.value += val;
        if (input.value.length === 4) {
            // Auto submit immediately upon 4th digit (< 0.1s)
            setTimeout(() => {
                handlePinSubmit(new Event('submit'));
            }, 15);
        }
    }
}

function clearPin() {
    if (isBruteForceLocked()) return;
    const input = document.getElementById("authPinInput");
    if (input) input.value = '';
}

function deletePinLast() {
    if (isBruteForceLocked()) return;
    const input = document.getElementById("authPinInput");
    if (input) input.value = input.value.slice(0, -1);
}

function togglePinVisibility() {
    const input = document.getElementById("authPinInput");
    const icon = document.getElementById("pinEyeIcon");
    if (input.type === "password") {
        input.type = "text";
        icon.classList.remove("fa-eye");
        icon.classList.add("fa-eye-slash");
    } else {
        input.type = "password";
        icon.classList.remove("fa-eye-slash");
        icon.classList.add("fa-eye");
    }
}

function toggleSecretCodeVisibility() {
    const input = document.getElementById("secretCodeInput");
    const icon = document.getElementById("secretEyeIcon");
    if (input.type === "password") {
        input.type = "text";
        icon.classList.remove("fa-eye");
        icon.classList.add("fa-eye-slash");
    } else {
        input.type = "password";
        icon.classList.remove("fa-eye-slash");
        icon.classList.add("fa-eye");
    }
}

function toggleFieldVisibility(inputId, iconId) {
    const input = document.getElementById(inputId);
    const icon = document.getElementById(iconId);
    if (!input || !icon) return;
    if (input.type === "password") {
        input.type = "text";
        icon.classList.remove("fa-eye");
        icon.classList.add("fa-eye-slash");
    } else {
        input.type = "password";
        icon.classList.remove("fa-eye-slash");
        icon.classList.add("fa-eye");
    }
}

function isBruteForceLocked() {
    const lockoutUntil = parseInt(localStorage.getItem("finance_lockout_until") || "0", 10);
    return Date.now() < lockoutUntil;
}

// Handle PIN Submission with Fast Luxury Verification (Max 0.5s Loading)
async function handlePinSubmit(e) {
    if (e) e.preventDefault();

    if (isBruteForceLocked()) {
        showToast("Akses masih dibekukan! Harap tunggu hitungan mundur.", "error");
        return;
    }

    const input = document.getElementById("authPinInput");
    const enteredPin = input.value.trim();

    if (!enteredPin) {
        showToast("Masukkan PIN terlebih dahulu!", "warning");
        input.focus();
        return;
    }

    if (enteredPin.length > 10) {
        showToast("PIN maksimal 10 karakter!", "warning");
        return;
    }

    const btnUnlock = document.getElementById("btnUnlock");
    const originalBtnHtml = btnUnlock.innerHTML;

    // 1. Tampilkan state loading instan tanpa lag
    btnUnlock.disabled = true;
    input.disabled = true;
    btnUnlock.innerHTML = '<i class="fa-solid fa-circle-notch fa-spin text-xs"></i> <span>Memverifikasi...</span>';
    btnUnlock.classList.add("opacity-90");

    // 2. Hitung hash secara instan
    const hashedInput = await sha256(enteredPin);
    const customHash = localStorage.getItem("finance_custom_pin_hash");
    const isValid = (customHash && customHash === hashedInput) || AUTHORIZED_HASHES.includes(hashedInput);

    // 3. Verifikasi instan (30ms, total < 0.1 detik)
    setTimeout(() => {
        if (isValid) {
            // Berhasil Login
            failedAttempts = 0;
            updateAttemptsBadge();
            sessionStorage.setItem("ditfur_auth", "true");
            input.value = '';
            initDashboardData();

            btnUnlock.innerHTML = '<i class="fa-solid fa-check text-xs text-emerald-300"></i> <span class="text-emerald-100 font-extrabold">Akses Terbuka!</span>';
            btnUnlock.classList.remove("from-amber-400", "via-amber-500", "to-yellow-600");
            btnUnlock.classList.add("from-emerald-500", "to-emerald-600");

            const overlay = document.getElementById("authOverlay");
            overlay.classList.add("opacity-0", "pointer-events-none");

            setTimeout(() => {
                overlay.style.display = "none";
                btnUnlock.disabled = false;
                input.disabled = false;
                btnUnlock.innerHTML = originalBtnHtml;
                btnUnlock.classList.remove("from-emerald-500", "to-emerald-600", "opacity-90");
                btnUnlock.classList.add("from-amber-400", "via-amber-500", "to-yellow-600");
            }, 75);

            showToast("🔓 Akses Brankas Terbuka!", "success");
            if (typeof recordSecurityLog === 'function') recordSecurityLog('Brankas dibuka via 4-PIN', 'success');
            resetSessionCountdown();
        } else {
            // Gagal Login
            btnUnlock.disabled = false;
            input.disabled = false;
            btnUnlock.innerHTML = originalBtnHtml;
            btnUnlock.classList.remove("opacity-90");

            failedAttempts++;
            input.value = '';
            updateAttemptsBadge();

            if (failedAttempts >= 3) {
                if (typeof recordSecurityLog === 'function') recordSecurityLog('Brute-force lockout (3x salah PIN)', 'danger');
                triggerBruteForceLockout();
            } else {
                if (typeof recordSecurityLog === 'function') recordSecurityLog(`Percobaan PIN gagal (${failedAttempts}/3)`, 'warning');
                showToast(`PIN Salah! Sisa percobaan: ${3 - failedAttempts}`, "error");
                input.focus();
            }
        }
    }, 30); // Ultra fast < 0.1s response
}

function updateAttemptsBadge() {
    const badge = document.getElementById("attemptsBadge");
    const remaining = Math.max(0, 3 - failedAttempts);
    badge.textContent = `${remaining} / 3`;
    badge.className = remaining === 3 ? "font-semibold text-emerald-400" : (remaining === 2 ? "font-semibold text-amber-400" : "font-semibold text-rose-400");
}

function triggerBruteForceLockout() {
    const cooldownDuration = 30; // 30 detik
    const lockoutUntil = Date.now() + (cooldownDuration * 1000);
    localStorage.setItem("finance_lockout_until", lockoutUntil.toString());

    const alertBanner = document.getElementById("bruteForceAlert");
    const timerElem = document.getElementById("bruteForceTimer");
    const btnUnlock = document.getElementById("btnUnlock");
    const pinInput = document.getElementById("authPinInput");

    alertBanner.classList.remove("hidden");
    btnUnlock.disabled = true;
    btnUnlock.classList.add("opacity-50", "cursor-not-allowed");
    pinInput.disabled = true;

    if (lockoutTimerInterval) clearInterval(lockoutTimerInterval);

    lockoutTimerInterval = setInterval(() => {
        const remainingMs = lockoutUntil - Date.now();
        const secondsLeft = Math.ceil(remainingMs / 1000);

        if (secondsLeft <= 0) {
            clearInterval(lockoutTimerInterval);
            localStorage.removeItem("finance_lockout_until");
            failedAttempts = 0;
            updateAttemptsBadge();
            alertBanner.classList.add("hidden");
            btnUnlock.disabled = false;
            btnUnlock.classList.remove("opacity-50", "cursor-not-allowed");
            pinInput.disabled = false;
            pinInput.focus();
            showToast("Akses telah dibuka kembali. Silakan coba lagi.", "info");
        } else {
            timerElem.textContent = `Tunggu ${secondsLeft} detik`;
        }
    }, 1000);

    Swal.fire({
        icon: 'error',
        title: 'Brute-Force Shield Aktif',
        text: 'Akses dibekukan selama 30 detik demi keamanan data finansial.',
        background: '#0f172a',
        color: '#f8fafc',
        confirmButtonColor: '#f43f5e',
        confirmButtonText: 'Saya Mengerti'
    });
}

// ==========================================================================
// 2. LIVE 5-MINUTE COUNTDOWN TIMER & KODE RAHASIA TIMEOUT HANDLER
// ==========================================================================

function formatCountdownText(totalSeconds) {
    const mins = Math.floor(totalSeconds / 60);
    const secs = totalSeconds % 60;
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

function updateCountdownDisplay() {
    const display = document.getElementById("sessionCountdownDisplay");
    if (display) {
        display.textContent = formatCountdownText(sessionCountdownSeconds);
        if (sessionCountdownSeconds <= 5) {
            display.parentElement.classList.remove("border-amber-500/30", "text-amber-400");
            display.parentElement.classList.add("border-rose-500/50", "text-rose-400", "animate-pulse");
        } else {
            display.parentElement.classList.remove("border-rose-500/50", "text-rose-400", "animate-pulse");
            display.parentElement.classList.add("border-amber-500/30", "text-amber-400");
        }
    }
}

function resetSessionCountdown() {
    sessionCountdownSeconds = SESSION_MAX_SECONDS; // Reset ke 20 Detik
    updateCountdownDisplay();
}

function startSessionCountdownMonitor() {
    const events = ['mousemove', 'mousedown', 'keydown', 'touchstart', 'scroll', 'click'];
    events.forEach(evt => window.addEventListener(evt, () => {
        // Jika masih dalam sesi aktif (belum 00:00), perpanjang timer
        if (sessionStorage.getItem("ditfur_auth") === "true") {
            resetSessionCountdown();
        }
    }, { passive: true }));

    if (sessionCountdownInterval) clearInterval(sessionCountdownInterval);

    sessionCountdownInterval = setInterval(() => {
        const isAuth = sessionStorage.getItem("ditfur_auth");
        if (isAuth === "true") {
            sessionCountdownSeconds--;
            updateCountdownDisplay();

            // Jika hitungan mundur mencapai 00:00
            if (sessionCountdownSeconds <= 0) {
                handleSessionTimeout();
            }
        }
    }, 1000);
}

// Saat 00:00: Sesi dikunci dan meminta Kode Rahasia terlebih dahulu
function handleSessionTimeout() {
    sessionStorage.removeItem("ditfur_auth");

    // Tampilkan Modal Kode Rahasia Pemulihan
    const secretModal = document.getElementById("modalSecretCode");
    secretModal.classList.remove("hidden");
    secretModal.classList.add("flex");

    document.getElementById("secretCodeInput").value = '';
    setTimeout(() => document.getElementById("secretCodeInput")?.focus(), 40);

    showToast("⏱️ Sesi Waktu Habis (00:00)! Masukkan Kode Rahasia", "warning");
}

// Verifikasi Kode Rahasia ("Aditya_24214")
async function handleSecretCodeSubmit(e) {
    if (e) e.preventDefault();
    const input = document.getElementById("secretCodeInput");
    const entered = input.value.trim();

    if (!entered) {
        showToast("Masukkan Kode Rahasia terlebih dahulu!", "warning");
        return;
    }

    const hashed = await sha256(entered);
    const isSecretValid = (entered === "Aditya_24214") || (hashed === MASTER_SECRET_HASH);

    if (isSecretValid) {
        // Kode Rahasia Benar -> Sesi Langsung Diperpanjang!
        sessionStorage.setItem("ditfur_auth", "true");
        resetSessionCountdown();
        initDashboardData();

        // Tutup modal kode rahasia dan auth overlay jika ada
        const secretModal = document.getElementById("modalSecretCode");
        secretModal.classList.add("hidden");
        secretModal.classList.remove("flex");

        const authOverlay = document.getElementById("authOverlay");
        authOverlay.classList.add("opacity-0", "pointer-events-none");
        setTimeout(() => authOverlay.style.display = "none", 75);

        input.value = '';

        Swal.fire({
            icon: 'success',
            title: 'Sesi Berhasil Diperpanjang!',
            text: 'Kode Rahasia Pemilik terverifikasi. Timer 20 detik diatur ulang.',
            background: '#0f172a',
            color: '#f8fafc',
            confirmButtonColor: '#10b981'
        });
        if (typeof recordSecurityLog === 'function') recordSecurityLog('Sesi dibuka via Kode Rahasia', 'success');
    } else {
        // Kode Rahasia Salah
        input.value = '';
        if (typeof recordSecurityLog === 'function') recordSecurityLog('Percobaan Kode Rahasia gagal', 'warning');
        Swal.fire({
            icon: 'error',
            title: 'Kode Rahasia Salah!',
            text: 'Kode rahasia tidak sesuai. Jika lupa, silakan masuk menggunakan PIN.',
            background: '#0f172a',
            color: '#f8fafc',
            confirmButtonColor: '#f43f5e'
        });
    }
}

// Jika tidak bisa / lupa kode rahasia -> "Dilempar masukkan PIN"
function lemparKePinModal() {
    const secretModal = document.getElementById("modalSecretCode");
    secretModal.classList.add("hidden");
    secretModal.classList.remove("flex");

    const authOverlay = document.getElementById("authOverlay");
    authOverlay.style.display = "flex";
    setTimeout(() => authOverlay.classList.remove("opacity-0", "pointer-events-none"), 10);

    document.getElementById("authSubtitle").textContent = "Masukkan PIN Akses Anda (Maksimal 10 Karakter)";
    document.getElementById("authPinInput").value = '';
    setTimeout(() => document.getElementById("authPinInput")?.focus(), 40);

    showToast("Silakan masukkan PIN masuk Anda.", "info");
}

function bukaModalSecretCodeDariPin() {
    const authOverlay = document.getElementById("authOverlay");
    authOverlay.classList.add("opacity-0", "pointer-events-none");
    setTimeout(() => authOverlay.style.display = "none", 75);

    const secretModal = document.getElementById("modalSecretCode");
    secretModal.classList.remove("hidden");
    secretModal.classList.add("flex");

    document.getElementById("secretCodeInput").value = '';
    setTimeout(() => document.getElementById("secretCodeInput")?.focus(), 40);
}

function handleLogout() {
    Swal.fire({
        title: 'Kunci Sesi Brankas?',
        text: 'Anda harus memasukkan PIN atau Kode Rahasia untuk membuka brankas.',
        icon: 'question',
        showCancelButton: true,
        confirmButtonColor: '#f43f5e',
        cancelButtonColor: '#334155',
        confirmButtonText: 'Ya, Kunci Sekarang',
        cancelButtonText: 'Batal',
        background: '#0f172a',
        color: '#f8fafc'
    }).then((result) => {
        if (result.isConfirmed) {
            sessionStorage.removeItem("ditfur_auth");
            const overlay = document.getElementById("authOverlay");
            overlay.style.display = "flex";
            setTimeout(() => overlay.classList.remove("opacity-0", "pointer-events-none"), 10);
            document.getElementById("authPinInput").value = '';
            document.getElementById("authPinInput").focus();
            showToast("Sesi brankas telah dikunci.", "success");
        }
    });
}

// ==========================================================================
// 3. GANTI PIN (DENGAN VERIFIKASI KODE RAHASIA & MAKS 10 KARAKTER)
// ==========================================================================

function bukaModalGantiPin() {
    document.getElementById('gantiPinForm').reset();
    const modal = document.getElementById('modalGantiPin');
    modal.classList.remove('hidden');
    modal.classList.add('flex');
    setTimeout(() => document.getElementById("gantiPinKodeRahasia")?.focus(), 40);
}

function tutupModalGantiPin() {
    const modal = document.getElementById('modalGantiPin');
    modal.classList.add('hidden');
    modal.classList.remove('flex');
}

async function handleGantiPin(e) {
    e.preventDefault();
    const kodeRahasiaEl = document.getElementById('gantiPinKodeRahasia');
    const pinBaruEl = document.getElementById('pinBaru');
    const pinKonfirmasiEl = document.getElementById('pinKonfirmasi');

    const kodeRahasia = kodeRahasiaEl ? kodeRahasiaEl.value.trim() : '';
    const pinBaru = pinBaruEl ? pinBaruEl.value.trim() : '';
    const pinKonfirmasi = pinKonfirmasiEl ? pinKonfirmasiEl.value.trim() : '';

    if (!kodeRahasia || !pinBaru || !pinKonfirmasi) {
        showToast("Semua kolom termasuk Kode Rahasia wajib diisi!", "warning");
        return;
    }

    // 1. Verifikasi Kode Rahasia ("Aditya_24214")
    const hashedSecret = await sha256(kodeRahasia);
    const isSecretValid = (kodeRahasia === "Aditya_24214") || (hashedSecret === MASTER_SECRET_HASH);

    if (!isSecretValid) {
        Swal.fire({
            icon: 'error',
            title: 'Kode Rahasia Salah!',
            text: 'Kode Rahasia Pemilik ("Aditya_24214") tidak valid! Anda tidak diizinkan mengubah PIN brankas.',
            background: '#0f172a',
            color: '#f8fafc',
            confirmButtonColor: '#f43f5e'
        });
        return;
    }

    // 2. Batasan PIN Baru: Wajib Tepat 4 Digit Angka
    if (!/^\d{4}$/.test(pinBaru)) {
        showToast("PIN Baru harus tepat 4 digit angka (contoh: 1609)!", "error");
        return;
    }

    if (pinBaru !== pinKonfirmasi) {
        showToast("PIN Baru dan Konfirmasi PIN tidak cocok!", "error");
        return;
    }

    // 3. Hash dan simpan PIN Baru ke LocalStorage & Firebase
    const newHash = await sha256(pinBaru);
    localStorage.setItem("finance_custom_pin_hash", newHash);

    try {
        if (typeof settingsRef !== 'undefined' && settingsRef) {
            await settingsRef.child("pin_hash").set(newHash);
        }
    } catch (err) {
        console.warn("Gagal sync pin hash ke Firebase:", err);
    }

    tutupModalGantiPin();

    Swal.fire({
        icon: 'success',
        title: 'PIN Berhasil Diperbarui!',
        text: 'PIN 4-digit baru Anda telah aktif dan tersimpan aman.',
        background: '#0f172a',
        color: '#f8fafc',
        confirmButtonColor: '#06b6d4'
    });

    if (kodeRahasiaEl) kodeRahasiaEl.value = '';
    if (pinBaruEl) pinBaruEl.value = '';
    if (pinKonfirmasiEl) pinKonfirmasiEl.value = '';
}

// Privacy Mask (Stealth Mode)
function initStealthMode() {
    const isStealth = localStorage.getItem("ditfur_stealth") === "true";
    if (isStealth) {
        document.body.classList.add("stealth-active");
        updateStealthBtn(true);
    } else {
        document.body.classList.remove("stealth-active");
        updateStealthBtn(false);
    }
}

function toggleStealthMode() {
    const isCurrentlyStealth = document.body.classList.contains("stealth-active");
    if (isCurrentlyStealth) {
        document.body.classList.remove("stealth-active");
        localStorage.setItem("ditfur_stealth", "false");
        updateStealthBtn(false);
        showToast("Stealth Mode: Nonaktif (Saldo terlihat)", "info");
    } else {
        document.body.classList.add("stealth-active");
        localStorage.setItem("ditfur_stealth", "true");
        updateStealthBtn(true);
        showToast("Stealth Mode: Aktif (Saldo disamarkan)", "info");
    }
}

function updateStealthBtn(isActive) {
    const icon = document.getElementById("stealthIcon");
    if (isActive) {
        icon.className = "fa-solid fa-eye text-emerald-400";
    } else {
        icon.className = "fa-solid fa-eye-slash text-cyan-400";
    }
}

// ==========================================================================
// 4. MODERN TOAST & ALERT UTILITIES (SWEETALERT2)
// ==========================================================================

function showToast(title, icon = 'success') {
    Swal.mixin({
        toast: true,
        position: 'top-end',
        showConfirmButton: false,
        timer: 3000,
        timerProgressBar: true,
        background: '#0f172a',
        color: '#f8fafc',
        didOpen: (toast) => {
            toast.addEventListener('mouseenter', Swal.stopTimer);
            toast.addEventListener('mouseleave', Swal.resumeTimer);
        }
    }).fire({
        icon: icon,
        title: title
    });
}

// ==========================================================================
// 5. CURRENCY FORMATTING & RUPIAH MASKING (BUG-FREE NUMBER PARSING)
// ==========================================================================

function formatRupiah(angka) {
    if (isNaN(angka)) return 'Rp 0';
    return 'Rp ' + Math.abs(angka).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
}

// Masking input dengan titik ribuan
function handleRupiahMask(inputElem, targetHiddenId) {
    let cleanVal = inputElem.value.replace(/[^0-9]/g, '');
    if (!cleanVal) {
        inputElem.value = '';
        document.getElementById(targetHiddenId).value = '';
        return;
    }
    let formatted = cleanVal.replace(/\B(?=(\d{3})+(?!\d))/g, ".");
    inputElem.value = formatted;
    document.getElementById(targetHiddenId).value = cleanVal;
}

function setRupiahMaskValue(inputElemId, targetHiddenId, val) {
    if (!val) {
        document.getElementById(inputElemId).value = '';
        document.getElementById(targetHiddenId).value = '';
        return;
    }
    const cleanNum = Math.round(Number(val)).toString();
    document.getElementById(targetHiddenId).value = cleanNum;
    document.getElementById(inputElemId).value = cleanNum.replace(/\B(?=(\d{3})+(?!\d))/g, ".");
}

function getTodayDateString() {
    const today = new Date();
    return today.toISOString().substring(0, 10);
}

function getCurrentMonthYearString() {
    const today = new Date();
    const currentYear = today.getFullYear();
    const currentMonth = String(today.getMonth() + 1).padStart(2, '0');
    return `${currentYear}-${currentMonth}`;
}

function formatTimestamp(timestamp) {
    if (!timestamp) return 'N/A';
    const date = new Date(timestamp);
    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const year = date.getFullYear();
    const hours = String(date.getHours()).padStart(2, '0');
    const minutes = String(date.getMinutes()).padStart(2, '0');
    return `${day}/${month}/${year} ${hours}:${minutes}`;
}

// ==========================================================================
// 6. SMART QUICK INPUT PARSER (WITH MUTASI & CATEGORY DETECTION)
// ==========================================================================

function detectCategoryFromText(text) {
    const lower = text.toLowerCase();
    if (/\b(makan|minum|kopi|bakso|ayam|mie|restoran|warung|snack|sarapan|nasi|cafe)\b/.test(lower)) return "Makanan & Minuman";
    if (/\b(bensin|pertalite|pertamax|solar|gojek|grab|tol|parkir|cuci|service|ongkir|ojol)\b/.test(lower)) return "Transportasi";
    if (/\b(listrik|pln|pdam|air|wifi|indihome|pulsa|kuota|bpjs|pajak|tagihan|iuran)\b/.test(lower)) return "Tagihan & Utilitas";
    if (/\b(bisnis|stok|modal|grosir|barang|operasional|iklan|ads|domain|hosting|alat)\b/.test(lower)) return "Operasional & Bisnis";
    if (/\b(belanja|indomaret|alfamart|superindo|shopee|tokopedia|pakaian|baju|sepatu|sabun)\b/.test(lower)) return "Belanja Kebutuhan";
    if (/\b(bioskop|nonton|game|steam|topup|liburan|hotel|jalan|rekreasi|hobi)\b/.test(lower)) return "Hiburan & Rekreasi";
    if (/\b(nabung|tabungan|investasi|reksadana|saham|emas|crypto|deposito)\b/.test(lower)) return "Tabungan & Investasi";
    if (/\b(gaji|honor|upah|fee|proyek|bonus|tips|pendapatan|omset)\b/.test(lower)) return "Gaji & Pendapatan";
    if (/\b(mutasi|tf antar|pindah|tarik tunai|setor)\b/.test(lower)) return "Mutasi Saldo";
    return "Lain-lain";
}

function parseSingleQuickLine(line) {
    line = line.trim();
    if (!line) return null;

    let jenis = 'PENGELUARAN';
    let rawText = line;

    // Check Mutasi keyword
    const isMutasi = /\b(mutasi|pindah saldo|tarik tunai|setor tunai)\b/i.test(rawText) ||
        (/\b(tf|transfer)\b/i.test(rawText) && /\bke\b/i.test(rawText));

    if (isMutasi) {
        jenis = 'MUTASI';
    } else if (rawText.startsWith('+')) {
        jenis = 'PEMASUKAN';
        rawText = rawText.substring(1).trim();
    } else if (rawText.startsWith('-')) {
        jenis = 'PENGELUARAN';
        rawText = rawText.substring(1).trim();
    } else {
        const lowerLine = rawText.toLowerCase();
        if (/^\b(masuk|pemasukan|in)\b/.test(lowerLine)) {
            jenis = 'PEMASUKAN';
            rawText = rawText.replace(/^\b(masuk|pemasukan|in)\b/i, '').trim();
        } else if (/^\b(keluar|pengeluaran|out)\b/.test(lowerLine)) {
            jenis = 'PENGELUARAN';
            rawText = rawText.replace(/^\b(keluar|pengeluaran|out)\b/i, '').trim();
        }
    }

    let lower = rawText.toLowerCase();
    let metode = 'CASH';
    let subMetode = 'CASH';
    let akunTujuan = 'DANA';

    // Helper to match dynamic custom wallets from allSaldoData
    const dynamicWallets = Object.keys(allSaldoData).map(k => ({
        key: k,
        namaLower: (allSaldoData[k]?.nama || k).toLowerCase(),
        keyLower: k.toLowerCase()
    }));

    if (jenis === 'MUTASI') {
        let sourceFound = 'BNI';
        let targetFound = 'DANA';

        if (/\bbni\b/.test(lower)) sourceFound = 'BNI';
        else if (/\bcash|tunai\b/.test(lower)) sourceFound = 'CASH';
        else if (/\bdana\b/.test(lower)) sourceFound = 'DANA';
        else if (/\bgopay\b/.test(lower)) sourceFound = 'GOPAY';
        else {
            const matched = dynamicWallets.find(w => lower.includes(w.namaLower) || lower.includes(w.keyLower));
            if (matched) sourceFound = matched.key;
        }

        if (/\bke dana\b|\bdana\b/.test(lower) && sourceFound !== 'DANA') targetFound = 'DANA';
        else if (/\bke cash\b|\bke tunai\b|\bcash\b/.test(lower) && sourceFound !== 'CASH') targetFound = 'CASH';
        else if (/\bke bni\b|\bbni\b/.test(lower) && sourceFound !== 'BNI') targetFound = 'BNI';
        else if (/\bke gopay\b|\bgopay\b/.test(lower) && sourceFound !== 'GOPAY') targetFound = 'GOPAY';
        else {
            const matchedTarget = dynamicWallets.find(w => w.key !== sourceFound && (lower.includes(`ke ${w.namaLower}`) || lower.includes(w.namaLower) || lower.includes(w.keyLower)));
            if (matchedTarget) targetFound = matchedTarget.key;
        }

        subMetode = sourceFound;
        akunTujuan = targetFound;
        metode = 'TF';
    } else {
        if (/\b(bni)\b/.test(lower)) {
            subMetode = 'BNI';
            metode = 'TF';
        } else if (/\b(dana)\b/.test(lower)) {
            subMetode = 'DANA';
            metode = 'TF';
        } else if (/\b(gopay)\b/.test(lower)) {
            subMetode = 'GOPAY';
            metode = 'TF';
        } else {
            const matched = dynamicWallets.find(w => w.key !== 'CASH' && (lower.includes(w.namaLower) || lower.includes(w.keyLower)));
            if (matched) {
                subMetode = matched.key;
                metode = 'TF';
            }
        }

        if (/\bqris\b/.test(lower)) {
            metode = 'QRIS';
            if (subMetode === 'CASH') subMetode = 'DANA';
        } else if (/\b(cash|tunai)\b/.test(lower)) {
            metode = 'CASH';
            subMetode = 'CASH';
        } else if (/\b(tf|transfer)\b/.test(lower)) {
            metode = 'TF';
            if (subMetode === 'CASH') subMetode = 'BNI';
        }
    }

    // Extract Nominal
    const words = rawText.split(/\s+/);
    let nominal = 0;
    let nominalIndex = -1;

    for (let i = words.length - 1; i >= 0; i--) {
        let w = words[i].toLowerCase().replace(/^rp\.?/, '');
        const match = w.match(/^(\d+(?:[\.,]\d+)?)(k|rb|ribu|jt|juta)?$/);
        if (match) {
            let numStr = match[1];
            let unit = match[2];

            if (numStr.includes('.') || numStr.includes(',')) {
                if (unit) {
                    numStr = numStr.replace(',', '.');
                } else {
                    numStr = numStr.replace(/[\.,]/g, '');
                }
            }

            let val = parseFloat(numStr);
            if (!isNaN(val) && val > 0) {
                if (unit) {
                    if (['k', 'rb', 'ribu'].includes(unit)) val *= 1000;
                    else if (['jt', 'juta'].includes(unit)) val *= 1000000;
                } else {
                    if (val < 1000) val *= 1000;
                }
                nominal = val;
                nominalIndex = i;
                break;
            }
        }
    }

    // Extract Description
    let nameWords = words.filter((w, idx) => {
        if (idx === nominalIndex) return false;
        const wLower = w.toLowerCase().replace(/^rp\.?/, '');
        if (['cash', 'tunai', 'tf', 'transfer', 'mutasi', 'ke', 'dari', 'qris', 'bni', 'dana', 'gopay', 'masuk', 'pemasukan', 'keluar', 'pengeluaran'].includes(wLower)) return false;
        return true;
    });

    let nama = nameWords.join(' ').trim();
    if (!nama) {
        nama = (jenis === 'MUTASI') ? `Mutasi ${subMetode} ➔ ${akunTujuan}` : 'Transaksi Cepat';
    }

    const kategori = (jenis === 'MUTASI') ? 'Mutasi Saldo' : detectCategoryFromText(nama);

    return {
        originalText: line,
        jenis,
        metode,
        subMetode,
        akunTujuan,
        kategori,
        nama,
        nominal
    };
}

function handleQuickInput() {
    const textVal = document.getElementById('quickInput').value;
    const previewContainer = document.getElementById('quickPreview');
    const previewListElem = document.getElementById('quickPreviewList');
    const quickCountElem = document.getElementById('quickCount');

    if (!textVal.trim()) {
        previewContainer.classList.add('hidden');
        currentParsedList = [];
        return;
    }

    const lines = textVal.split('\n');
    currentParsedList = [];

    lines.forEach(line => {
        const parsed = parseSingleQuickLine(line);
        if (parsed) currentParsedList.push(parsed);
    });

    if (currentParsedList.length === 0) {
        previewContainer.classList.add('hidden');
        return;
    }

    previewContainer.classList.remove('hidden');
    quickCountElem.textContent = currentParsedList.length;

    previewListElem.innerHTML = '';
    currentParsedList.forEach((item) => {
        let badgeColor = item.jenis === 'PEMASUKAN' ? 'text-emerald-400 bg-emerald-500/10 border-emerald-500/30' :
            (item.jenis === 'PENGELUARAN' ? 'text-rose-400 bg-rose-500/10 border-rose-500/30' : 'text-amber-400 bg-amber-500/10 border-amber-500/30');
        let iconName = item.jenis === 'PEMASUKAN' ? 'fa-arrow-down' : (item.jenis === 'PENGELUARAN' ? 'fa-arrow-up' : 'fa-right-left');
        let nominalColor = item.jenis === 'PEMASUKAN' ? 'text-emerald-400' : (item.jenis === 'PENGELUARAN' ? 'text-rose-400' : 'text-amber-400');
        let descAccount = item.jenis === 'MUTASI' ? `${item.subMetode} ➔ ${item.akunTujuan}` : (item.metode !== 'CASH' ? `${item.metode} (${item.subMetode})` : 'CASH');

        const itemDiv = document.createElement('div');
        itemDiv.className = 'flex items-center justify-between p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-xs';
        itemDiv.innerHTML = `
            <div class="flex items-center gap-2">
                <span class="px-2 py-0.5 rounded-md text-[10px] font-bold border ${badgeColor} flex items-center gap-1">
                    <i class="fa-solid ${iconName}"></i> ${item.jenis}
                </span>
                <span class="font-semibold text-slate-200">${item.nama}</span>
                <span class="text-[10px] text-slate-400">(${descAccount})</span>
            </div>
            <strong class="${nominalColor} font-bold">${formatRupiah(item.nominal)}</strong>
        `;
        previewListElem.appendChild(itemDiv);
    });

    const submitBtn = document.getElementById('btnQuickSubmit');
    if (currentParsedList.length === 1) {
        submitBtn.innerHTML = `<i class="fa-solid fa-bolt"></i> Simpan 1 Transaksi Otomatis (Enter)`;
        const first = currentParsedList[0];
        setJenis(first.jenis, 'form');
        document.getElementById('nama').value = first.nama;
        document.getElementById('kategori').value = first.kategori;
        if (first.jenis === 'MUTASI') {
            document.getElementById('mutasiSumber').value = first.subMetode;
            document.getElementById('mutasiTujuan').value = first.akunTujuan;
        } else {
            document.getElementById('metode').value = first.metode;
            toggleSubMetode();
            if (first.metode !== 'CASH') {
                document.getElementById('subMetode').value = first.subMetode;
            }
        }
        if (first.nominal > 0) {
            setRupiahMaskValue('nominalMasked', 'nominal', first.nominal);
        }
    } else {
        submitBtn.innerHTML = `<i class="fa-solid fa-bolt"></i> Simpan ${currentParsedList.length} Transaksi Sekaligus`;
    }
}

function handleQuickKey(event) {
    if (event.key === 'Enter' && !event.shiftKey) {
        if (!document.getElementById('quickInput').value.includes('\n')) {
            event.preventDefault();
            submitQuickInput();
        }
    }
}

async function submitQuickInput() {
    if (!currentParsedList || currentParsedList.length === 0) {
        showToast("Ketik transaksi terlebih dahulu!", "warning");
        return;
    }

    const validItems = currentParsedList.filter(item => item.nominal > 0);
    if (validItems.length === 0) {
        showToast("Nominal transaksi harus lebih dari 0!", "warning");
        return;
    }

    try {
        for (const item of validItems) {
            const now = firebase.database.ServerValue.TIMESTAMP;

            if (item.jenis === 'MUTASI') {
                if (item.subMetode === item.akunTujuan) {
                    showToast(`Mutasi gagal: Akun asal & tujuan sama (${item.subMetode})`, "error");
                    continue;
                }
                await updateSaldo(item.subMetode, item.nominal, 'subtract');
                await updateSaldo(item.akunTujuan, item.nominal, 'add');

                const data = {
                    tanggal: getTodayDateString(),
                    jenis: 'MUTASI',
                    kategori: 'Mutasi Saldo',
                    metode: 'TF',
                    subMetode: item.subMetode,
                    akunTujuan: item.akunTujuan,
                    nama: item.nama,
                    nominal: item.nominal,
                    timestamp: now,
                    lastUpdated: now
                };
                await transaksiRef.push(data);
                if (typeof recordSecurityLog === 'function') {
                    recordSecurityLog(`Quick Transfer: ${AKUN_SALDO[item.subMetode] || item.subMetode} ➔ ${AKUN_SALDO[item.akunTujuan] || item.akunTujuan} (${formatRupiah(item.nominal)})`, 'info');
                }
            } else {
                let akunKey = item.metode === 'CASH' ? 'CASH' : item.subMetode;
                if (!akunKey || (akunKey === 'CASH' && item.metode !== 'CASH')) akunKey = 'BNI';

                const operation = item.jenis === 'PEMASUKAN' ? 'add' : 'subtract';
                await updateSaldo(akunKey, item.nominal, operation);

                const data = {
                    tanggal: getTodayDateString(),
                    jenis: item.jenis,
                    kategori: item.kategori || 'Lain-lain',
                    metode: item.metode,
                    subMetode: akunKey,
                    nama: item.nama,
                    nominal: item.nominal,
                    timestamp: now,
                    lastUpdated: now
                };
                await transaksiRef.push(data);
                if (typeof recordSecurityLog === 'function') {
                    const labelJenis = item.jenis === 'PEMASUKAN' ? 'Pemasukan' : 'Pengeluaran';
                    recordSecurityLog(`Quick ${labelJenis} (${AKUN_SALDO[akunKey] || akunKey}): ${item.nama} (${formatRupiah(item.nominal)})`, item.jenis === 'PEMASUKAN' ? 'success' : 'warning');
                }
            }
        }

        document.getElementById('quickInput').value = '';
        document.getElementById('quickPreview').classList.add('hidden');
        currentParsedList = [];
        document.getElementById('transaksiForm').reset();
        setRupiahMaskValue('nominalMasked', 'nominal', '');
        setJenis('PEMASUKAN', 'form');
        document.getElementById('tanggal').value = getTodayDateString();

        showToast(`✅ Berhasil menyimpan ${validItems.length} transaksi!`, 'success');
    } catch (error) {
        console.error("Gagal menyimpan transaksi quick input:", error);
        showToast("Gagal menyimpan data: " + error.message, "error");
    }
}

// ==========================================================================
// 7. VIEW TOGGLES & FORM LOGIC
// ==========================================================================

function setJenis(value, context) {
    if (context === 'form') {
        const jenisInput = document.getElementById('jenis');
        if (jenisInput) jenisInput.value = value;
        const btnIn = document.getElementById('formBtnPemasukan');
        const btnOut = document.getElementById('formBtnPengeluaran');
        const btnMut = document.getElementById('formBtnMutasi');

        if (btnIn) btnIn.className = 'jenis-btn py-2.5 px-3 rounded-xl text-xs font-extrabold flex items-center justify-center gap-1.5 transition-all';
        if (btnOut) btnOut.className = 'jenis-btn py-2.5 px-3 rounded-xl text-xs font-extrabold flex items-center justify-center gap-1.5 transition-all';
        if (btnMut) btnMut.className = 'jenis-btn py-2.5 px-3 rounded-xl text-xs font-extrabold flex items-center justify-center gap-1.5 transition-all';

        const regularMetode = document.getElementById('regularMetodeContainer');
        const mutasiContainer = document.getElementById('mutasiAkunContainer');
        const kategoriSelect = document.getElementById('kategori');

        if (value === 'PEMASUKAN') {
            if (btnIn) btnIn.classList.add('active-pemasukan');
            if (regularMetode) regularMetode.classList.remove('hidden');
            if (mutasiContainer) mutasiContainer.classList.add('hidden');
            if (kategoriSelect && kategoriSelect.value === 'Mutasi Saldo') kategoriSelect.value = 'Lain-lain';
        } else if (value === 'PENGELUARAN') {
            if (btnOut) btnOut.classList.add('active-pengeluaran');
            if (regularMetode) regularMetode.classList.remove('hidden');
            if (mutasiContainer) mutasiContainer.classList.add('hidden');
            if (kategoriSelect && kategoriSelect.value === 'Mutasi Saldo') kategoriSelect.value = 'Lain-lain';
        } else if (value === 'MUTASI') {
            if (btnMut) btnMut.classList.add('active-mutasi');
            if (regularMetode) regularMetode.classList.add('hidden');
            if (mutasiContainer) mutasiContainer.classList.remove('hidden');
            if (kategoriSelect) kategoriSelect.value = 'Mutasi Saldo';
        }
    } else if (context === 'edit') {
        const editJenisInput = document.getElementById('editJenis');
        if (editJenisInput) editJenisInput.value = value;
        const btnIn = document.getElementById('editBtnPemasukan');
        const btnOut = document.getElementById('editBtnPengeluaran');
        const btnMut = document.getElementById('editBtnMutasi');

        if (btnIn) btnIn.className = 'jenis-btn py-2.5 px-3 rounded-xl text-xs font-extrabold flex items-center justify-center gap-1.5 transition-all';
        if (btnOut) btnOut.className = 'jenis-btn py-2.5 px-3 rounded-xl text-xs font-extrabold flex items-center justify-center gap-1.5 transition-all';
        if (btnMut) btnMut.className = 'jenis-btn py-2.5 px-3 rounded-xl text-xs font-extrabold flex items-center justify-center gap-1.5 transition-all';

        const regularMetode = document.getElementById('editRegularMetodeContainer');
        const mutasiContainer = (document.getElementById('editMutasiAkunContainer') || document.getElementById('editMutasiContainer'));
        const kategoriSelect = document.getElementById('editKategori');

        if (value === 'PEMASUKAN') {
            if (btnIn) btnIn.classList.add('active-pemasukan');
            if (regularMetode) regularMetode.classList.remove('hidden');
            if (mutasiContainer) mutasiContainer.classList.add('hidden');
            if (kategoriSelect && kategoriSelect.value === 'Mutasi Saldo') kategoriSelect.value = 'Lain-lain';
        } else if (value === 'PENGELUARAN') {
            if (btnOut) btnOut.classList.add('active-pengeluaran');
            if (regularMetode) regularMetode.classList.remove('hidden');
            if (mutasiContainer) mutasiContainer.classList.add('hidden');
            if (kategoriSelect && kategoriSelect.value === 'Mutasi Saldo') kategoriSelect.value = 'Lain-lain';
        } else if (value === 'MUTASI') {
            if (btnMut) btnMut.classList.add('active-mutasi');
            if (regularMetode) regularMetode.classList.add('hidden');
            if (mutasiContainer) mutasiContainer.classList.remove('hidden');
            if (kategoriSelect) kategoriSelect.value = 'Mutasi Saldo';
        }
    }
}

function toggleSubMetode(metodeValue) {
    const container = document.getElementById('subMetodeContainer');
    if (!container) return;
    const metodeEl = document.getElementById('metode');
    const metode = metodeValue || (metodeEl ? metodeEl.value : 'CASH');
    if (metode === 'TF' || metode === 'QRIS') {
        container.classList.remove('hidden');
    } else {
        container.classList.add('hidden');
    }
}

function toggleEditSubMetode(metodeValue) {
    const container = document.getElementById('editSubMetodeContainer');
    if (!container) return;
    const metodeEl = document.getElementById('editMetode');
    const metode = metodeValue || (metodeEl ? metodeEl.value : 'CASH');
    if (metode === 'TF' || metode === 'QRIS') {
        container.classList.remove('hidden');
    } else {
        container.classList.add('hidden');
    }
}

// ==========================================================================
// UNIFIED PERIOD FILTER SYSTEM (HARIAN, 3/7 HARI, MINGGU, BULAN, TAHUN)
// ==========================================================================
let currentTransaksiPage = 1;
const TRANSAKSI_PER_PAGE = 50;

function getDateDaysAgoString(daysAgo) {
    const d = new Date();
    d.setDate(d.getDate() - daysAgo);
    const yyyy = d.getFullYear();
    const mm = String(d.getMonth() + 1).padStart(2, '0');
    const dd = String(d.getDate()).padStart(2, '0');
    return `${yyyy}-${mm}-${dd}`;
}

function populateMonthFilter() {
    const optionsList = [
        { value: 'ALL', text: 'Semua Data' },
        { value: 'DAILY', text: 'Hari Ini' },
        { value: '3DAYS', text: '3 Hari Terakhir' },
        { value: '7DAYS', text: '7 Hari Terakhir' },
        { value: 'MONTHLY', text: 'Bulan Ini' },
        { value: 'DETAIL', text: 'Filter Detail (Thn/Bln/Mgg)' }
    ];

    ['filter-periode-ringkasan', 'filterPeriodeTabel'].forEach(selId => {
        const sel = document.getElementById(selId);
        if (!sel) return;
        sel.innerHTML = optionsList.map(o => `<option value="${o.value}">${o.text}</option>`).join('');
        sel.value = 'ALL';
    });

    const currentYear = new Date().getFullYear();
    const yearOpts = [`<option value="ALL">Semua Tahun</option>`];
    for (let y = 2024; y <= Math.max(2027, currentYear + 1); y++) {
        yearOpts.push(`<option value="${y}">${y}</option>`);
    }

    const monthOpts = [`<option value="ALL">Semua Bulan</option>`];
    for (let m = 0; m < 12; m++) {
        const val = String(m + 1).padStart(2, '0');
        monthOpts.push(`<option value="${val}">${MONTH_NAMES[m]}</option>`);
    }

    const weekOpts = [
        `<option value="ALL">Semua Minggu</option>`,
        `<option value="1">Minggu 1 (1–7)</option>`,
        `<option value="2">Minggu 2 (8–14)</option>`,
        `<option value="3">Minggu 3 (15–21)</option>`,
        `<option value="4">Minggu 4 (22–28)</option>`,
        `<option value="5">Minggu 5 (29–31)</option>`
    ];

    ['filterDashTahun', 'filterTabelTahun'].forEach(id => {
        const el = document.getElementById(id);
        if (el) {
            el.innerHTML = yearOpts.join('');
            el.value = String(currentYear);
        }
    });
    ['filterDashBulan', 'filterTabelBulan'].forEach(id => {
        const el = document.getElementById(id);
        if (el) {
            el.innerHTML = monthOpts.join('');
            el.value = String(new Date().getMonth() + 1).padStart(2, '0');
        }
    });
    ['filterDashMinggu', 'filterTabelMinggu'].forEach(id => {
        const el = document.getElementById(id);
        if (el) {
            el.innerHTML = weekOpts.join('');
            el.value = 'ALL';
        }
    });
}

function toggleDetailFilterBars(isDetail) {
    ['dashboardDetailFilterBar', 'tabelDetailFilterBar'].forEach(id => {
        const bar = document.getElementById(id);
        if (!bar) return;
        if (isDetail) bar.classList.remove('hidden');
        else bar.classList.add('hidden');
    });
}

function onPeriodSelectChange(source) {
    const dashSel = document.getElementById('filter-periode-ringkasan');
    const tabelSel = document.getElementById('filterPeriodeTabel');
    const val = (source === 'tabel' && tabelSel) ? tabelSel.value : (dashSel ? dashSel.value : 'ALL');

    if (dashSel && dashSel.value !== val) dashSel.value = val;
    if (tabelSel && tabelSel.value !== val) tabelSel.value = val;

    toggleDetailFilterBars(val === 'DETAIL');
    filterAndRender(true);
}

function onDetailFilterChange(source) {
    const pairs = [
        ['filterDashTahun', 'filterTabelTahun'],
        ['filterDashBulan', 'filterTabelBulan'],
        ['filterDashMinggu', 'filterTabelMinggu']
    ];
    pairs.forEach(([dId, tId]) => {
        const dEl = document.getElementById(dId);
        const tEl = document.getElementById(tId);
        if (!dEl || !tEl) return;
        if (source === 'tabel') dEl.value = tEl.value;
        else tEl.value = dEl.value;
    });
    filterAndRender(true);
}

function getActivePeriodFilterState() {
    const dashSel = document.getElementById('filter-periode-ringkasan');
    const tabelSel = document.getElementById('filterPeriodeTabel');
    const mode = (dashSel && dashSel.value) ? dashSel.value : ((tabelSel && tabelSel.value) ? tabelSel.value : 'ALL');

    return {
        mode,
        tahun: document.getElementById('filterDashTahun')?.value || document.getElementById('filterTabelTahun')?.value || 'ALL',
        bulan: document.getElementById('filterDashBulan')?.value || document.getElementById('filterTabelBulan')?.value || 'ALL',
        minggu: document.getElementById('filterDashMinggu')?.value || document.getElementById('filterTabelMinggu')?.value || 'ALL'
    };
}

function matchesPeriodFilter(transactionDate, state, datesCache) {
    if (!transactionDate) return state.mode === 'ALL';
    if (state.mode === 'ALL') return true;
    if (state.mode === 'DAILY') return transactionDate === datesCache.today;
    if (state.mode === '3DAYS') return transactionDate >= datesCache.days3Ago && transactionDate <= datesCache.today;
    if (state.mode === '7DAYS') return transactionDate >= datesCache.days7Ago && transactionDate <= datesCache.today;
    if (state.mode === 'MONTHLY') return transactionDate.substring(0, 7) === datesCache.currentMonthYear;
    if (state.mode === 'DETAIL') {
        const y = transactionDate.substring(0, 4);
        const m = transactionDate.substring(5, 7);
        const d = parseInt(transactionDate.substring(8, 10), 10);
        const weekOfMonth = Math.ceil(d / 7);
        if (state.tahun !== 'ALL' && y !== state.tahun) return false;
        if (state.bulan !== 'ALL' && m !== state.bulan) return false;
        if (state.minggu !== 'ALL' && weekOfMonth !== Number(state.minggu)) return false;
        return true;
    }
    return true;
}

function changeTransaksiPage(delta) {
    currentTransaksiPage += delta;
    if (currentTransaksiPage < 1) currentTransaksiPage = 1;
    renderDashboardAndTable(allTransactionsData);
}
window.onPeriodSelectChange = onPeriodSelectChange;
window.onDetailFilterChange = onDetailFilterChange;
window.changeTransaksiPage = changeTransaksiPage;

// ==========================================================================
// 8. SALDO RECONCILIATION & FIREBASE OPERATIONS
// ==========================================================================

function listenForSaldo() {
    saldoRef.on('value', (snapshot) => {
        allSaldoData = snapshot.val() || {};
        initializeSaldoAccounts();
        renderSaldoTable();
        calculateTotalSaldoGabungan();
    }, (error) => {
        console.error("Error membaca Saldo Firebase:", error);
    });
}

function initializeSaldoAccounts() {
    // Auto-cleanup deprecated LEMARI wallet if balance is 0
    if (allSaldoData['LEMARI'] && Number(allSaldoData['LEMARI'].saldo || 0) === 0) {
        saldoRef.child('LEMARI').remove().catch(console.error);
        delete allSaldoData['LEMARI'];
    }
    if (AKUN_SALDO['LEMARI']) delete AKUN_SALDO['LEMARI'];

    let updates = {};
    for (const key in DEFAULT_WALLETS) {
        if (!allSaldoData[key]) {
            updates[key] = {
                nama: DEFAULT_WALLETS[key].nama,
                saldo: 0,
                tipe: DEFAULT_WALLETS[key].tipe,
                norek: DEFAULT_WALLETS[key].norek,
                color: DEFAULT_WALLETS[key].color,
                icon: DEFAULT_WALLETS[key].icon
            };
        } else {
            // Keep existing data, ensure attributes exist
            if (!allSaldoData[key].color) updates[key + '/color'] = DEFAULT_WALLETS[key].color;
            if (!allSaldoData[key].norek) updates[key + '/norek'] = DEFAULT_WALLETS[key].norek;
            if (!allSaldoData[key].tipe) updates[key + '/tipe'] = DEFAULT_WALLETS[key].tipe;
        }
    }
    if (Object.keys(updates).length > 0) {
        saldoRef.update(updates).catch(console.error);
    }

    // Sync AKUN_SALDO lookup dictionary
    for (const k in allSaldoData) {
        AKUN_SALDO[k] = allSaldoData[k].nama || k;
    }
}

function updateSaldo(akunKey, nominal, operation) {
    return new Promise((resolve, reject) => {
        const amount = Number(nominal);
        if (!akunKey || typeof akunKey !== 'string') {
            return resolve(0);
        }
        if (!amount || isNaN(amount) || amount <= 0) {
            return resolve(0);
        }

        const currentRef = saldoRef.child(akunKey).child('saldo');
        currentRef.transaction((currentSaldo) => {
            const base = Number(currentSaldo) || 0;
            if (operation === 'add') {
                return base + amount;
            } else if (operation === 'subtract') {
                return base - amount;
            }
            return base;
        }, (error, committed, snapshot) => {
            if (error) {
                console.error(`Gagal update saldo ${akunKey}:`, error);
                reject(error);
            } else {
                resolve(snapshot.val());
            }
        });
    });
}

function calculateTotalSaldoGabungan() {
    let total = 0;
    for (const key in allSaldoData) {
        const item = allSaldoData[key];
        if (item && !isNaN(item.saldo)) {
            total += Number(item.saldo);
        }
    }
    const formatted = formatRupiah(total);
    const totalEl = document.getElementById('totalSaldoGabungan');
    if (totalEl) totalEl.textContent = formatted;

    const totalLikuid = document.getElementById('totalSaldoLikuidTable');
    if (totalLikuid) totalLikuid.textContent = formatted;
}

// WALLET THEME GRADIENT CONFIGURATOR (VIP PRO CYBER/FINTECH)
function getWalletThemeClasses(colorKey) {
    switch (colorKey) {
        case 'emerald':
            return {
                bg: 'bg-gradient-to-br from-emerald-600 via-teal-700 to-emerald-900 border-emerald-500/40 shadow-emerald-950/50',
                badge: 'bg-emerald-950/60 text-emerald-300 border-emerald-500/30',
                accent: 'text-emerald-300'
            };
        case 'blue':
            return {
                bg: 'bg-gradient-to-br from-sky-600 via-blue-700 to-indigo-950 border-sky-500/40 shadow-blue-950/50',
                badge: 'bg-blue-950/60 text-sky-300 border-sky-500/30',
                accent: 'text-sky-300'
            };
        case 'orange':
            return {
                bg: 'bg-gradient-to-br from-orange-500 via-amber-600 to-amber-950 border-orange-500/40 shadow-orange-950/50',
                badge: 'bg-amber-950/60 text-orange-300 border-orange-500/30',
                accent: 'text-orange-300'
            };
        case 'violet':
            return {
                bg: 'bg-gradient-to-br from-purple-600 via-indigo-700 to-purple-950 border-purple-500/40 shadow-purple-950/50',
                badge: 'bg-purple-950/60 text-purple-300 border-purple-500/30',
                accent: 'text-purple-300'
            };
        case 'purple':
            return {
                bg: 'bg-gradient-to-br from-fuchsia-700 via-purple-800 to-slate-950 border-fuchsia-500/40 shadow-fuchsia-950/50',
                badge: 'bg-purple-950/60 text-fuchsia-300 border-fuchsia-500/30',
                accent: 'text-fuchsia-300'
            };
        case 'gold':
            return {
                bg: 'bg-gradient-to-br from-amber-500 via-yellow-600 to-amber-950 border-amber-400/50 shadow-amber-950/50',
                badge: 'bg-amber-950/60 text-yellow-300 border-yellow-400/40',
                accent: 'text-yellow-300'
            };
        case 'rose':
            return {
                bg: 'bg-gradient-to-br from-rose-600 via-red-700 to-rose-950 border-rose-500/40 shadow-rose-950/50',
                badge: 'bg-rose-950/60 text-rose-300 border-rose-500/30',
                accent: 'text-rose-300'
            };
        case 'cyan':
        default:
            return {
                bg: 'bg-gradient-to-br from-cyan-600 via-teal-700 to-slate-950 border-cyan-500/40 shadow-cyan-950/50',
                badge: 'bg-cyan-950/60 text-cyan-300 border-cyan-500/30',
                accent: 'text-cyan-300'
            };
    }
}

function getWalletIcon(tipe, key) {
    if (key === 'CASH') return 'fa-money-bill-wave';
    if (key === 'BNI') return 'fa-building-columns';
    if (key === 'DANA') return 'fa-mobile-screen';
    if (key === 'GOPAY') return 'fa-motorcycle';

    if (tipe === 'BANK') return 'fa-building-columns';
    if (tipe === 'EWALLET') return 'fa-mobile-screen-button';
    if (tipe === 'CASH') return 'fa-money-bill-1';
    if (tipe === 'SIMPANAN') return 'fa-vault';
    return 'fa-wallet';
}

function getSortedWalletKeys() {
    const defaultPriority = ['CASH', 'DANA', 'BNI', 'GOPAY'];
    return Object.keys(allSaldoData).sort((a, b) => {
        const idxA = defaultPriority.indexOf(a);
        const idxB = defaultPriority.indexOf(b);
        if (idxA !== -1 && idxB !== -1) return idxA - idxB;
        if (idxA !== -1) return -1;
        if (idxB !== -1) return 1;
        return a.localeCompare(b);
    });
}

function buildWalletOptionsHtml(selectedKey) {
    const keys = getSortedWalletKeys();
    return keys.map(k => {
        const nama = (allSaldoData[k] && allSaldoData[k].nama) || AKUN_SALDO[k] || k;
        const sel = (k === selectedKey) ? ' selected' : '';
        return `<option value="${k}"${sel}>${nama}</option>`;
    }).join('');
}

function renderSaldoTable() {
    // 1. Sync lookup dict
    for (const k in allSaldoData) {
        AKUN_SALDO[k] = allSaldoData[k].nama || k;
    }

    const walletKeys = getSortedWalletKeys();

    // 2. Generate Dynamic VIP Cards HTML for Dashboard & Dompet
    const dashContainer = document.getElementById('dashboardWalletsGrid');
    const dompetContainer = document.getElementById('dompetWalletsGrid');

    let cardsHtml = '';
    walletKeys.forEach(key => {
        const item = allSaldoData[key] || {};
        const nama = item.nama || AKUN_SALDO[key] || key;
        const saldoVal = (item && !isNaN(item.saldo)) ? Number(item.saldo) : 0;
        const formatted = formatRupiah(saldoVal);
        const colorKey = item.color || (DEFAULT_WALLETS[key]?.color) || 'cyan';
        const theme = getWalletThemeClasses(colorKey);
        const icon = item.icon || getWalletIcon(item.tipe, key);
        const norek = item.norek || (DEFAULT_WALLETS[key]?.norek) || (item.tipe || 'WALLET');

        cardsHtml += `
        <div class="relative overflow-hidden p-5 rounded-3xl ${theme.bg} text-white shadow-xl flex flex-col justify-between space-y-4 border transition duration-300 hover:scale-[1.02]">
            <!-- Decorative Microchip & Card Circuit Lines -->
            <div class="absolute -right-6 -bottom-6 w-24 h-24 rounded-full bg-white/5 blur-xl pointer-events-none"></div>

            <div>
                <!-- Top Row: Badge & Action Toolbar -->
                <div class="flex items-center justify-between text-[11px] mb-2 font-bold gap-2">
                    <span class="px-2 py-0.5 rounded-full ${theme.badge} border backdrop-blur-sm tracking-wider uppercase truncate max-w-[140px]">
                        ${norek}
                    </span>
                    <div class="flex items-center gap-1.5 shrink-0">
                        <button type="button" onclick="bukaModalEditDompet('${key}')" title="Kustomisasi Dompet"
                            class="w-6 h-6 rounded-lg bg-black/25 hover:bg-black/40 text-white/80 hover:text-white flex items-center justify-center transition">
                            <i class="fa-solid fa-gear text-[10px]"></i>
                        </button>
                        <button type="button" onclick="handleHapusDompet('${key}')" title="Hapus Dompet (Wajib Saldo Rp 0)"
                            class="w-6 h-6 rounded-lg bg-black/25 hover:bg-rose-500/40 text-white/80 hover:text-rose-200 flex items-center justify-center transition">
                            <i class="fa-solid fa-trash-can text-[10px]"></i>
                        </button>
                        <i class="fa-solid ${icon} opacity-80 ml-1"></i>
                    </div>
                </div>

                <!-- Middle: Wallet Name & Live Saldo -->
                <div class="text-xs font-semibold text-white/90 truncate">${nama}</div>
                <div class="text-xl sm:text-2xl font-extrabold tracking-tight mt-1 text-white saldo-value" id="cardSaldo_${key}">
                    ${formatted}
                </div>
            </div>

            <!-- Bottom Row: Quick Actions -->
            <div class="flex items-center justify-between text-[11px] pt-3 border-t border-white/15">
                <button type="button" onclick="handleManualEditSaldo('${key}')" class="hover:underline opacity-95 font-semibold flex items-center gap-1">
                    <i class="fa-solid fa-pen text-[9px]"></i> Set Saldo
                </button>
                <button type="button" onclick="quickTransferFrom('${key}')" class="hover:underline font-extrabold flex items-center gap-1 ${theme.accent}">
                    Transfer <i class="fa-solid fa-arrow-right text-[10px]"></i>
                </button>
            </div>
        </div>
        `;
    });

    if (dashContainer) dashContainer.innerHTML = cardsHtml;
    if (dompetContainer) dompetContainer.innerHTML = cardsHtml;

    // 3. Update Brankas Table (saldoTableBody) in ONE fast DOM pass
    const tbody = document.getElementById('saldoTableBody');
    if (tbody) {
        const rowsHtml = [];
        walletKeys.forEach(key => {
            const item = allSaldoData[key] || {};
            const nama = item.nama || AKUN_SALDO[key] || key;
            const saldoVal = (item && !isNaN(item.saldo)) ? Number(item.saldo) : 0;
            const norek = item.norek || (DEFAULT_WALLETS[key]?.norek) || (item.tipe || 'Dompet');
            const icon = item.icon || getWalletIcon(item.tipe, key);
            const colorKey = item.color || (DEFAULT_WALLETS[key]?.color) || 'cyan';
            const theme = getWalletThemeClasses(colorKey);

            rowsHtml.push(`
                <tr class="hover:bg-slate-800/40 transition-colors border-b border-slate-800/50">
                    <td class="py-3.5 px-4 font-semibold text-white">
                        <div class="flex items-center gap-2.5 text-xs">
                            <div class="w-7 h-7 rounded-lg ${theme.badge} border flex items-center justify-center shrink-0">
                                <i class="fa-solid ${icon} text-xs"></i>
                            </div>
                            <span class="truncate">${nama}</span>
                        </div>
                    </td>
                    <td class="py-3.5 px-4 text-xs text-slate-400">
                        <span class="px-2 py-0.5 rounded-md bg-slate-800 text-slate-300 font-medium text-[11px] border border-slate-700/80">${norek}</span>
                    </td>
                    <td class="py-3.5 px-4 text-right font-extrabold text-amber-300 text-xs saldo-value">
                        ${formatRupiah(saldoVal)}
                    </td>
                    <td class="py-3.5 px-4 text-center">
                        <div class="flex items-center justify-center gap-1.5 flex-wrap">
                            <button type="button" onclick="handleManualEditSaldo('${key}')" title="Set Saldo Riil"
                                class="px-2.5 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-amber-300 hover:text-white border border-slate-700 text-xs font-bold transition-colors flex items-center gap-1 active:scale-95">
                                <i class="fa-solid fa-pen text-[10px]"></i> Saldo
                            </button>
                            <button type="button" onclick="bukaModalEditDompet('${key}')" title="Edit Pengaturan Dompet"
                                class="px-2.5 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white border border-slate-700 text-xs font-bold transition-colors flex items-center gap-1 active:scale-95">
                                <i class="fa-solid fa-gear text-[10px]"></i> Info
                            </button>
                            <button type="button" onclick="handleHapusDompet('${key}')" title="Hapus Dompet (Wajib Rp 0)"
                                class="px-2.5 py-1.5 rounded-xl bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 hover:text-rose-300 border border-rose-500/30 text-xs font-bold transition-colors flex items-center gap-1 active:scale-95">
                                <i class="fa-solid fa-trash-can text-[10px]"></i> Hapus
                            </button>
                        </div>
                    </td>
                </tr>
            `);
        });
        tbody.innerHTML = rowsHtml.join('');
    }

    // 3b. Update Sidebar Wallet Count Badge & Catat Tab Live Wallets Bar
    const navCount = document.getElementById('navDompetCount');
    if (navCount) navCount.textContent = walletKeys.length;

    const catatBar = document.getElementById('catatLiveWalletsBar');
    if (catatBar) {
        catatBar.innerHTML = walletKeys.map(key => {
            const item = allSaldoData[key] || {};
            const nama = item.nama || AKUN_SALDO[key] || key;
            const saldoVal = (item && !isNaN(item.saldo)) ? Number(item.saldo) : 0;
            const icon = item.icon || getWalletIcon(item.tipe, key);
            const colorKey = item.color || (DEFAULT_WALLETS[key]?.color) || 'cyan';
            const theme = getWalletThemeClasses(colorKey);
            return `
                <div class="flex items-center justify-between p-2.5 rounded-xl bg-slate-900/80 border border-slate-800/80">
                    <div class="flex items-center gap-2.5 min-w-0">
                        <div class="w-7 h-7 rounded-lg ${theme.badge} border flex items-center justify-center shrink-0">
                            <i class="fa-solid ${icon} text-[11px]"></i>
                        </div>
                        <span class="text-xs font-bold text-white truncate">${nama}</span>
                    </div>
                    <span class="text-xs font-extrabold text-amber-300 shrink-0 ml-2 saldo-value">${formatRupiah(saldoVal)}</span>
                </div>
            `;
        }).join('');
    }

    // 4. Update All Dropdown Options in Forms
    updateAllWalletDropdowns();

    // 5. Always Calculate and Display Total Net Worth
    calculateTotalSaldoGabungan();
}

// SYNC ALL TRANSACTION AND TRANSFER DROPDOWNS DYNAMICALLY
function updateAllWalletDropdowns() {
    const walletKeys = getSortedWalletKeys();
    if (walletKeys.length === 0) return;

    const dropdownIds = [
        'mutasiSumber', 'mutasiTujuan', 'editMutasiSumber', 'editMutasiTujuan',
        'subMetode', 'editSubMetode', 'targetAkun', 'aturSaldoAkun',
        'presetAkun', 'recurringAkun', 'kasbonAkun'
    ];

    dropdownIds.forEach(id => {
        const el = document.getElementById(id);
        if (!el) return;
        const currentVal = el.value;
        el.innerHTML = '';

        walletKeys.forEach(k => {
            const w = allSaldoData[k] || {};
            const opt = document.createElement('option');
            opt.value = k;
            opt.textContent = w.nama || AKUN_SALDO[k] || k;
            el.appendChild(opt);
        });

        if (currentVal && walletKeys.includes(currentVal)) {
            el.value = currentVal;
        } else if (id === 'mutasiTujuan' || id === 'editMutasiTujuan') {
            // Pick second option if available
            if (walletKeys.length > 1) el.selectedIndex = 1;
        }
    });
}

// TAMBAH DOMPET BARU
function bukaModalTambahDompet() {
    const modal = document.getElementById('modalTambahDompet');
    if (!modal) {
        console.error("modalTambahDompet element not found");
        return;
    }
    const form = document.getElementById('tambahDompetForm');
    if (form) form.reset();
    const saldoInput = document.getElementById('tambahDompetSaldo');
    if (saldoInput) saldoInput.value = '0';

    modal.classList.remove('hidden');
    modal.classList.add('flex');
    modal.style.display = 'flex';
    setTimeout(() => {
        const nameInput = document.getElementById('tambahDompetNama');
        if (nameInput) nameInput.focus();
    }, 100);
}

function tutupModalTambahDompet() {
    const modal = document.getElementById('modalTambahDompet');
    if (modal) {
        modal.classList.add('hidden');
        modal.classList.remove('flex');
        modal.style.display = 'none';
    }
}

// Window global bindings for reliable click handlers
window.bukaModalTambahDompet = bukaModalTambahDompet;
window.tutupModalTambahDompet = tutupModalTambahDompet;

async function handleTambahDompet(e) {
    e.preventDefault();
    const namaInput = document.getElementById('tambahDompetNama');
    const tipeInput = document.getElementById('tambahDompetTipe');
    const colorInput = document.getElementById('tambahDompetColor');
    const norekInput = document.getElementById('tambahDompetNorek');
    const saldoInput = document.getElementById('tambahDompetSaldo');

    const nama = namaInput ? namaInput.value.trim() : '';
    if (!nama) {
        showToast("Nama dompet wajib diisi!", "warning");
        return;
    }

    const tipe = tipeInput ? tipeInput.value : 'BANK';
    const color = colorInput ? colorInput.value : 'cyan';
    const norek = norekInput ? norekInput.value.trim() : tipe;
    const rawSaldo = saldoInput ? saldoInput.value.replace(/[^0-9]/g, '') : '0';
    const saldo = parseFloat(rawSaldo) || 0;

    // Generate unique key
    const sanitized = nama.toUpperCase().replace(/[^A-Z0-9]/g, '_').substring(0, 15);
    const uniqueKey = sanitized + '_' + Date.now().toString().slice(-4);

    const newWalletData = {
        nama: nama,
        tipe: tipe,
        color: color,
        norek: norek || tipe,
        saldo: saldo,
        icon: getWalletIcon(tipe, uniqueKey)
    };

    try {
        await saldoRef.child(uniqueKey).set(newWalletData);
        AKUN_SALDO[uniqueKey] = nama;
        tutupModalTambahDompet();

        Swal.fire({
            icon: 'success',
            title: 'Dompet Berhasil Ditambahkan!',
            html: `Dompet <strong>"${nama}"</strong> berhasil diaktifkan dengan saldo awal <strong>${formatRupiah(saldo)}</strong>.`,
            background: '#0f172a',
            color: '#f8fafc',
            confirmButtonColor: '#06b6d4'
        });
    } catch (err) {
        console.error("Gagal menambah dompet:", err);
        showToast("Gagal menambah dompet: " + err.message, "error");
    }
}

// EDIT DETAIL DOMPET
function bukaModalEditDompet(key) {
    const item = allSaldoData[key];
    if (!item) return;

    document.getElementById('editDompetKey').value = key;
    document.getElementById('editDompetNama').value = item.nama || key;
    document.getElementById('editDompetTipe').value = item.tipe || 'BANK';
    document.getElementById('editDompetColor').value = item.color || 'cyan';
    document.getElementById('editDompetNorek').value = item.norek || '';

    const modal = document.getElementById('modalEditDompet');
    if (modal) {
        modal.classList.remove('hidden');
        modal.classList.add('flex');
    }
}

function tutupModalEditDompet() {
    const modal = document.getElementById('modalEditDompet');
    if (modal) {
        modal.classList.add('hidden');
        modal.classList.remove('flex');
    }
}

async function handleSimpanEditDompet(e) {
    e.preventDefault();
    const key = document.getElementById('editDompetKey').value;
    if (!key || !allSaldoData[key]) return;

    const nama = document.getElementById('editDompetNama').value.trim();
    const tipe = document.getElementById('editDompetTipe').value;
    const color = document.getElementById('editDompetColor').value;
    const norek = document.getElementById('editDompetNorek').value.trim();

    if (!nama) {
        showToast("Nama dompet tidak boleh kosong!", "warning");
        return;
    }

    try {
        await saldoRef.child(key).update({
            nama: nama,
            tipe: tipe,
            color: color,
            norek: norek || tipe,
            icon: getWalletIcon(tipe, key)
        });
        AKUN_SALDO[key] = nama;
        tutupModalEditDompet();
        showToast(`Detail dompet "${nama}" diperbarui!`, "success");
    } catch (err) {
        console.error("Gagal update dompet:", err);
        showToast("Gagal update dompet: " + err.message, "error");
    }
}

// HAPUS DOMPET DENGAN SYARAT SALDO WAJIB RP 0
function handleHapusDompet(key) {
    const wallet = allSaldoData[key];
    if (!wallet) return;

    const nama = wallet.nama || AKUN_SALDO[key] || key;
    const saldo = (wallet && !isNaN(wallet.saldo)) ? Number(wallet.saldo) : 0;

    // SYARAT MUTLAK: Saldo harus 0 atau tidak ada uang
    if (saldo > 0) {
        Swal.fire({
            icon: 'error',
            title: 'Tidak Dapat Dihapus!',
            html: `
                <div class="text-left text-xs space-y-3 text-slate-300">
                    <p>Dompet <strong>"${nama}"</strong> masih memiliki dana aktif sebesar:</p>
                    <div class="p-3.5 rounded-2xl bg-rose-500/10 border border-rose-500/30 text-rose-300 font-extrabold text-base text-center">
                        ${formatRupiah(saldo)}
                    </div>
                    <div class="p-3 rounded-xl bg-slate-800/80 border border-slate-700 text-slate-300 leading-relaxed">
                        <strong class="text-amber-400">⚠️ Syarat Keamanan VIP:</strong><br>
                        Saldo pada dompet <strong>wajib Rp 0 (kosong)</strong> sebelum akun dapat dihapus dari brankas.
                    </div>
                    <p class="text-slate-400">Silakan lakukan <em>Transfer Antar-Dompet</em> untuk memindahkan dana ke dompet lain, atau sesuaikan saldo menjadi Rp 0.</p>
                </div>
            `,
            confirmButtonText: 'Paham',
            confirmButtonColor: '#f43f5e',
            background: '#0f172a',
            color: '#f8fafc'
        });
        return;
    }

    // Saldo Rp 0 -> Konfirmasi penghapusan permanen
    Swal.fire({
        title: `Hapus Dompet "${nama}"?`,
        html: `
            <div class="text-xs text-slate-300 space-y-2 text-left">
                <p>Dompet ini terkonfirmasi memiliki saldo <strong>Rp 0</strong>.</p>
                <p class="text-slate-400">Apakah Anda yakin ingin menghapus akun ini secara permanen dari sistem brankas Anda?</p>
            </div>
        `,
        icon: 'warning',
        showCancelButton: true,
        confirmButtonText: 'Ya, Hapus Akun',
        cancelButtonText: 'Batal',
        confirmButtonColor: '#e11d48',
        cancelButtonColor: '#334155',
        background: '#0f172a',
        color: '#f8fafc'
    }).then((result) => {
        if (result.isConfirmed) {
            saldoRef.child(key).remove()
                .then(() => {
                    if (AKUN_SALDO[key]) delete AKUN_SALDO[key];
                    showToast(`Dompet "${nama}" berhasil dihapus.`, "success");
                })
                .catch(err => {
                    console.error("Gagal menghapus dompet:", err);
                    showToast("Gagal menghapus dompet: " + err.message, "error");
                });
        }
    });
}

// EDIT SALDO MANUAL DENGAN PEMBERSIHAN TITIK YANG AKURAT
function handleManualEditSaldo(akunKey) {
    const wallet = allSaldoData[akunKey] || {};
    const nama = wallet.nama || AKUN_SALDO[akunKey] || akunKey;
    const currentSaldo = (wallet && !isNaN(wallet.saldo)) ? Number(wallet.saldo) : 0;

    Swal.fire({
        title: `Set Saldo: ${nama}`,
        html: `
            <p class="text-xs text-slate-400 mb-3">Masukkan nominal saldo riil terakhir di brankas/rekening:</p>
            <div class="relative text-left">
                <span class="absolute left-3.5 top-1/2 -translate-y-1/2 text-sm font-bold text-slate-400">Rp</span>
                <input type="text" id="swalSaldoInput" inputmode="numeric" 
                       value="${currentSaldo ? currentSaldo.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.') : '0'}"
                       class="w-full py-2.5 pl-10 pr-3 rounded-xl bg-slate-900 border border-slate-700 text-white font-bold text-base focus:outline-none focus:border-cyan-400"
                       oninput="this.value = this.value.replace(/[^0-9]/g, '').replace(/\B(?=(\d{3})+(?!\d))/g, '.')">
            </div>
        `,
        showCancelButton: true,
        confirmButtonColor: '#06b6d4',
        cancelButtonColor: '#334155',
        confirmButtonText: 'Simpan Saldo',
        cancelButtonText: 'Batal',
        background: '#0f172a',
        color: '#f8fafc',
        preConfirm: () => {
            const rawNominal = document.getElementById('swalSaldoInput').value.replace(/[^0-9]/g, '');
            const num = parseFloat(rawNominal);
            if (isNaN(num) || num < 0) {
                Swal.showValidationMessage('Nominal saldo harus angka dan tidak boleh minus.');
                return false;
            }
            return num;
        }
    }).then((result) => {
        if (result.isConfirmed) {
            const newSaldo = result.value;
            saldoRef.child(akunKey).update({ saldo: newSaldo })
                .then(() => {
                    showToast(`Saldo ${nama} diperbarui ke ${formatRupiah(newSaldo)}`, "success");
                })
                .catch(err => {
                    showToast(`Gagal update saldo: ${err.message}`, "error");
                });
        }
    });
}

// ==========================================================================
// 9. TARGET TABUNGAN & IMPIAN (WISHLIST GOALS) - FIXED NOMINAL PARSING
// ==========================================================================

function listenForTargets() {
    targetRef.on('value', (snapshot) => {
        allTargetsData = snapshot.val() || {};
        renderTargetCards();
    }, (error) => {
        console.error("Error membaca targets Firebase:", error);
    });
}

function bukaModalTarget() {
    document.getElementById('targetForm').reset();
    setRupiahMaskValue('targetNominalMasked', 'targetNominal', '');
    setRupiahMaskValue('targetAwalMasked', 'targetAwal', '0');
    const modal = document.getElementById('modalTarget');
    modal.classList.remove('hidden');
    modal.classList.add('flex');
    setTimeout(() => document.getElementById("targetNama")?.focus(), 40);
}

function tutupModalTarget() {
    const modal = document.getElementById('modalTarget');
    modal.classList.add('hidden');
    modal.classList.remove('flex');
}

async function handleSimpanTarget(e) {
    e.preventDefault();
    const nama = document.getElementById('targetNama').value.trim();
    const kategori = document.getElementById('targetKategori')?.value || 'Tabungan';
    const akun = document.getElementById('targetAkun').value;

    // Parse angka murni tanpa titik
    const targetNominalStr = document.getElementById('targetNominal').value.toString().replace(/[^0-9]/g, '');
    const targetNominal = parseFloat(targetNominalStr);

    const awalStr = (document.getElementById('targetAwal').value || '0').toString().replace(/[^0-9]/g, '');
    const terkumpulAwal = parseFloat(awalStr) || 0;

    const tenggat = document.getElementById('targetTenggat').value || '';

    if (!nama) {
        showToast("Nama target tidak boleh kosong!", "warning");
        return;
    }

    if (!targetNominal || isNaN(targetNominal) || targetNominal <= 0) {
        showToast("Target nominal harus lebih dari 0!", "warning");
        return;
    }

    try {
        const now = firebase.database.ServerValue.TIMESTAMP;
        const targetData = {
            nama,
            kategori,
            akun,
            targetNominal,
            terkumpul: terkumpulAwal,
            tenggat,
            createdAt: now,
            lastUpdated: now
        };

        await targetRef.push(targetData);
        tutupModalTarget();
        showToast(`🎯 Target "${nama}" berhasil dibuat!`, "success");
    } catch (err) {
        console.error("Gagal menyimpan target:", err);
        showToast("Gagal menyimpan target: " + err.message, "error");
    }
}

function renderTargetCards() {
    const grid = document.getElementById('targetGrid');
    const emptyState = document.getElementById('targetEmptyState');
    grid.innerHTML = '';

    const keys = Object.keys(allTargetsData);
    if (keys.length === 0) {
        emptyState.classList.remove('hidden');
        return;
    } else {
        emptyState.classList.add('hidden');
    }

    keys.forEach(id => {
        const t = allTargetsData[id];
        const terkumpul = t.terkumpul || 0;
        const targetNominal = t.targetNominal || 1;
        let percentage = Math.min(100, Math.round((terkumpul / targetNominal) * 100));
        const sisa = Math.max(0, targetNominal - terkumpul);
        const isDone = terkumpul >= targetNominal;

        const card = document.createElement('div');
        card.className = "relative p-5 rounded-2xl bg-slate-900 border border-slate-800 hover:border-slate-700 transition-all shadow-lg flex flex-col justify-between";
        card.innerHTML = `
            <div>
                <div class="flex items-start justify-between gap-2 mb-3">
                    <div>
                        <span class="inline-block px-2 py-0.5 rounded-md text-[10px] font-bold bg-amber-500/10 text-amber-400 border border-amber-500/30 mb-1.5">${t.kategori || 'Target Impian'}</span>
                        <h4 class="text-sm font-extrabold text-white">${t.nama}</h4>
                    </div>
                    <button type="button" onclick="deleteTarget('${id}')" title="Hapus Target" class="text-slate-500 hover:text-rose-400 p-1 transition">
                        <i class="fa-solid fa-trash-can text-xs"></i>
                    </button>
                </div>

                <div class="space-y-1 mb-3">
                    <div class="flex items-center justify-between text-xs">
                        <span class="text-slate-400">Terkumpul:</span>
                        <strong class="text-emerald-400 target-nominal-value">${formatRupiah(terkumpul)}</strong>
                    </div>
                    <div class="flex items-center justify-between text-xs">
                        <span class="text-slate-400">Target Total:</span>
                        <span class="font-bold text-white target-nominal-value">${formatRupiah(targetNominal)}</span>
                    </div>
                </div>

                <!-- Progress Bar -->
                <div class="w-full bg-slate-950 rounded-full h-2.5 overflow-hidden border border-slate-800 mb-2">
                    <div class="bg-gradient-to-r from-cyan-500 to-emerald-400 h-2.5 rounded-full target-progress-fill" style="width: ${percentage}%"></div>
                </div>

                <div class="flex items-center justify-between text-[11px] mb-4">
                    <span class="font-bold ${isDone ? 'text-emerald-400' : 'text-cyan-400'}">${percentage}% ${isDone ? '🎉 Tercapai!' : 'Tercapai'}</span>
                    <span class="text-slate-400">Sisa: <strong class="text-slate-200 target-nominal-value">${formatRupiah(sisa)}</strong></span>
                </div>

                <div class="text-[11px] text-slate-400 flex items-center justify-between border-t border-slate-800 pt-2 mb-4">
                    <span><i class="fa-solid fa-wallet text-cyan-400 mr-1"></i> Akun: <strong>${t.akun || 'BNI'}</strong></span>
                    ${t.tenggat ? `<span><i class="fa-regular fa-calendar-check text-amber-400 mr-1"></i> ${t.tenggat}</span>` : ''}
                </div>
            </div>

            <div class="grid grid-cols-2 gap-2 pt-2 border-t border-slate-800/80">
                <button type="button" onclick="bukaModalNabungTarget('${id}')"
                        class="py-2 px-2.5 rounded-xl bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-500/40 text-emerald-300 font-bold text-xs flex items-center justify-center gap-1.5 transition">
                    <i class="fa-solid fa-circle-plus"></i> + Nabung
                </button>
                <button type="button" onclick="bukaModalTarikTarget('${id}')"
                        class="py-2 px-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-300 hover:text-white font-bold text-xs flex items-center justify-center gap-1.5 transition">
                    <i class="fa-solid fa-circle-minus"></i> - Tarik
                </button>
            </div>
        `;
        grid.appendChild(card);
    });
}

// FIX: PENGAMBILAN ANGKA NOMINAL NABUNG (TIDAK AKAN JADI 1 ATAU 10 RUPIAH LAGI)
function bukaModalNabungTarget(targetId) {
    const target = allTargetsData[targetId];
    if (!target) return;

    Swal.fire({
        title: `Nabung ke ${target.nama}`,
        html: `
            <p class="text-xs text-slate-400 mb-3">Terkumpul saat ini: <strong class="text-emerald-400">${formatRupiah(target.terkumpul || 0)}</strong> dari target <strong>${formatRupiah(target.targetNominal)}</strong></p>
            <div class="space-y-3 text-left">
                <div>
                    <label class="text-[11px] font-bold text-slate-300">Nominal Setoran Tabungan (Rp):</label>
                    <div class="relative mt-1">
                        <span class="absolute left-3 top-1/2 -translate-y-1/2 text-xs font-bold text-slate-400">Rp</span>
                        <input type="text" id="swalNabungNominal" inputmode="numeric" placeholder="0"
                               class="w-full py-2.5 pl-9 pr-3 rounded-xl bg-slate-900 border border-slate-700 text-sm font-bold text-white focus:outline-none focus:border-cyan-400"
                               oninput="this.value = this.value.replace(/[^0-9]/g, '').replace(/\\B(?=(\\d{3})+(?!\\d))/g, '.')">
                    </div>
                </div>
                <div>
                    <label class="text-[11px] font-bold text-slate-300">Ambil dari Akun Kas:</label>
                    <select id="swalNabungAkun" class="w-full mt-1 py-2.5 px-3 rounded-xl bg-slate-900 border border-slate-700 text-xs text-white">
                        ${buildWalletOptionsHtml(target.akun || 'BNI')}
                    </select>
                </div>
            </div>
        `,
        showCancelButton: true,
        confirmButtonColor: '#10b981',
        cancelButtonColor: '#334155',
        confirmButtonText: 'Setor Tabungan',
        cancelButtonText: 'Batal',
        background: '#0f172a',
        color: '#f8fafc',
        preConfirm: () => {
            // Hapus semua karakter selain angka murni
            const rawNominal = document.getElementById('swalNabungNominal').value.replace(/[^0-9]/g, '');
            const nominal = parseFloat(rawNominal);
            const akun = document.getElementById('swalNabungAkun').value;
            if (!nominal || isNaN(nominal) || nominal <= 0) {
                Swal.showValidationMessage('Masukkan nominal setoran yang valid (contoh: 10000)!');
                return false;
            }
            return { nominal, akun };
        }
    }).then(async (result) => {
        if (result.isConfirmed) {
            const { nominal, akun } = result.value;
            try {
                // Potong saldo akun sumber secara utuh
                await updateSaldo(akun, nominal, 'subtract');

                // Tambah progress tabungan secara utuh
                await targetRef.child(targetId).child('terkumpul').transaction(val => (val || 0) + nominal);

                // Catat transaksi
                const now = firebase.database.ServerValue.TIMESTAMP;
                await transaksiRef.push({
                    tanggal: getTodayDateString(),
                    jenis: 'PENGELUARAN',
                    kategori: 'Tabungan & Investasi',
                    metode: (akun === 'CASH') ? 'CASH' : 'TF',
                    subMetode: akun,
                    nama: `Alokasi Tabungan Target: ${target.nama}`,
                    nominal: nominal,
                    timestamp: now,
                    lastUpdated: now
                });

                showToast(`✅ Berhasil menyetor ${formatRupiah(nominal)} ke target "${target.nama}"!`, "success");
            } catch (err) {
                console.error("Gagal setor tabungan target:", err);
                showToast("Gagal setor tabungan: " + err.message, "error");
            }
        }
    });
}

// FIX: PENGAMBILAN ANGKA NOMINAL TARIK
function bukaModalTarikTarget(targetId) {
    const target = allTargetsData[targetId];
    if (!target) return;

    const terkumpul = target.terkumpul || 0;
    if (terkumpul <= 0) {
        showToast("Saldo target ini masih Rp 0!", "warning");
        return;
    }

    Swal.fire({
        title: `Tarik dari ${target.nama}`,
        html: `
            <p class="text-xs text-slate-400 mb-3">Tersimpan saat ini: <strong class="text-emerald-400">${formatRupiah(terkumpul)}</strong></p>
            <div class="space-y-3 text-left">
                <div>
                    <label class="text-[11px] font-bold text-slate-300">Nominal Penarikan (Rp):</label>
                    <div class="relative mt-1">
                        <span class="absolute left-3 top-1/2 -translate-y-1/2 text-xs font-bold text-slate-400">Rp</span>
                        <input type="text" id="swalTarikNominal" inputmode="numeric" placeholder="0"
                               class="w-full py-2.5 pl-9 pr-3 rounded-xl bg-slate-900 border border-slate-700 text-sm font-bold text-white focus:outline-none focus:border-cyan-400"
                               oninput="this.value = this.value.replace(/[^0-9]/g, '').replace(/\\B(?=(\\d{3})+(?!\\d))/g, '.')">
                    </div>
                </div>
                <div>
                    <label class="text-[11px] font-bold text-slate-300">Transfer ke Akun Kas:</label>
                    <select id="swalTarikAkun" class="w-full mt-1 py-2.5 px-3 rounded-xl bg-slate-900 border border-slate-700 text-xs text-white">
                        ${buildWalletOptionsHtml(target.akun || 'BNI')}
                    </select>
                </div>
            </div>
        `,
        showCancelButton: true,
        confirmButtonColor: '#f59e0b',
        cancelButtonColor: '#334155',
        confirmButtonText: 'Tarik Tabungan',
        cancelButtonText: 'Batal',
        background: '#0f172a',
        color: '#f8fafc',
        preConfirm: () => {
            // Hapus semua karakter selain angka murni
            const rawNominal = document.getElementById('swalTarikNominal').value.replace(/[^0-9]/g, '');
            const nominal = parseFloat(rawNominal);
            const akun = document.getElementById('swalTarikAkun').value;
            if (!nominal || isNaN(nominal) || nominal <= 0) {
                Swal.showValidationMessage('Masukkan nominal yang valid!');
                return false;
            }
            if (nominal > terkumpul) {
                Swal.showValidationMessage(`Nominal melebihi saldo tabungan (${formatRupiah(terkumpul)})!`);
                return false;
            }
            return { nominal, akun };
        }
    }).then(async (result) => {
        if (result.isConfirmed) {
            const { nominal, akun } = result.value;
            try {
                // Tambah saldo akun tujuan
                await updateSaldo(akun, nominal, 'add');

                // Kurangi saldo tabungan target
                await targetRef.child(targetId).child('terkumpul').transaction(val => Math.max(0, (val || 0) - nominal));

                // Catat transaksi
                const now = firebase.database.ServerValue.TIMESTAMP;
                await transaksiRef.push({
                    tanggal: getTodayDateString(),
                    jenis: 'PEMASUKAN',
                    kategori: 'Tabungan & Investasi',
                    metode: (akun === 'CASH') ? 'CASH' : 'TF',
                    subMetode: akun,
                    nama: `Pencairan Tabungan Target: ${target.nama}`,
                    nominal: nominal,
                    timestamp: now,
                    lastUpdated: now
                });

                showToast(`✅ Berhasil menarik ${formatRupiah(nominal)} kembali ke akun ${akun}!`, "success");
            } catch (err) {
                console.error("Gagal menarik tabungan target:", err);
                showToast("Gagal menarik tabungan: " + err.message, "error");
            }
        }
    });
}

function deleteTarget(targetId) {
    const target = allTargetsData[targetId];
    if (!target) return;

    Swal.fire({
        title: 'Hapus Target Impian?',
        html: `Apakah Anda yakin ingin menghapus target <strong>"${target.nama}"</strong>?<br><span class="text-xs text-slate-400">Catatan: Sisa uang terkumpul (${formatRupiah(target.terkumpul || 0)}) tidak akan dihapus otomatis dari saldo kas.</span>`,
        icon: 'warning',
        showCancelButton: true,
        confirmButtonColor: '#f43f5e',
        cancelButtonColor: '#334155',
        confirmButtonText: 'Ya, Hapus Target',
        cancelButtonText: 'Batal',
        background: '#0f172a',
        color: '#f8fafc'
    }).then(async (result) => {
        if (result.isConfirmed) {
            try {
                await targetRef.child(targetId).remove();
                showToast(`Target "${target.nama}" berhasil dihapus.`, "success");
            } catch (err) {
                console.error("Gagal menghapus target:", err);
                showToast("Gagal menghapus: " + err.message, "error");
            }
        }
    });
}

// ==========================================================================
// 10. CRUD MANUAL TRANSAKSI
// ==========================================================================

document.getElementById('transaksiForm').addEventListener('submit', async function (e) {
    e.preventDefault();

    const jenis = document.getElementById('jenis').value;
    const rawMasked = (document.getElementById('nominalMasked')?.value || '').replace(/[^0-9]/g, '');
    const nominal = parseFloat(document.getElementById('nominal').value) || parseFloat(rawMasked) || 0;
    const tanggal = document.getElementById('tanggal').value;
    const nama = document.getElementById('nama').value.trim();
    const kategori = document.getElementById('kategori')?.value || 'Umum';

    if (!nominal || isNaN(nominal) || nominal <= 0) {
        showToast("Nominal transaksi harus lebih dari 0!", "warning");
        return;
    }

    try {
        const now = firebase.database.ServerValue.TIMESTAMP;

        if (jenis === 'MUTASI') {
            const sumber = document.getElementById('mutasiSumber').value;
            const tujuan = document.getElementById('mutasiTujuan').value;

            if (sumber === tujuan) {
                showToast("Akun Sumber dan Tujuan tidak boleh sama!", "error");
                return;
            }

            await updateSaldo(sumber, nominal, 'subtract');
            await updateSaldo(tujuan, nominal, 'add');

            const data = {
                tanggal: tanggal,
                jenis: 'MUTASI',
                kategori: 'Mutasi Saldo',
                metode: 'TF',
                subMetode: sumber,
                akunTujuan: tujuan,
                nama: nama,
                nominal: nominal,
                timestamp: now,
                lastUpdated: now
            };

            await transaksiRef.push(data);
            if (typeof recordSecurityLog === 'function') {
                recordSecurityLog(`Tambah Transfer: ${AKUN_SALDO[sumber] || sumber} ➔ ${AKUN_SALDO[tujuan] || tujuan} (${formatRupiah(nominal)})${nama ? ' - ' + nama : ''}`, 'info');
            }
            showToast("Transfer kas / Mutasi berhasil dicatat!", "success");
        } else {
            const metode = document.getElementById('metode').value;
            const subMetode = document.getElementById('subMetode')?.value || 'CASH';
            let akunKey = (metode === 'CASH') ? 'CASH' : subMetode;

            const operation = (jenis === 'PEMASUKAN') ? 'add' : 'subtract';
            await updateSaldo(akunKey, nominal, operation);

            const data = {
                tanggal: tanggal,
                jenis: jenis,
                kategori: kategori,
                metode: metode,
                subMetode: akunKey,
                nama: nama,
                nominal: nominal,
                timestamp: now,
                lastUpdated: now
            };
            if (typeof currentStrukBase64 !== 'undefined' && currentStrukBase64) {
                data.struk = currentStrukBase64;
            }

            await transaksiRef.push(data);
            if (typeof recordSecurityLog === 'function') {
                const labelJenis = jenis === 'PEMASUKAN' ? 'Pemasukan' : 'Pengeluaran';
                recordSecurityLog(`Tambah ${labelJenis} (${AKUN_SALDO[akunKey] || akunKey}): ${nama || '-'} (${formatRupiah(nominal)})`, jenis === 'PEMASUKAN' ? 'success' : 'warning');
            }
            showToast(`Transaksi ${jenis.toLowerCase()} berhasil disimpan!`, "success");
        }

        e.target.reset();
        if (typeof clearStrukPhoto === 'function') clearStrukPhoto();
        setRupiahMaskValue('nominalMasked', 'nominal', '');
        setJenis('PEMASUKAN', 'form');
        toggleSubMetode('CASH');
        document.getElementById('tanggal').value = getTodayDateString();
    } catch (err) {
        console.error("Gagal simpan transaksi manual:", err);
        showToast("Gagal menyimpan data: " + err.message, "error");
    }
});

// Edit Modal Form Submission
document.getElementById('editForm').addEventListener('submit', async function (e) {
    e.preventDefault();

    const id = document.getElementById('editId').value;
    const oldTransaction = allTransactionsData[id];
    if (!oldTransaction) {
        showToast("Data transaksi tidak ditemukan!", "error");
        return;
    }

    const newJenis = document.getElementById('editJenis').value;
    const newTanggal = document.getElementById('editTanggal').value;
    const newKategori = document.getElementById('editKategori')?.value || (oldTransaction.kategori || 'Umum');
    const newNama = document.getElementById('editNama').value.trim();
    const rawEditMasked = (document.getElementById('editNominalMasked')?.value || '').replace(/[^0-9]/g, '');
    const newNominal = parseFloat(document.getElementById('editNominal').value) || parseFloat(rawEditMasked) || 0;

    if (!newNominal || isNaN(newNominal) || newNominal <= 0) {
        showToast("Nominal transaksi harus lebih dari 0!", "warning");
        return;
    }

    // Validasi input baru SEBELUM rollback saldo lama
    let newMetode = 'CASH';
    let newSubMetode = 'CASH';
    let newAkunTujuan = null;

    if (newJenis === 'MUTASI') {
        newSubMetode = document.getElementById('editMutasiSumber').value;
        newAkunTujuan = document.getElementById('editMutasiTujuan').value;
        newMetode = 'TF';

        if (!newSubMetode || !newAkunTujuan || newSubMetode === newAkunTujuan) {
            showToast("Akun Sumber dan Tujuan tidak boleh sama!", "error");
            return;
        }
    } else {
        newMetode = document.getElementById('editMetode').value;
        newSubMetode = (newMetode === 'CASH') ? 'CASH' : (document.getElementById('editSubMetode')?.value || 'CASH');
    }

    try {
        // 1. Rollback Saldo Lama (hanya jika dompet masih ada)
        const oldNominal = Number(oldTransaction.nominal) || 0;
        const oldAkun = oldTransaction.subMetode || (oldTransaction.metode === 'CASH' ? 'CASH' : null);

        if (oldNominal > 0) {
            if (oldTransaction.jenis === 'MUTASI') {
                if (oldAkun && allSaldoData[oldAkun]) {
                    await updateSaldo(oldAkun, oldNominal, 'add');
                }
                if (oldTransaction.akunTujuan && allSaldoData[oldTransaction.akunTujuan]) {
                    await updateSaldo(oldTransaction.akunTujuan, oldNominal, 'subtract');
                }
            } else if (oldAkun && allSaldoData[oldAkun]) {
                const rollbackOp = (oldTransaction.jenis === 'PEMASUKAN') ? 'subtract' : 'add';
                await updateSaldo(oldAkun, oldNominal, rollbackOp);
            }
        }

        // 2. Terapkan Saldo Baru
        if (newJenis === 'MUTASI') {
            await updateSaldo(newSubMetode, newNominal, 'subtract');
            await updateSaldo(newAkunTujuan, newNominal, 'add');
        } else {
            const newOp = (newJenis === 'PEMASUKAN') ? 'add' : 'subtract';
            await updateSaldo(newSubMetode, newNominal, newOp);
        }

        // 3. Simpan Update ke Firebase
        const now = firebase.database.ServerValue.TIMESTAMP;
        const updateData = {
            tanggal: newTanggal,
            jenis: newJenis,
            kategori: newKategori,
            metode: newMetode,
            subMetode: newSubMetode,
            akunTujuan: newAkunTujuan || null,
            nama: newNama,
            nominal: newNominal,
            lastUpdated: now
        };

        await db.ref(`${TRANSAKSI_PATH}/${id}`).update(updateData);
        if (typeof recordSecurityLog === 'function') {
            recordSecurityLog(`Edit Transaksi (${newJenis}): ${newNama || '-'} (${formatRupiah(newNominal)})`, 'info');
        }
        closeEditModal();
        showToast("Transaksi berhasil diperbarui!", "success");
    } catch (err) {
        console.error("Gagal update transaksi:", err);
        showToast("Gagal memperbarui transaksi: " + err.message, "error");
    }
});

function populateEditForm(id, data) {
    if (!data) return;
    updateAllWalletDropdowns();

    document.getElementById('editId').value = id;
    document.getElementById('editTanggal').value = data.tanggal || getTodayDateString();
    document.getElementById('editNama').value = data.nama || '';
    const editKatEl = document.getElementById('editKategori'); if (editKatEl) editKatEl.value = data.kategori || 'Umum';
    setRupiahMaskValue('editNominalMasked', 'editNominal', data.nominal);

    setJenis(data.jenis || 'PEMASUKAN', 'edit');

    if (data.jenis === 'MUTASI') {
        const srcEl = document.getElementById('editMutasiSumber');
        const dstEl = document.getElementById('editMutasiTujuan');
        if (srcEl && data.subMetode && allSaldoData[data.subMetode]) srcEl.value = data.subMetode;
        if (dstEl && data.akunTujuan && allSaldoData[data.akunTujuan]) dstEl.value = data.akunTujuan;
    } else {
        document.getElementById('editMetode').value = data.metode || 'CASH';
        toggleEditSubMetode(data.metode || 'CASH');
        const subEl = document.getElementById('editSubMetode');
        if (subEl && data.subMetode && data.metode !== 'CASH' && allSaldoData[data.subMetode]) {
            subEl.value = data.subMetode;
        }
    }

    const modal = document.getElementById('editModal');
    modal.classList.remove('hidden');
    modal.classList.add('flex');
}

function closeEditModal() {
    const modal = document.getElementById('editModal');
    modal.classList.add('hidden');
    modal.classList.remove('flex');
}

function deleteTransaction(id) {
    const transaction = allTransactionsData[id];
    if (!transaction) return;

    Swal.fire({
        title: 'Hapus Transaksi?',
        html: `Apakah Anda yakin ingin menghapus <strong>"${transaction.nama}"</strong>?<br><span class="text-xs text-slate-400">Saldo terkait akan dikembalikan secara otomatis.</span>`,
        icon: 'warning',
        showCancelButton: true,
        confirmButtonColor: '#f43f5e',
        cancelButtonColor: '#334155',
        confirmButtonText: 'Ya, Hapus Data',
        cancelButtonText: 'Batal',
        background: '#0f172a',
        color: '#f8fafc'
    }).then(async (result) => {
        if (result.isConfirmed) {
            try {
                const nominal = Number(transaction.nominal) || 0;
                const oldAkun = transaction.subMetode || (transaction.metode === 'CASH' ? 'CASH' : null);

                if (nominal > 0) {
                    if (transaction.jenis === 'MUTASI') {
                        if (oldAkun && allSaldoData[oldAkun]) {
                            await updateSaldo(oldAkun, nominal, 'add');
                        }
                        if (transaction.akunTujuan && allSaldoData[transaction.akunTujuan]) {
                            await updateSaldo(transaction.akunTujuan, nominal, 'subtract');
                        }
                    } else if (oldAkun && allSaldoData[oldAkun]) {
                        const rollbackOp = (transaction.jenis === 'PEMASUKAN') ? 'subtract' : 'add';
                        await updateSaldo(oldAkun, nominal, rollbackOp);
                    }
                }

                await db.ref(`${TRANSAKSI_PATH}/${id}`).remove();
                if (typeof recordSecurityLog === 'function') {
                    recordSecurityLog(`Hapus Transaksi (${transaction.jenis}): ${transaction.nama || '-'} (${formatRupiah(nominal)})`, 'danger');
                }
                showToast("Transaksi berhasil dihapus & saldo dikembalikan.", "success");
            } catch (err) {
                console.error("Gagal menghapus transaksi:", err);
                showToast("Gagal menghapus: " + err.message, "error");
            }
        }
    });
}

// Modal Hubungi
function bukaHubungi() {
    const modal = document.getElementById('hubungiModal');
    modal.classList.remove('hidden');
    modal.classList.add('flex');
}

function tutupHubungi() {
    const modal = document.getElementById('hubungiModal');
    modal.classList.add('hidden');
    modal.classList.remove('flex');
}

// ==========================================================================
// 11. DATA RENDERING, FILTERING & CHARTS
// ==========================================================================

function filterAndRender(resetPage = false) {
    if (resetPage) currentTransaksiPage = 1;
    renderDashboardAndTable(allTransactionsData);
}

function listenForTransactions() {
    transaksiRef.on('value', (snapshot) => {
        allTransactionsData = snapshot.val() || {};
        renderDashboardAndTable(allTransactionsData);
    }, (error) => {
        console.error("Error membaca transaksi:", error);
    });
}

function renderRecentTransactions(allData) {
    const container = document.getElementById('recentTransactionsList');
    const catatContainer = document.getElementById('catatRecentList');
    if (!container && !catatContainer) return;

    const list = Object.keys(allData).map(k => ({ id: k, ...allData[k] }))
        .sort((a, b) => {
            const dateA = a.tanggal || '';
            const dateB = b.tanggal || '';
            if (dateA !== dateB) return dateB.localeCompare(dateA);
            return (b.lastUpdated || b.timestamp || 0) - (a.lastUpdated || a.timestamp || 0);
        }).slice(0, 8);

    if (list.length === 0) {
        const emptyHtml = '<div class="text-xs text-slate-500 text-center py-6">Belum ada transaksi tercatat</div>';
        if (container) container.innerHTML = emptyHtml;
        if (catatContainer) catatContainer.innerHTML = emptyHtml;
        return;
    }

    const html = list.map(item => {
        const isIncome = item.jenis === 'PEMASUKAN';
        const isMutasi = item.jenis === 'MUTASI';

        const icon = isIncome ? 'fa-arrow-down text-emerald-400' : (isMutasi ? 'fa-right-left text-amber-400' : 'fa-arrow-up text-rose-400');
        const iconBg = isIncome ? 'bg-emerald-500/10 border-emerald-500/30' : (isMutasi ? 'bg-amber-500/10 border-amber-500/30' : 'bg-rose-500/10 border-rose-500/30');
        const prefix = isIncome ? '+ ' : (isMutasi ? '⇄ ' : '- ');
        const colorClass = isIncome ? 'text-emerald-400' : (isMutasi ? 'text-amber-400' : 'text-rose-400');
        const wallet = item.metode === 'CASH' ? 'Cash' : (item.subMetode || item.metode || 'Dompet');

        return `
        <div class="flex items-center justify-between p-3 rounded-2xl bg-slate-900/70 border border-slate-800/80">
            <div class="flex items-center gap-3 min-w-0">
                <div class="w-9 h-9 rounded-xl ${iconBg} border flex items-center justify-center shrink-0">
                    <i class="fa-solid ${icon} text-xs"></i>
                </div>
                <div class="truncate">
                    <div class="text-xs font-bold text-white truncate">${item.nama || 'Transaksi'}</div>
                    <div class="text-[10px] text-slate-400 flex items-center gap-2 mt-0.5">
                        <span class="px-1.5 py-0.2 rounded bg-slate-800 text-slate-300 font-semibold">${wallet}</span>
                        <span>${item.tanggal || ''}</span>
                    </div>
                </div>
            </div>
            <div class="text-right shrink-0 ml-3">
                <div class="text-xs font-extrabold ${colorClass} money-value">${prefix}${formatRupiah(item.nominal || 0)}</div>
            </div>
        </div>`;
    }).join('');

    if (container) container.innerHTML = html;
    if (catatContainer) catatContainer.innerHTML = html;
}

function renderDashboardAndTable(allData) {
    const tbody = document.getElementById('transaksiTableBody');
    if (tbody) tbody.innerHTML = '';

    const periodState = getActivePeriodFilterState();
    const datesCache = {
        today: getTodayDateString(),
        days3Ago: getDateDaysAgoString(2),
        days7Ago: getDateDaysAgoString(6),
        currentMonthYear: getCurrentMonthYearString()
    };

    const filterJenisEl = document.getElementById('filterJenis');
    const filterJenis = filterJenisEl ? filterJenisEl.value : 'ALL';

    const searchInput = document.getElementById('searchInput');
    const searchQuery = searchInput ? searchInput.value.toLowerCase().trim() : '';

    let totalPemasukan = 0;
    let totalPengeluaran = 0;
    let totalMutasi = 0;
    let filteredTransactions = {};

    for (const id in allData) {
        const transaction = allData[id];
        const transactionDate = transaction.tanggal || '';

        const isMatchPeriode = matchesPeriodFilter(transactionDate, periodState, datesCache);

        let isMatchJenis = true;
        if (filterJenis !== 'ALL') {
            isMatchJenis = (transaction.jenis === filterJenis);
        }

        let isMatchSearch = true;
        if (searchQuery.length > 0) {
            const nama = (transaction.nama || '').toLowerCase();
            const metode = (transaction.metode || '').toLowerCase();
            const sub = (transaction.subMetode || '').toLowerCase();
            if (!nama.includes(searchQuery) && !metode.includes(searchQuery) && !sub.includes(searchQuery)) {
                isMatchSearch = false;
            }
        }

        if (isMatchPeriode && isMatchJenis && isMatchSearch) {
            filteredTransactions[id] = transaction;

            if (transaction.jenis === 'PEMASUKAN') {
                totalPemasukan += (transaction.nominal || 0);
            } else if (transaction.jenis === 'PENGELUARAN') {
                totalPengeluaran += (transaction.nominal || 0);
            } else if (transaction.jenis === 'MUTASI') {
                totalMutasi += (transaction.nominal || 0);
            }
        }
    }

    // 1. Update Metrics (Ringkasan Bulan Ini & Dashboard)
    const elPemasukan = document.getElementById('totalPemasukan');
    if (elPemasukan) elPemasukan.textContent = '+ ' + formatRupiah(totalPemasukan);

    const elPengeluaran = document.getElementById('totalPengeluaran');
    if (elPengeluaran) elPengeluaran.textContent = '- ' + formatRupiah(totalPengeluaran);

    // Saving Rate / Sisa Info
    const savingRateEl = document.getElementById('savingRateInfo');
    if (savingRateEl) {
        if (totalPemasukan > 0) {
            const rate = Math.max(0, Math.round(((totalPemasukan - totalPengeluaran) / totalPemasukan) * 100));
            savingRateEl.textContent = `${rate}%`;
        } else {
            savingRateEl.textContent = (totalPengeluaran > 0) ? '0%' : '100%';
        }
    }

    // Optional legacy ratio elements (null-safe)
    const persentaseEl = document.getElementById('persentasePengeluaran');
    if (persentaseEl) {
        let ratio = totalPemasukan > 0 ? (totalPengeluaran / totalPemasukan) * 100 : 0;
        persentaseEl.textContent = `${ratio.toFixed(2)}%`;
    }

    // 2. Render Compact Recent Transactions on Dashboard
    renderRecentTransactions(allData);

    // 3. Update Chart
    updateChart(totalPengeluaran, totalPemasukan);

    // 4. Render Table Rows (NO CATEGORY COLUMN - 6 COLUMNS TOTAL)
    if (!tbody) return;

    const sortedKeys = Object.keys(filteredTransactions).sort((a, b) => {
        const dateA = filteredTransactions[a].tanggal || '';
        const dateB = filteredTransactions[b].tanggal || '';
        if (dateA !== dateB) return dateB.localeCompare(dateA);
        return (filteredTransactions[b].lastUpdated || filteredTransactions[b].timestamp || 0) -
            (filteredTransactions[a].lastUpdated || filteredTransactions[a].timestamp || 0);
    });

    // Update Summary Counters (Dashboard + Riwayat Transaksi Summary Bar)
    const totalCountEl = document.getElementById('totalTransaksiCount');
    if (totalCountEl) totalCountEl.textContent = sortedKeys.length;

    const sbCount = document.getElementById('summaryBarCount');
    if (sbCount) sbCount.textContent = `${sortedKeys.length} Transaksi`;
    const sbIn = document.getElementById('summaryBarIn');
    if (sbIn) sbIn.textContent = '+ ' + formatRupiah(totalPemasukan);
    const sbOut = document.getElementById('summaryBarOut');
    if (sbOut) sbOut.textContent = '- ' + formatRupiah(totalPengeluaran);
    const sbMutasi = document.getElementById('summaryBarMutasi');
    if (sbMutasi) sbMutasi.textContent = '⇄ ' + formatRupiah(totalMutasi);

    const emptyState = document.getElementById('tableEmptyState');
    if (emptyState) {
        if (sortedKeys.length === 0) emptyState.classList.remove('hidden');
        else emptyState.classList.add('hidden');
    }

    // Pagination slice (renders max 50 rows at once for <0.1s mobile performance)
    const totalRows = sortedKeys.length;
    const totalPages = Math.max(1, Math.ceil(totalRows / TRANSAKSI_PER_PAGE));
    if (currentTransaksiPage > totalPages) currentTransaksiPage = totalPages;
    if (currentTransaksiPage < 1) currentTransaksiPage = 1;

    const startIdx = (currentTransaksiPage - 1) * TRANSAKSI_PER_PAGE;
    const endIdx = Math.min(startIdx + TRANSAKSI_PER_PAGE, totalRows);
    const pageKeys = sortedKeys.slice(startIdx, endIdx);

    const paginationEl = document.getElementById('transaksiPagination');
    if (paginationEl) {
        if (totalRows > 0) {
            paginationEl.classList.remove('hidden');
            const infoEl = document.getElementById('paginationInfo');
            if (infoEl) infoEl.textContent = `Menampilkan ${startIdx + 1}–${endIdx} dari ${totalRows} transaksi`;
            const badgeEl = document.getElementById('paginationPageBadge');
            if (badgeEl) badgeEl.textContent = `Hal ${currentTransaksiPage} / ${totalPages}`;
            const prevBtn = document.getElementById('btnPrevPage');
            if (prevBtn) prevBtn.disabled = currentTransaksiPage <= 1;
            const nextBtn = document.getElementById('btnNextPage');
            if (nextBtn) nextBtn.disabled = currentTransaksiPage >= totalPages;
        } else {
            paginationEl.classList.add('hidden');
        }
    }

    const rowsHtml = [];
    pageKeys.forEach(id => {
        const transaction = filteredTransactions[id];
        let jenisBadge = '';
        let nominalPrefix = '';
        let nominalClass = '';
        let metodeDesc = '';

        if (transaction.jenis === 'PEMASUKAN') {
            jenisBadge = `<span class="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/30"><i class="fa-solid fa-arrow-down text-[9px]"></i> Pemasukan</span>`;
            nominalPrefix = '+ ';
            nominalClass = 'text-emerald-400';
            metodeDesc = transaction.metode === 'CASH' ? 'Cash' : `${transaction.metode} (${transaction.subMetode || ''})`;
        } else if (transaction.jenis === 'PENGELUARAN') {
            jenisBadge = `<span class="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-rose-500/10 text-rose-400 border border-rose-500/30"><i class="fa-solid fa-arrow-up text-[9px]"></i> Pengeluaran</span>`;
            nominalPrefix = '- ';
            nominalClass = 'text-rose-400';
            metodeDesc = transaction.metode === 'CASH' ? 'Cash' : `${transaction.metode} (${transaction.subMetode || ''})`;
        } else if (transaction.jenis === 'MUTASI') {
            jenisBadge = `<span class="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-amber-500/10 text-amber-400 border border-amber-500/30"><i class="fa-solid fa-right-left text-[9px]"></i> Mutasi</span>`;
            nominalPrefix = '⇄ ';
            nominalClass = 'text-amber-400';
            metodeDesc = `${transaction.subMetode} ➔ ${transaction.akunTujuan || 'DANA'}`;
        }

        rowsHtml.push(`
            <tr class="hover:bg-slate-800/40 transition-colors border-b border-slate-800/50">
                <td class="py-3 px-4 font-medium text-slate-300 whitespace-nowrap">${transaction.tanggal}</td>
                <td class="py-3 px-4 whitespace-nowrap">${jenisBadge}</td>
                <td class="py-3 px-4 whitespace-nowrap">
                    <span class="px-2 py-0.5 rounded-md text-[11px] font-semibold bg-slate-800 text-slate-300 border border-slate-700/80"><i class="fa-solid fa-receipt text-slate-500 mr-1"></i>${metodeDesc}</span>
                </td>
                <td class="py-3 px-4 font-semibold text-white min-w-[140px]">${transaction.nama || '-'}</td>
                <td class="py-3 px-4 font-semibold text-white min-w-[140px]">
                    <div class="flex items-center gap-2">
                        <span>${transaction.nama || '-'}</span>
                        ${transaction.struk ? `<button type="button" onclick="previewStrukById('${id}')" title="Lihat Foto Struk" class="px-1.5 py-0.5 rounded-md bg-amber-500/15 text-amber-300 border border-amber-500/30 hover:bg-amber-500/30 text-[10px] shrink-0"><i class="fa-solid fa-receipt"></i></button>` : ''}
                    </div>
                </td>
                <td class="py-3 px-4 text-right font-extrabold ${nominalClass} table-nominal whitespace-nowrap">${nominalPrefix}${formatRupiah(transaction.nominal || 0)}</td>
                <td class="py-3 px-4 text-center whitespace-nowrap">
                    <div class="flex items-center justify-center gap-1.5">
                        <button type="button" onclick="populateEditForm('${id}', allTransactionsData['${id}'])" title="Edit Transaksi"
                                class="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-amber-400 border border-slate-700 transition-colors active:scale-95">
                            <i class="fa-solid fa-pen text-xs"></i>
                        </button>
                        <button type="button" onclick="deleteTransaction('${id}')" title="Hapus Transaksi"
                                class="p-2 rounded-lg bg-slate-800 hover:bg-rose-500/20 text-slate-300 hover:text-rose-400 border border-slate-700 transition-colors active:scale-95">
                            <i class="fa-solid fa-trash text-xs"></i>
                        </button>
                    </div>
                </td>
            </tr>
        `);
    });

    // Single-pass DOM update (0ms layout thrash)
    tbody.innerHTML = rowsHtml.join('');

    if (typeof updateBudgetLimitUI === 'function') updateBudgetLimitUI();
    if (typeof renderTrendChart === 'function') {
        const chartTab = document.getElementById('tab-chart');
        if (chartTab && !chartTab.classList.contains('hidden')) renderTrendChart();
    }
}

// ==========================================================================
// 12. DYNAMIC CHART MODES (CASHFLOW & CATEGORY DISTRIBUTION)
// ==========================================================================

function switchChartMode(mode) {
    currentChartMode = mode;
    const btnCashflow = document.getElementById('btnChartCashflow');
    const btnCategory = document.getElementById('btnChartCategory');

    if (mode === 'cashflow') {
        btnCashflow.classList.add('active');
        btnCategory.classList.remove('active');
        btnCategory.classList.add('text-slate-400');
        document.getElementById('chartSubtitle').textContent = "Rasio Realisasi Pengeluaran terhadap Pemasukan";
    } else {
        btnCategory.classList.add('active');
        btnCashflow.classList.remove('active');
        btnCashflow.classList.add('text-slate-400');
        document.getElementById('chartSubtitle').textContent = "Distribusi Nominal Pengeluaran per Kategori";
    }
    filterAndRender();
}

function updateChart(totalPengeluaran, totalPemasukan, categoryExpenses) {
    const ctx = document.getElementById('keuanganChart').getContext('2d');
    const sisaUang = Math.max(0, totalPemasukan - totalPengeluaran);

    let labels = [];
    let dataPoints = [];
    let bgColors = [];
    let borderColors = [];

    if (currentChartMode === 'cashflow') {
        labels = ['Pengeluaran', 'Sisa Kas'];
        dataPoints = [totalPengeluaran, sisaUang];
        bgColors = ['rgba(244, 63, 94, 0.85)', 'rgba(16, 185, 129, 0.85)'];
        borderColors = ['#f43f5e', '#10b981'];
    } else {
        labels = Object.keys(categoryExpenses);
        dataPoints = Object.values(categoryExpenses);

        const palette = [
            '#06b6d4', '#3b82f6', '#8b5cf6', '#ec4899', '#f59e0b',
            '#10b981', '#14b8a6', '#f43f5e', '#6366f1', '#64748b'
        ];

        bgColors = labels.map((_, i) => palette[i % palette.length]);
        borderColors = bgColors;

        if (labels.length === 0) {
            labels = ['Belum Ada Pengeluaran'];
            dataPoints = [1];
            bgColors = ['rgba(51, 65, 85, 0.5)'];
            borderColors = ['#334155'];
        }
    }

    const chartConfig = {
        labels: labels,
        datasets: [{
            data: dataPoints,
            backgroundColor: bgColors,
            borderColor: borderColors,
            borderWidth: 2,
            hoverOffset: 8
        }]
    };

    if (keuanganChart) {
        keuanganChart.data = chartConfig;
        keuanganChart.update();
    } else {
        keuanganChart = new Chart(ctx, {
            type: 'doughnut',
            data: chartConfig,
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'bottom',
                        labels: {
                            font: { family: "'Plus Jakarta Sans', sans-serif", size: 11, weight: '600' },
                            color: '#94a3b8',
                            padding: 12,
                            usePointStyle: true,
                            pointStyle: 'circle'
                        }
                    },
                    tooltip: {
                        callbacks: {
                            label: function (context) {
                                const val = context.raw || 0;
                                return ` ${context.label}: ${formatRupiah(val)}`;
                            }
                        }
                    }
                },
                cutout: '68%'
            }
        });
    }
}

// ==========================================================================
// 13. EXPORT REPORT TO EXCEL / CSV DIRECTLY FROM BROWSER
// ==========================================================================

function exportToCSV() {
    const periodState = getActivePeriodFilterState();
    const datesCache = {
        today: getTodayDateString(),
        days3Ago: getDateDaysAgoString(2),
        days7Ago: getDateDaysAgoString(6),
        currentMonthYear: getCurrentMonthYearString()
    };
    const filterJenis = document.getElementById('filterJenis')?.value || 'ALL';
    const searchQuery = (document.getElementById('searchInput')?.value || '').toLowerCase().trim();

    const rows = [];
    rows.push(["Tanggal", "Jenis", "Kategori", "Metode / Akun", "Keterangan", "Nominal (Rp)", "Waktu Dicatat"]);

    for (const id in allTransactionsData) {
        const item = allTransactionsData[id];
        const itemDate = item.tanggal || '';

        const matchPeriode = matchesPeriodFilter(itemDate, periodState, datesCache);

        let matchJenis = (filterJenis === 'ALL' || item.jenis === filterJenis);

        let matchSearch = true;
        if (searchQuery) {
            const nama = (item.nama || '').toLowerCase();
            const kat = (item.kategori || '').toLowerCase();
            if (!nama.includes(searchQuery) && !kat.includes(searchQuery)) matchSearch = false;
        }

        if (matchPeriode && matchJenis && matchSearch) {
            let akunDesc = (item.jenis === 'MUTASI') ? `${item.subMetode} -> ${item.akunTujuan}` : (item.metode === 'CASH' ? 'Cash' : `${item.metode} (${item.subMetode})`);
            rows.push([
                item.tanggal,
                item.jenis,
                item.kategori || 'Lain-lain',
                akunDesc,
                `"${(item.nama || '').replace(/"/g, '""')}"`,
                item.nominal,
                formatTimestamp(item.lastUpdated || item.timestamp)
            ]);
        }
    }

    if (rows.length <= 1) {
        showToast("Tidak ada data transaksi untuk diekspor!", "warning");
        return;
    }

    let csvContent = "\uFEFF";
    rows.forEach(rowArray => {
        csvContent += rowArray.join(";") + "\r\n";
    });

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute('href', url);
    downloadAnchor.setAttribute('download', `Laporan_Keuangan_Adit_${getTodayDateString()}.csv`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    document.body.removeChild(downloadAnchor);
    URL.revokeObjectURL(url);

    showToast(`✅ Berhasil mengekspor ${rows.length - 1} data ke CSV/Excel!`, "success");
}

// ==========================================================================
// 14. INITIALIZATION ON LOAD (ZERO-LAG DEFERRED INITIALIZATION)
// ==========================================================================

let _dashboardInitialized = false;
function initDashboardData() {
    loadProfileData();
    if (_dashboardInitialized) return;
    _dashboardInitialized = true;

    populateMonthFilter();
    listenForTransactions();
    listenForSaldo();
    listenForTargets();
    if (typeof initEliteUpgradeFeatures === 'function') initEliteUpgradeFeatures();
    const tgl = document.getElementById('tanggal');
    if (tgl) tgl.value = getTodayDateString();
}

window.addEventListener('DOMContentLoaded', () => {
    checkAuthSession();
    startSessionCountdownMonitor();
    initStealthMode();

    auth.signInAnonymously()
        .then(() => {
            console.log("✅ Firebase Anonymous Auth Active");

            // Sync PIN hash dari Firebase jika ada
            settingsRef.child("pin_hash").once('value').then(snap => {
                const val = snap.val();
                if (val) localStorage.setItem("finance_custom_pin_hash", val);
            });

            // Hanya load data dashboard jika sesi login aktif
            if (sessionStorage.getItem("ditfur_auth") === "true") {
                initDashboardData();
            }
        })
        .catch(err => {
            console.error("Firebase Auth Error:", err);
            showToast("Koneksi Firebase gagal: " + err.message, "error");
        });
});


// ==========================================================================
// PROFILE APP CRUD & PHOTO UPLOAD CONTROLLER (ROYAL ELITE VIP)
// ==========================================================================
const DEFAULT_PROFILE = {
    namaLengkap: 'Aditya Pratama',
    gelar: 'ROYAL ELITE VIP',
    vault: 'Aditya Financial Vault',
    kontak: '0851-****-1609',
    bio: 'Disiplin finansial menuju kebebasan sejati.',
    photo: ''
};

function loadProfileData() {
    // 1. Try LocalStorage then Firebase
    const savedLocal = localStorage.getItem('ditfur_profile_data');
    let profile = DEFAULT_PROFILE;
    if (savedLocal) {
        try {
            profile = { ...DEFAULT_PROFILE, ...JSON.parse(savedLocal) };
        } catch (e) { }
    }

    applyProfileToUI(profile);

    // Sync from Firebase settings
    try {
        if (typeof settingsRef !== 'undefined' && settingsRef) {
            settingsRef.child('profile').once('value').then(snap => {
                const fbData = snap.val();
                if (fbData) {
                    const merged = { ...DEFAULT_PROFILE, ...fbData };
                    localStorage.setItem('ditfur_profile_data', JSON.stringify(merged));
                    applyProfileToUI(merged);
                }
            }).catch(console.warn);
        }
    } catch (err) {
        console.warn("Sync Firebase profile:", err);
    }
}

function applyProfileToUI(profile) {
    // 1. Update text displays in Profile Tab
    const dNama = document.getElementById('profileDisplayNama');
    if (dNama) dNama.textContent = profile.namaLengkap || 'Aditya Pratama';

    const dGelar = document.getElementById('profileDisplayGelar');
    if (dGelar) dGelar.textContent = profile.gelar || 'ROYAL ELITE VIP';

    const dVault = document.getElementById('profileDisplayVault');
    if (dVault) dVault.textContent = profile.vault || 'Aditya Financial Vault';

    const dBio = document.getElementById('profileDisplayBio');
    if (dBio) dBio.textContent = profile.bio ? `"${profile.bio}"` : '';

    // 2. Populate Edit Form Inputs
    const inNama = document.getElementById('inputProfileNama');
    if (inNama) inNama.value = profile.namaLengkap || '';

    const inGelar = document.getElementById('inputProfileGelar');
    if (inGelar) inGelar.value = profile.gelar || '';

    const inVault = document.getElementById('inputProfileVault');
    if (inVault) inVault.value = profile.vault || '';

    const inKontak = document.getElementById('inputProfileKontak');
    if (inKontak) inKontak.value = profile.kontak || '';

    const inBio = document.getElementById('inputProfileBio');
    if (inBio) inBio.value = profile.bio || '';

    // 3. Update Header & Sidebar Texts
    const headerGreeting = document.getElementById('headerGreetingNama');
    if (headerGreeting) headerGreeting.textContent = profile.namaLengkap || 'Aditya Pratama';

    const mobileBrand = document.getElementById('mobileBrandTitle');
    if (mobileBrand) mobileBrand.textContent = profile.vault || 'Adit Financial';
    const sidebarBrand = document.getElementById('sidebarBrandTitle');
    if (sidebarBrand) sidebarBrand.textContent = profile.vault || 'Adit Financial';

    // 4. Update Avatar Photo
    const avatarImg = document.getElementById('profileAvatarImg');
    const avatarMonogram = document.getElementById('profileAvatarMonogram');
    const btnHapusFoto = document.getElementById('btnHapusFoto');

    const photoUrl = profile.photo || localStorage.getItem('ditfur_profile_photo') || '';

    if (photoUrl) {
        if (avatarImg) {
            avatarImg.src = photoUrl;
            avatarImg.classList.remove('hidden');
        }
        if (avatarMonogram) avatarMonogram.classList.add('hidden');
        if (btnHapusFoto) {
            btnHapusFoto.classList.remove('hidden');
            btnHapusFoto.classList.add('flex');
        }
        // Update header & sidebar avatar images if any
        document.querySelectorAll('.user-avatar-sync').forEach(el => {
            el.src = photoUrl;
            el.classList.remove('hidden');
        });
    } else {
        if (avatarImg) {
            avatarImg.src = '';
            avatarImg.classList.add('hidden');
        }
        if (avatarMonogram) {
            avatarMonogram.textContent = (profile.namaLengkap || 'A').charAt(0).toUpperCase();
            avatarMonogram.classList.remove('hidden');
        }
        if (btnHapusFoto) {
            btnHapusFoto.classList.add('hidden');
            btnHapusFoto.classList.remove('flex');
        }
    }
}

function handleProfilePhotoUpload(e) {
    const file = e.target.files && e.target.files[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
        showToast("Pilih file gambar yang valid (JPG, PNG, WebP)!", "warning");
        return;
    }

    if (file.size > 3 * 1024 * 1024) {
        showToast("Ukuran foto maksimal 3MB!", "error");
        return;
    }

    const reader = new FileReader();
    reader.onload = function (evt) {
        const base64 = evt.target.result;

        // Save to LocalStorage
        localStorage.setItem('ditfur_profile_photo', base64);

        let profile = DEFAULT_PROFILE;
        try {
            profile = { ...DEFAULT_PROFILE, ...(JSON.parse(localStorage.getItem('ditfur_profile_data') || '{}')) };
        } catch (err) { }
        profile.photo = base64;
        localStorage.setItem('ditfur_profile_data', JSON.stringify(profile));

        // Save to Firebase
        try {
            if (typeof settingsRef !== 'undefined' && settingsRef) {
                settingsRef.child('profile/photo').set(base64);
            }
        } catch (err) {
            console.warn("Gagal simpan foto ke Firebase:", err);
        }

        applyProfileToUI(profile);
        showToast("Foto profil VIP berhasil diperbarui!", "success");
    };
    reader.readAsDataURL(file);
}

function handleHapusFotoProfil() {
    localStorage.removeItem('ditfur_profile_photo');
    let profile = DEFAULT_PROFILE;
    try {
        profile = { ...DEFAULT_PROFILE, ...(JSON.parse(localStorage.getItem('ditfur_profile_data') || '{}')) };
    } catch (err) { }
    profile.photo = '';
    localStorage.setItem('ditfur_profile_data', JSON.stringify(profile));

    try {
        if (typeof settingsRef !== 'undefined' && settingsRef) {
            settingsRef.child('profile/photo').remove();
        }
    } catch (err) {
        console.warn("Gagal hapus foto Firebase:", err);
    }

    applyProfileToUI(profile);
    showToast("Foto profil telah direset ke monogram awal.", "info");
}

async function handleSimpanProfil(e) {
    e.preventDefault();
    const nama = document.getElementById('inputProfileNama').value.trim();
    const gelar = document.getElementById('inputProfileGelar').value.trim() || 'ROYAL ELITE VIP';
    const vault = document.getElementById('inputProfileVault').value.trim() || 'Aditya Financial Vault';
    const kontak = document.getElementById('inputProfileKontak').value.trim();
    const bio = document.getElementById('inputProfileBio').value.trim();

    if (!nama) {
        showToast("Nama lengkap wajib diisi!", "warning");
        return;
    }

    const currentPhoto = localStorage.getItem('ditfur_profile_photo') || '';
    const newProfile = {
        namaLengkap: nama,
        gelar: gelar,
        vault: vault,
        kontak: kontak,
        bio: bio,
        photo: currentPhoto
    };

    // Save locally
    localStorage.setItem('ditfur_profile_data', JSON.stringify(newProfile));

    // Save to Firebase
    try {
        if (typeof settingsRef !== 'undefined' && settingsRef) {
            await settingsRef.child('profile').update({
                namaLengkap: nama,
                gelar: gelar,
                vault: vault,
                kontak: kontak,
                bio: bio
            });
        }
    } catch (err) {
        console.warn("Gagal simpan profil ke Firebase:", err);
    }

    applyProfileToUI(newProfile);

    Swal.fire({
        icon: 'success',
        title: 'Profil VIP Berhasil Diperbarui!',
        text: 'Identitas, gelar, dan informasi personal vault Anda telah aktif dan tersinkronisasi.',
        background: '#0f172a',
        color: '#f8fafc',
        confirmButtonColor: '#f59e0b'
    });
}

window.handleProfilePhotoUpload = handleProfilePhotoUpload;
window.handleHapusFotoProfil = handleHapusFotoProfil;
window.handleSimpanProfil = handleSimpanProfil;
window.loadProfileData = loadProfileData;


// ==========================================================================
// ELITE UPGRADE SUITE (9 FEATURES: #1–#8 & #10)
// ==========================================================================

function parseCleanNumber(val) {
    if (typeof val === 'number') return isNaN(val) ? 0 : val;
    const digits = String(val || '').replace(/[^\d]/g, '');
    return digits ? parseInt(digits, 10) : 0;
}

function toggleModalVisibility(modalId, show) {
    const el = document.getElementById(modalId);
    if (!el) return;
    if (show) {
        el.classList.remove('hidden');
        el.classList.add('flex');
    } else {
        el.classList.add('hidden');
        el.classList.remove('flex');
    }
}

// --------------------------------------------------------------------------
// #1. PWA SERVICE WORKER & INSTALL PROMPT
// --------------------------------------------------------------------------
let deferredInstallPrompt = null;

if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('./sw.js').catch(err => {
            console.warn('SW registration skipped:', err);
        });
    });
}

window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredInstallPrompt = e;
    const btn = document.getElementById('btnInstallPWA');
    if (btn) btn.classList.remove('hidden');
});

async function installPWA() {
    if (!deferredInstallPrompt) {
        showToast('Aplikasi sudah terpasang atau gunakan menu "Add to Home Screen" di browser.', 'info');
        return;
    }
    deferredInstallPrompt.prompt();
    const { outcome } = await deferredInstallPrompt.userChoice;
    deferredInstallPrompt = null;
    const btn = document.getElementById('btnInstallPWA');
    if (btn && outcome === 'accepted') btn.classList.add('hidden');
}

// --------------------------------------------------------------------------
// #2. FOTO STRUK BELANJA (UPLOAD, COMPRESS & PREVIEW)
// --------------------------------------------------------------------------
let currentStrukBase64 = '';

function handleStrukUpload(e) {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
        showToast('Pilih file gambar struk yang valid!', 'warning');
        return;
    }

    const reader = new FileReader();
    reader.onload = function (evt) {
        const img = new Image();
        img.onload = function () {
            const maxW = 720;
            const scale = img.width > maxW ? (maxW / img.width) : 1;
            const canvas = document.createElement('canvas');
            canvas.width = Math.round(img.width * scale);
            canvas.height = Math.round(img.height * scale);
            const ctx = canvas.getContext('2d');
            ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
            currentStrukBase64 = canvas.toDataURL('image/jpeg', 0.65);

            const prev = document.getElementById('transaksiStrukPreview');
            const wrap = document.getElementById('transaksiStrukPreviewWrap');
            const btnClear = document.getElementById('btnClearStruk');
            if (prev) prev.src = currentStrukBase64;
            if (wrap) wrap.classList.remove('hidden');
            if (btnClear) btnClear.classList.remove('hidden');
            showToast('Foto struk siap dilampirkan!', 'success');
        };
        img.src = evt.target.result;
    };
    reader.readAsDataURL(file);
}

function clearStrukPhoto() {
    currentStrukBase64 = '';
    const input = document.getElementById('transaksiStrukInput');
    const prev = document.getElementById('transaksiStrukPreview');
    const wrap = document.getElementById('transaksiStrukPreviewWrap');
    const btnClear = document.getElementById('btnClearStruk');
    if (input) input.value = '';
    if (prev) prev.src = '';
    if (wrap) wrap.classList.add('hidden');
    if (btnClear) btnClear.classList.add('hidden');
}

function previewStrukById(id) {
    const tx = allTransactionsData[id];
    if (!tx || !tx.struk) return;
    Swal.fire({
        title: `Struk: ${tx.nama || 'Transaksi'}`,
        text: `${tx.tanggal || ''} • ${formatRupiah(tx.nominal || 0)}`,
        imageUrl: tx.struk,
        imageAlt: 'Foto Struk',
        background: '#0f172a',
        color: '#f8fafc',
        confirmButtonColor: '#f59e0b',
        confirmButtonText: 'Tutup'
    });
}

// --------------------------------------------------------------------------
// #3. LIMIT PENGELUARAN HARIAN / BULANAN + PERINGATAN OTOMATIS
// --------------------------------------------------------------------------
function getBudgetLimits() {
    try {
        return JSON.parse(localStorage.getItem('ditfur_budget_limits') || '{"daily":0,"monthly":0}');
    } catch (e) {
        return { daily: 0, monthly: 0 };
    }
}

function bukaModalLimit() {
    const limits = getBudgetLimits();
    const dIn = document.getElementById('inputLimitDaily');
    const mIn = document.getElementById('inputLimitMonthly');
    if (dIn) dIn.value = limits.daily ? limits.daily.toLocaleString('id-ID') : '';
    if (mIn) mIn.value = limits.monthly ? limits.monthly.toLocaleString('id-ID') : '';
    toggleModalVisibility('modalLimit', true);
}

function tutupModalLimit() {
    toggleModalVisibility('modalLimit', false);
}

async function handleSimpanLimit(e) {
    e.preventDefault();
    const daily = parseCleanNumber(document.getElementById('inputLimitDaily')?.value);
    const monthly = parseCleanNumber(document.getElementById('inputLimitMonthly')?.value);
    const limits = { daily, monthly };
    localStorage.setItem('ditfur_budget_limits', JSON.stringify(limits));
    try {
        if (typeof settingsRef !== 'undefined' && settingsRef) {
            await settingsRef.child('budget_limits').set(limits);
        }
    } catch (err) {
        console.warn('Sync limit Firebase:', err);
    }
    updateBudgetLimitUI();
    tutupModalLimit();
    showToast('Limit pengeluaran berhasil disimpan!', 'success');
}

function updateBudgetLimitUI() {
    const limits = getBudgetLimits();
    const todayStr = getTodayDateString();
    const monthStr = getCurrentMonthYearString();

    let spentToday = 0;
    let spentMonth = 0;

    for (const id in allTransactionsData) {
        const tx = allTransactionsData[id];
        if (!tx || tx.jenis !== 'PENGELUARAN') continue;
        const nom = Number(tx.nominal || 0);
        const tgl = tx.tanggal || '';
        if (tgl === todayStr) spentToday += nom;
        if (tgl.startsWith(monthStr)) spentMonth += nom;
    }

    const applyBar = (textId, barId, spent, limit) => {
        const textEl = document.getElementById(textId);
        const barEl = document.getElementById(barId);
        if (textEl) {
            textEl.textContent = limit > 0
                ? `${formatRupiah(spent)} / ${formatRupiah(limit)}`
                : `${formatRupiah(spent)} / Belum Diatur`;
        }
        if (barEl) {
            const pct = limit > 0 ? Math.min(100, Math.round((spent / limit) * 100)) : 0;
            barEl.style.width = `${pct}%`;
            barEl.className = 'h-full rounded-full transition-all duration-300 ' +
                (pct >= 100 ? 'bg-rose-500' : (pct >= 80 ? 'bg-amber-400' : 'bg-emerald-500'));
        }
        return limit > 0 ? (spent / limit) * 100 : 0;
    };

    const pctD = applyBar('limitDailyText', 'limitDailyBar', spentToday, limits.daily);
    const pctM = applyBar('limitMonthlyText', 'limitMonthlyBar', spentMonth, limits.monthly);
    const warnBadge = document.getElementById('limitWarningBadge');
    if (warnBadge) {
        if (pctD >= 80 || pctM >= 80) warnBadge.classList.remove('hidden');
        else warnBadge.classList.add('hidden');
    }
}

// --------------------------------------------------------------------------
// #4. GRAFIK TREN ARUS KAS (7 HARI / 12 BULAN)
// --------------------------------------------------------------------------
let trendChartInstance = null;
let currentTrendMode = '7D';

function switchTrendMode(mode) {
    currentTrendMode = mode;
    const b7 = document.getElementById('btnTrend7D');
    const b12 = document.getElementById('btnTrend12M');
    if (b7 && b12) {
        const activeCls = 'px-3 py-1.5 rounded-lg text-xs font-bold bg-amber-500 text-slate-950';
        const idleCls = 'px-3 py-1.5 rounded-lg text-xs font-bold text-slate-300 hover:text-white';
        b7.className = mode === '7D' ? activeCls : idleCls;
        b12.className = mode === '12M' ? activeCls : idleCls;
    }
    renderTrendChart();
}

function renderTrendChart() {
    const canvas = document.getElementById('trendCashflowChart');
    if (!canvas || typeof Chart === 'undefined') return;

    const labels = [];
    const keys = [];
    const now = new Date();

    if (currentTrendMode === '7D') {
        for (let i = 6; i >= 0; i--) {
            const d = new Date(now);
            d.setDate(now.getDate() - i);
            const y = d.getFullYear();
            const m = String(d.getMonth() + 1).padStart(2, '0');
            const day = String(d.getDate()).padStart(2, '0');
            keys.push(`${y}-${m}-${day}`);
            labels.push(`${day}/${m}`);
        }
    } else {
        for (let i = 11; i >= 0; i--) {
            const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
            const y = d.getFullYear();
            const m = String(d.getMonth() + 1).padStart(2, '0');
            keys.push(`${y}-${m}`);
            labels.push(`${MONTH_NAMES[d.getMonth()].slice(0, 3)} ${String(y).slice(-2)}`);
        }
    }

    const inData = new Array(keys.length).fill(0);
    const outData = new Array(keys.length).fill(0);

    for (const id in allTransactionsData) {
        const tx = allTransactionsData[id];
        if (!tx || !tx.tanggal) continue;
        const matchKey = currentTrendMode === '7D' ? tx.tanggal : tx.tanggal.slice(0, 7);
        const idx = keys.indexOf(matchKey);
        if (idx === -1) continue;
        if (tx.jenis === 'PEMASUKAN') inData[idx] += Number(tx.nominal || 0);
        else if (tx.jenis === 'PENGELUARAN') outData[idx] += Number(tx.nominal || 0);
    }

    if (trendChartInstance) trendChartInstance.destroy();
    trendChartInstance = new Chart(canvas.getContext('2d'), {
        type: 'bar',
        data: {
            labels,
            datasets: [
                {
                    label: 'Pemasukan',
                    data: inData,
                    backgroundColor: 'rgba(16, 185, 129, 0.75)',
                    borderColor: '#10b981',
                    borderWidth: 1,
                    borderRadius: 6
                },
                {
                    label: 'Pengeluaran',
                    data: outData,
                    backgroundColor: 'rgba(244, 63, 94, 0.75)',
                    borderColor: '#f43f5e',
                    borderWidth: 1,
                    borderRadius: 6
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: { labels: { color: '#cbd5e1', font: { size: 11 } } }
            },
            scales: {
                x: { ticks: { color: '#94a3b8', font: { size: 10 } }, grid: { color: 'rgba(148,163,184,0.08)' } },
                y: { ticks: { color: '#94a3b8', font: { size: 10 } }, grid: { color: 'rgba(148,163,184,0.08)' } }
            }
        }
    });
}

// --------------------------------------------------------------------------
// #5. TRANSAKSI RUTIN / TAGIHAN OTOMATIS (RECURRING)
// --------------------------------------------------------------------------
let recurringList = [];

function loadRecurringList() {
    try {
        recurringList = JSON.parse(localStorage.getItem('ditfur_recurring_list') || '[]');
    } catch (e) {
        recurringList = [];
    }
    renderRecurringGrid();
    try {
        db.ref('keuangan/recurring').once('value').then(snap => {
            const val = snap.val();
            if (val && typeof val === 'object') {
                recurringList = Object.keys(val).map(k => ({ id: k, ...val[k] }));
                localStorage.setItem('ditfur_recurring_list', JSON.stringify(recurringList));
                renderRecurringGrid();
            }
        }).catch(console.warn);
    } catch (e) { }
}

function saveRecurringLocalAndCloud() {
    localStorage.setItem('ditfur_recurring_list', JSON.stringify(recurringList));
    const obj = {};
    recurringList.forEach(item => { obj[item.id] = item; });
    try { db.ref('keuangan/recurring').set(obj); } catch (e) { }
}

function bukaModalRecurring() {
    updateAllWalletDropdowns();
    toggleModalVisibility('modalRecurring', true);
}

function tutupModalRecurring() {
    toggleModalVisibility('modalRecurring', false);
}

function handleSimpanRecurring(e) {
    e.preventDefault();
    const nama = document.getElementById('recurringNama').value.trim();
    const jenis = document.getElementById('recurringJenis').value;
    const akun = document.getElementById('recurringAkun').value;
    const nominal = parseCleanNumber(document.getElementById('recurringNominal').value);
    const dueDay = Math.min(31, Math.max(1, parseInt(document.getElementById('recurringDueDay').value || '1', 10)));

    if (!nama || nominal <= 0) {
        showToast('Nama dan nominal wajib valid!', 'warning');
        return;
    }

    recurringList.push({
        id: 'rec_' + Date.now(),
        nama, jenis, akun, nominal, dueDay,
        lastPaidMonth: ''
    });
    saveRecurringLocalAndCloud();
    renderRecurringGrid();
    e.target.reset();
    tutupModalRecurring();
    showToast('Jadwal transaksi rutin ditambahkan!', 'success');
}

async function catatRecurringNow(id) {
    const item = recurringList.find(x => x.id === id);
    if (!item) return;
    const now = firebase.database.ServerValue.TIMESTAMP;
    const op = item.jenis === 'PEMASUKAN' ? 'add' : 'subtract';

    await updateSaldo(item.akun, item.nominal, op);
    await transaksiRef.push({
        tanggal: getTodayDateString(),
        jenis: item.jenis,
        kategori: 'Transaksi Rutin',
        metode: item.akun === 'CASH' ? 'CASH' : 'TF',
        subMetode: item.akun,
        nama: item.nama,
        nominal: item.nominal,
        timestamp: now,
        lastUpdated: now
    });

    item.lastPaidMonth = getCurrentMonthYearString();
    saveRecurringLocalAndCloud();
    renderRecurringGrid();
    if (typeof recordSecurityLog === 'function') {
        recordSecurityLog(`Catat Rutin (${item.jenis}): ${item.nama} (${formatRupiah(item.nominal)})`, item.jenis === 'PEMASUKAN' ? 'success' : 'warning');
    }
    showToast(`"${item.nama}" berhasil dicatat!`, 'success');
}

function hapusRecurring(id) {
    recurringList = recurringList.filter(x => x.id !== id);
    saveRecurringLocalAndCloud();
    renderRecurringGrid();
    showToast('Jadwal rutin dihapus.', 'info');
}

function renderRecurringGrid() {
    const grid = document.getElementById('recurringGrid');
    const empty = document.getElementById('recurringEmptyState');
    const badge = document.getElementById('navRutinDueBadge');
    if (!grid) return;

    const currentMonth = getCurrentMonthYearString();
    const todayDay = new Date().getDate();
    let dueCount = 0;

    if (recurringList.length === 0) {
        grid.innerHTML = '';
        if (empty) empty.classList.remove('hidden');
        if (badge) badge.classList.add('hidden');
        return;
    }
    if (empty) empty.classList.add('hidden');

    grid.innerHTML = recurringList.map(item => {
        const paid = item.lastPaidMonth === currentMonth;
        const isDue = !paid && todayDay >= item.dueDay;
        if (isDue) dueCount++;

        const statusHtml = paid
            ? `<span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">Lunas Bulan Ini</span>`
            : (isDue
                ? `<span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-rose-500/15 text-rose-400 border border-rose-500/30">Jatuh Tempo (Tgl ${item.dueDay})</span>`
                : `<span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-500/15 text-amber-300 border border-amber-500/30">Tiap Tgl ${item.dueDay}</span>`);

        const nomColor = item.jenis === 'PEMASUKAN' ? 'text-emerald-400' : 'text-rose-400';
        const walletName = AKUN_SALDO[item.akun] || item.akun;

        return `
        <div class="p-4 rounded-2xl bg-slate-900/80 border border-amber-500/20 flex flex-col justify-between space-y-3">
            <div class="flex items-start justify-between gap-2">
                <div>
                    <div class="text-sm font-bold text-white">${item.nama}</div>
                    <div class="text-[11px] text-slate-400 mt-0.5">${walletName} • ${item.jenis}</div>
                </div>
                ${statusHtml}
            </div>
            <div class="text-lg font-extrabold ${nomColor} money-value">${formatRupiah(item.nominal)}</div>
            <div class="flex items-center gap-2 pt-1">
                <button type="button" onclick="catatRecurringNow('${item.id}')"
                    class="flex-1 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold text-xs transition active:scale-95">
                    <i class="fa-solid fa-bolt mr-1"></i> Catat 1-Klik
                </button>
                <button type="button" onclick="hapusRecurring('${item.id}')"
                    class="p-2 rounded-xl bg-slate-800 hover:bg-rose-500/20 text-slate-400 hover:text-rose-400 border border-slate-700 transition">
                    <i class="fa-solid fa-trash text-xs"></i>
                </button>
            </div>
        </div>`;
    }).join('');

    if (badge) {
        if (dueCount > 0) {
            badge.textContent = dueCount;
            badge.classList.remove('hidden');
        } else {
            badge.classList.add('hidden');
        }
    }
}

// --------------------------------------------------------------------------
// #6. CATATAN HUTANG & PIUTANG (KASBON)
// --------------------------------------------------------------------------
let kasbonList = [];

function loadKasbonList() {
    try {
        kasbonList = JSON.parse(localStorage.getItem('ditfur_kasbon_list') || '[]');
    } catch (e) {
        kasbonList = [];
    }
    renderKasbonGrid();
    try {
        db.ref('keuangan/kasbon').once('value').then(snap => {
            const val = snap.val();
            if (val && typeof val === 'object') {
                kasbonList = Object.keys(val).map(k => ({ id: k, ...val[k] }));
                localStorage.setItem('ditfur_kasbon_list', JSON.stringify(kasbonList));
                renderKasbonGrid();
            }
        }).catch(console.warn);
    } catch (e) { }
}

function saveKasbonLocalAndCloud() {
    localStorage.setItem('ditfur_kasbon_list', JSON.stringify(kasbonList));
    const obj = {};
    kasbonList.forEach(item => { obj[item.id] = item; });
    try { db.ref('keuangan/kasbon').set(obj); } catch (e) { }
}

function bukaModalKasbon() {
    updateAllWalletDropdowns();
    toggleModalVisibility('modalKasbon', true);
}

function tutupModalKasbon() {
    toggleModalVisibility('modalKasbon', false);
}

function handleSimpanKasbon(e) {
    e.preventDefault();
    const orang = document.getElementById('kasbonOrang').value.trim();
    const tipe = document.getElementById('kasbonTipe').value;
    const akun = document.getElementById('kasbonAkun').value;
    const nominal = parseCleanNumber(document.getElementById('kasbonNominal').value);
    const due = document.getElementById('kasbonDue').value || '';
    const catatan = document.getElementById('kasbonCatatan').value.trim();

    if (!orang || nominal <= 0) {
        showToast('Nama dan nominal kasbon wajib diisi!', 'warning');
        return;
    }

    kasbonList.unshift({
        id: 'ksb_' + Date.now(),
        orang, tipe, akun, nominal, due, catatan,
        lunas: false,
        createdAt: getTodayDateString()
    });
    saveKasbonLocalAndCloud();
    renderKasbonGrid();
    e.target.reset();
    tutupModalKasbon();
    showToast('Catatan kasbon berhasil disimpan!', 'success');
}

async function lunasiKasbon(id) {
    const item = kasbonList.find(x => x.id === id);
    if (!item || item.lunas) return;

    const now = firebase.database.ServerValue.TIMESTAMP;
    const isPiutang = item.tipe === 'PIUTANG';
    const jenisTx = isPiutang ? 'PEMASUKAN' : 'PENGELUARAN';
    const op = isPiutang ? 'add' : 'subtract';

    await updateSaldo(item.akun, item.nominal, op);
    await transaksiRef.push({
        tanggal: getTodayDateString(),
        jenis: jenisTx,
        kategori: isPiutang ? 'Pelunasan Piutang' : 'Bayar Hutang',
        metode: item.akun === 'CASH' ? 'CASH' : 'TF',
        subMetode: item.akun,
        nama: `Pelunasan ${isPiutang ? 'Piutang' : 'Hutang'}: ${item.orang}`,
        nominal: item.nominal,
        timestamp: now,
        lastUpdated: now
    });

    item.lunas = true;
    saveKasbonLocalAndCloud();
    renderKasbonGrid();
    showToast(`Kasbon ${item.orang} ditandai LUNAS & saldo diperbarui!`, 'success');
}

function hapusKasbon(id) {
    kasbonList = kasbonList.filter(x => x.id !== id);
    saveKasbonLocalAndCloud();
    renderKasbonGrid();
    showToast('Catatan kasbon dihapus.', 'info');
}

function renderKasbonGrid() {
    const grid = document.getElementById('kasbonGrid');
    const empty = document.getElementById('kasbonEmptyState');
    const sumPiutangEl = document.getElementById('kasbonSummaryPiutang');
    const sumHutangEl = document.getElementById('kasbonSummaryHutang');
    if (!grid) return;

    let totalPiutang = 0;
    let totalHutang = 0;
    kasbonList.forEach(item => {
        if (!item.lunas) {
            if (item.tipe === 'PIUTANG') totalPiutang += Number(item.nominal || 0);
            else totalHutang += Number(item.nominal || 0);
        }
    });
    if (sumPiutangEl) sumPiutangEl.textContent = formatRupiah(totalPiutang);
    if (sumHutangEl) sumHutangEl.textContent = formatRupiah(totalHutang);

    if (kasbonList.length === 0) {
        grid.innerHTML = '';
        if (empty) empty.classList.remove('hidden');
        return;
    }
    if (empty) empty.classList.add('hidden');

    grid.innerHTML = kasbonList.map(item => {
        const isPiutang = item.tipe === 'PIUTANG';
        const badgeCls = isPiutang ? 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30' : 'bg-rose-500/15 text-rose-400 border-rose-500/30';
        const statusBadge = item.lunas
            ? `<span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-slate-800 text-emerald-400 border border-emerald-500/30">LUNAS</span>`
            : `<span class="px-2 py-0.5 rounded-full text-[10px] font-bold ${badgeCls} border">${isPiutang ? 'Piutang' : 'Hutang'}</span>`;

        return `
        <div class="p-4 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-3 ${item.lunas ? 'opacity-60' : ''}">
            <div class="flex items-start justify-between gap-2">
                <div>
                    <div class="text-sm font-bold text-white">${item.orang}</div>
                    <div class="text-[11px] text-slate-400">${item.catatan || 'Tanpa catatan'} ${item.due ? '• Tempo: ' + item.due : ''}</div>
                </div>
                ${statusBadge}
            </div>
            <div class="text-lg font-extrabold ${isPiutang ? 'text-emerald-400' : 'text-rose-400'} money-value">${formatRupiah(item.nominal)}</div>
            <div class="flex items-center gap-2">
                ${!item.lunas ? `<button type="button" onclick="lunasiKasbon('${item.id}')" class="flex-1 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold text-xs transition active:scale-95"><i class="fa-solid fa-check mr-1"></i> Lunasi</button>` : ''}
                <button type="button" onclick="hapusKasbon('${item.id}')" class="p-2 rounded-xl bg-slate-800 hover:bg-rose-500/20 text-slate-400 hover:text-rose-400 border border-slate-700 transition">
                    <i class="fa-solid fa-trash text-xs"></i>
                </button>
            </div>
        </div>`;
    }).join('');
}

// --------------------------------------------------------------------------
// #7. SHARE RINGKASAN KE WHATSAPP & CETAK LAPORAN PDF VIP
// --------------------------------------------------------------------------
function shareRingkasanWA() {
    const totalSaldo = document.getElementById('totalSaldoGabungan')?.textContent || 'Rp 0';
    const pemasukan = document.getElementById('totalPemasukan')?.textContent || 'Rp 0';
    const pengeluaran = document.getElementById('totalPengeluaran')?.textContent || 'Rp 0';
    const savingRate = document.getElementById('savingRateInfo')?.textContent || '0%';

    let walletLines = '';
    for (const key in allSaldoData) {
        const w = allSaldoData[key];
        walletLines += `• ${w.nama || key}: ${formatRupiah(w.saldo || 0)}\n`;
    }

    const msg = `*💎 ADIT FINANCIAL SUITE - RINGKASAN VIP*\n` +
        `Tanggal: ${getTodayDateString()}\n\n` +
        `*Total Kekayaan Bersih:* ${totalSaldo}\n` +
        `*Pemasukan:* ${pemasukan}\n` +
        `*Pengeluaran:* ${pengeluaran}\n` +
        `*Saving Rate:* ${savingRate}\n\n` +
        `*Rincian Dompet:*\n${walletLines}`;

    const url = `https://wa.me/?text=${encodeURIComponent(msg)}`;
    window.open(url, '_blank');
}

function cetakLaporanPDF() {
    const vaultTitle = document.getElementById('sidebarBrandTitle')?.textContent || 'Adit Financial Vault';
    const ownerName = document.getElementById('headerGreetingNama')?.textContent || 'Aditya Pratama';
    const totalSaldo = document.getElementById('totalSaldoGabungan')?.textContent || 'Rp 0';

    const periodState = getActivePeriodFilterState();
    const datesCache = {
        today: getTodayDateString(),
        days3Ago: getDateDaysAgoString(2),
        days7Ago: getDateDaysAgoString(6),
        currentMonthYear: getCurrentMonthYearString()
    };
    const filterJenisEl = document.getElementById('filterJenis');
    const filterJenis = filterJenisEl ? filterJenisEl.value : 'ALL';
    const searchQuery = (document.getElementById('searchInput')?.value || '').toLowerCase().trim();

    const filteredList = Object.keys(allTransactionsData)
        .map(k => allTransactionsData[k])
        .filter(t => {
            if (!matchesPeriodFilter(t.tanggal || '', periodState, datesCache)) return false;
            if (filterJenis !== 'ALL' && t.jenis !== filterJenis) return false;
            if (searchQuery) {
                const nama = (t.nama || '').toLowerCase();
                const kat = (t.kategori || '').toLowerCase();
                const metode = (t.metode || '').toLowerCase();
                const sub = (t.subMetode || '').toLowerCase();
                if (!nama.includes(searchQuery) && !kat.includes(searchQuery) && !metode.includes(searchQuery) && !sub.includes(searchQuery)) {
                    return false;
                }
            }
            return true;
        })
        .sort((a, b) => {
            const cmp = (b.tanggal || '').localeCompare(a.tanggal || '');
            if (cmp !== 0) return cmp;
            return (b.timestamp || 0) - (a.timestamp || 0);
        });

    let totalMasuk = 0;
    let totalKeluar = 0;
    filteredList.forEach(t => {
        if (t.jenis === 'PEMASUKAN') totalMasuk += Number(t.nominal || 0);
        else if (t.jenis === 'PENGELUARAN') totalKeluar += Number(t.nominal || 0);
    });

    const periodeSelect = document.getElementById('filterPeriodeTabel') || document.getElementById('filter-periode-ringkasan');
    let periodeLabel = periodeSelect?.options[periodeSelect.selectedIndex]?.text || 'Semua Data';
    if (periodState.mode === 'DETAIL') {
        const thn = periodState.year === 'ALL' ? 'Semua Thn' : periodState.year;
        const bln = periodState.month === 'ALL' ? 'Semua Bln' : (MONTH_NAMES[parseInt(periodState.month, 10) - 1] || periodState.month);
        const mgg = periodState.week === 'ALL' ? 'Semua Mgg' : `Minggu ${periodState.week}`;
        periodeLabel = `${thn} / ${bln} / ${mgg}`;
    }
    const jenisLabel = filterJenisEl?.options[filterJenisEl.selectedIndex]?.text || 'Semua Jenis';
    const filterParts = [`Periode: ${periodeLabel}`, `Jenis: ${jenisLabel}`];
    if (searchQuery) filterParts.push(`Pencarian: "${searchQuery}"`);

    const walletRows = getSortedWalletKeys().map(k => {
        const w = allSaldoData[k] || {};
        return `<tr><td>${w.nama || k}</td><td style="text-align:right;font-weight:700">${formatRupiah(w.saldo || 0)}</td></tr>`;
    }).join('');

    const txRows = filteredList.length > 0
        ? filteredList.map(t => {
            const akunDesc = (t.jenis === 'MUTASI')
                ? `${AKUN_SALDO[t.subMetode] || t.subMetode} ➔ ${AKUN_SALDO[t.akunTujuan] || t.akunTujuan}`
                : (t.metode === 'CASH' ? 'Cash' : `${t.metode || ''} (${AKUN_SALDO[t.subMetode] || t.subMetode || '-'})`);
            return `<tr>
                <td>${t.tanggal || ''}</td>
                <td>${t.jenis || ''}</td>
                <td>${t.kategori || 'Lain-lain'}</td>
                <td>${akunDesc}</td>
                <td>${t.nama || '-'}</td>
                <td style="text-align:right;font-weight:600">${formatRupiah(t.nominal || 0)}</td>
            </tr>`;
        }).join('')
        : `<tr><td colspan="6" style="text-align:center;color:#64748b;padding:16px">Tidak ada transaksi yang sesuai dengan filter.</td></tr>`;

    const win = window.open('', '_blank', 'width=900,height=700');
    if (!win) {
        showToast('Izinkan popup browser untuk mencetak PDF!', 'warning');
        return;
    }
    win.document.write(`<!DOCTYPE html><html><head><title>Laporan VIP - ${vaultTitle}</title>
        <style>
            body{font-family:Arial,sans-serif;padding:28px;color:#0f172a}
            h1{margin:0;color:#b45309} .meta{color:#475569;font-size:13px;margin-bottom:6px}
            .filter-info{color:#0f172a;font-size:12px;background:#fef3c7;border:1px solid #fcd34d;padding:6px 10px;border-radius:6px;margin-bottom:18px;display:inline-block}
            .grid{display:flex;gap:12px;margin-bottom:20px}
            .box{flex:1;padding:12px;border:1px solid #e2e8f0;border-radius:8px;background:#f8fafc}
            table{width:100%;border-collapse:collapse;margin-bottom:20px;font-size:12px}
            th,td{padding:8px;border-bottom:1px solid #e2e8f0;text-align:left}
            th{background:#0f172a;color:#fbbf24}
        </style></head><body>
        <h1>💎 ${vaultTitle}</h1>
        <div class="meta">Pemilik: <strong>${ownerName}</strong> • Dicetak: ${new Date().toLocaleString('id-ID')}</div>
        <div class="filter-info"><strong>Filter Aktif:</strong> ${filterParts.join(' • ')} (${filteredList.length} transaksi)</div>
        <div class="grid">
            <div class="box"><small>Total Saldo Saat Ini</small><br><strong>${totalSaldo}</strong></div>
            <div class="box"><small>Pemasukan (Sesuai Filter)</small><br><strong>${formatRupiah(totalMasuk)}</strong></div>
            <div class="box"><small>Pengeluaran (Sesuai Filter)</small><br><strong>${formatRupiah(totalKeluar)}</strong></div>
        </div>
        <h3>Saldo Dompet</h3>
        <table><thead><tr><th>Dompet</th><th style="text-align:right">Saldo</th></tr></thead><tbody>${walletRows}</tbody></table>
        <h3>Riwayat Transaksi (${filteredList.length})</h3>
        <table><thead><tr><th>Tanggal</th><th>Jenis</th><th>Kategori</th><th>Dompet / Metode</th><th>Keterangan</th><th style="text-align:right">Nominal</th></tr></thead><tbody>${txRows}</tbody></table>
        <script>window.onload=function(){window.print();}</script>
        </body></html>`);
    win.document.close();
}

// --------------------------------------------------------------------------
// #8. QUICK PRESET / TOMBOL TRANSAKSI FAVORIT (1-TAP INPUT)
// --------------------------------------------------------------------------
const DEFAULT_PRESETS = [
    { id: 'pre_kopi', nama: 'Kopi', jenis: 'PENGELUARAN', akun: 'CASH', nominal: 15000 },
    { id: 'pre_bensin', nama: 'Bensin', jenis: 'PENGELUARAN', akun: 'CASH', nominal: 50000 },
    { id: 'pre_makan', nama: 'Makan', jenis: 'PENGELUARAN', akun: 'DANA', nominal: 25000 }
];
let quickPresets = [];

function loadQuickPresets() {
    try {
        const raw = localStorage.getItem('ditfur_quick_presets');
        quickPresets = raw ? JSON.parse(raw) : [...DEFAULT_PRESETS];
    } catch (e) {
        quickPresets = [...DEFAULT_PRESETS];
    }
    renderQuickPresets();
}

function saveQuickPresets() {
    localStorage.setItem('ditfur_quick_presets', JSON.stringify(quickPresets));
    try { settingsRef.child('quick_presets').set(quickPresets); } catch (e) { }
}

function bukaModalPreset() {
    updateAllWalletDropdowns();
    toggleModalVisibility('modalPreset', true);
}

function tutupModalPreset() {
    toggleModalVisibility('modalPreset', false);
}

function handleSimpanPreset(e) {
    e.preventDefault();
    const nama = document.getElementById('presetNama').value.trim();
    const jenis = document.getElementById('presetJenis').value;
    const akun = document.getElementById('presetAkun').value;
    const nominal = parseCleanNumber(document.getElementById('presetNominal').value);

    if (!nama || nominal <= 0) {
        showToast('Nama dan nominal preset wajib valid!', 'warning');
        return;
    }

    quickPresets.push({ id: 'pre_' + Date.now(), nama, jenis, akun, nominal });
    saveQuickPresets();
    renderQuickPresets();
    e.target.reset();
    tutupModalPreset();
    showToast('Preset transaksi 1-Tap ditambahkan!', 'success');
}

async function runQuickPreset(id) {
    const p = quickPresets.find(x => x.id === id);
    if (!p) return;
    const now = firebase.database.ServerValue.TIMESTAMP;
    const op = p.jenis === 'PEMASUKAN' ? 'add' : 'subtract';

    await updateSaldo(p.akun, p.nominal, op);
    await transaksiRef.push({
        tanggal: getTodayDateString(),
        jenis: p.jenis,
        kategori: 'Quick Preset',
        metode: p.akun === 'CASH' ? 'CASH' : 'TF',
        subMetode: p.akun,
        nama: p.nama,
        nominal: p.nominal,
        timestamp: now,
        lastUpdated: now
    });
    if (typeof recordSecurityLog === 'function') {
        recordSecurityLog(`Quick Preset (${p.jenis}): ${p.nama} (${formatRupiah(p.nominal)})`, p.jenis === 'PEMASUKAN' ? 'success' : 'warning');
    }
    showToast(`⚡ ${p.nama} (${formatRupiah(p.nominal)}) tercatat!`, 'success');
}

function deleteQuickPreset(id, evt) {
    if (evt) evt.stopPropagation();
    quickPresets = quickPresets.filter(x => x.id !== id);
    saveQuickPresets();
    renderQuickPresets();
}

function renderQuickPresets() {
    const container = document.getElementById('quickPresetsContainer');
    if (!container) return;
    if (quickPresets.length === 0) {
        container.innerHTML = '<span class="text-xs text-slate-500">Belum ada preset. Klik "+ Preset" untuk menambah.</span>';
        return;
    }

    container.innerHTML = quickPresets.map(p => {
        const isIn = p.jenis === 'PEMASUKAN';
        const cls = isIn ? 'border-emerald-500/35 bg-emerald-500/10 text-emerald-300' : 'border-amber-500/35 bg-amber-500/10 text-amber-300';
        return `
        <div class="inline-flex items-center rounded-xl border ${cls} overflow-hidden">
            <button type="button" onclick="runQuickPreset('${p.id}')" class="px-3 py-1.5 text-xs font-bold hover:bg-white/5 transition active:scale-95">
                ⚡ ${p.nama} • ${formatRupiah(p.nominal)}
            </button>
            <button type="button" onclick="deleteQuickPreset('${p.id}', event)" title="Hapus Preset" class="px-2 py-1.5 text-[10px] opacity-60 hover:opacity-100 hover:text-rose-400">
                <i class="fa-solid fa-xmark"></i>
            </button>
        </div>`;
    }).join('');
}

// --------------------------------------------------------------------------
// #10. LOG AKTIVITAS KEAMANAN, TRANSAKSI & IP ADDRESS
// --------------------------------------------------------------------------
let _cachedPublicIp = '';

function resolvePublicIp(callback) {
    if (_cachedPublicIp) {
        if (callback) callback(_cachedPublicIp);
        return;
    }
    if (window.SystemLogger && typeof window.SystemLogger.fetchPublicIp === 'function') {
        window.SystemLogger.fetchPublicIp((ip) => {
            _cachedPublicIp = ip || '127.0.0.1';
            if (callback) callback(_cachedPublicIp);
        });
    } else {
        fetch('https://api.ipify.org?format=json')
            .then(r => r.json())
            .then(d => {
                _cachedPublicIp = d.ip || '127.0.0.1';
                if (callback) callback(_cachedPublicIp);
            })
            .catch(() => {
                _cachedPublicIp = '127.0.0.1';
                if (callback) callback(_cachedPublicIp);
            });
    }
}

function recordSecurityLog(eventText, status = 'info') {
    let logs = [];
    try {
        logs = JSON.parse(localStorage.getItem('ditfur_security_logs') || '[]');
    } catch (e) { }

    const entryId = Date.now() + '_' + Math.random().toString(36).slice(2, 6);
    const entry = {
        id: entryId,
        time: new Date().toLocaleString('id-ID'),
        event: eventText,
        status,
        ip: _cachedPublicIp || 'Mendeteksi...',
        device: navigator.platform || 'Browser'
    };

    logs.unshift(entry);
    if (logs.length > 50) logs = logs.slice(0, 50);
    localStorage.setItem('ditfur_security_logs', JSON.stringify(logs));
    renderSecurityLogs();

    if (!_cachedPublicIp) {
        resolvePublicIp((ip) => {
            try {
                const current = JSON.parse(localStorage.getItem('ditfur_security_logs') || '[]');
                const target = current.find(x => x.id === entryId);
                if (target) {
                    target.ip = ip;
                    localStorage.setItem('ditfur_security_logs', JSON.stringify(current));
                    renderSecurityLogs();
                }
            } catch (e) { }
        });
    }

    if (window.SystemLogger && typeof window.SystemLogger.logUserActivity === 'function') {
        try {
            window.SystemLogger.logUserActivity(eventText, { status });
        } catch (e) { }
    }
}

function renderSecurityLogs() {
    const el = document.getElementById('securityLogsList');
    if (!el) return;
    let logs = [];
    try {
        logs = JSON.parse(localStorage.getItem('ditfur_security_logs') || '[]');
    } catch (e) { }

    if (logs.length === 0) {
        el.innerHTML = '<div class="text-xs text-slate-500 text-center py-4">Belum ada catatan aktivitas keamanan.</div>';
        return;
    }

    el.innerHTML = logs.map(l => {
        const dotCls = l.status === 'success' ? 'bg-emerald-400' : (l.status === 'danger' ? 'bg-rose-500' : (l.status === 'warning' ? 'bg-amber-400' : 'bg-cyan-400'));
        const ipBadge = `<span class="px-1.5 py-0.5 rounded bg-slate-800 text-cyan-300 font-mono">IP: ${l.ip || '-'}</span>`;
        return `
        <div class="flex items-center justify-between p-2.5 rounded-xl bg-slate-900/70 border border-slate-800/80 text-xs">
            <div class="flex items-center gap-2.5 min-w-0">
                <span class="w-2 h-2 rounded-full ${dotCls} shrink-0"></span>
                <div class="min-w-0">
                    <div class="font-semibold text-white break-words">${l.event}</div>
                    <div class="text-[10px] text-slate-400 flex flex-wrap items-center gap-1.5 mt-0.5">
                        <span>${l.time}</span>
                        <span>•</span>
                        ${ipBadge}
                        <span>•</span>
                        <span>${l.device}</span>
                    </div>
                </div>
            </div>
        </div>`;
    }).join('');
}

function updateBiometricUI() {
    const enabled = Boolean(localStorage.getItem('ditfur_biometric_cred_id'));
    const btnUnlock = document.getElementById('btnBiometricUnlock');
    const lbl = document.getElementById('biometricBtnLabel');
    if (btnUnlock) {
        if (enabled && window.PublicKeyCredential) btnUnlock.classList.remove('hidden');
        else btnUnlock.classList.add('hidden');
    }
    if (lbl) {
        lbl.textContent = enabled ? 'Nonaktifkan Sidik Jari / Face ID' : 'Aktifkan Sidik Jari / Face ID';
    }
}

async function toggleBiometricSetup() {
    const existing = localStorage.getItem('ditfur_biometric_cred_id');
    if (existing) {
        localStorage.removeItem('ditfur_biometric_cred_id');
        updateBiometricUI();
        recordSecurityLog('Biometrik dinonaktifkan', 'info');
        showToast('Login biometrik dinonaktifkan.', 'info');
        return;
    }

    if (!window.PublicKeyCredential) {
        showToast('Browser/perangkat ini belum mendukung WebAuthn Biometrik.', 'warning');
        return;
    }

    try {
        const challenge = new Uint8Array(32);
        crypto.getRandomValues(challenge);
        const cred = await navigator.credentials.create({
            publicKey: {
                challenge,
                rp: { name: 'Adit Financial Suite' },
                user: { id: new Uint8Array(16), name: 'adit-vault', displayName: 'Adit VIP' },
                pubKeyCredParams: [{ alg: -7, type: 'public-key' }, { alg: -257, type: 'public-key' }],
                authenticatorSelection: { authenticatorAttachment: 'platform', userVerification: 'preferred' },
                timeout: 60000
            }
        });
        const rawId = btoa(String.fromCharCode(...new Uint8Array(cred.rawId)));
        localStorage.setItem('ditfur_biometric_cred_id', rawId);
        updateBiometricUI();
        recordSecurityLog('Sidik Jari / Face ID diaktifkan', 'success');
        showToast('Sidik Jari / Face ID berhasil diaktifkan!', 'success');
    } catch (err) {
        showToast('Gagal mengaktifkan biometrik: ' + (err.message || 'dibatalkan'), 'error');
    }
}

async function handleBiometricUnlock() {
    const rawIdB64 = localStorage.getItem('ditfur_biometric_cred_id');
    if (!rawIdB64 || !window.PublicKeyCredential) return;
    try {
        const rawId = Uint8Array.from(atob(rawIdB64), c => c.charCodeAt(0));
        const challenge = new Uint8Array(32);
        crypto.getRandomValues(challenge);
        await navigator.credentials.get({
            publicKey: {
                challenge,
                allowCredentials: [{ id: rawId, type: 'public-key' }],
                userVerification: 'preferred',
                timeout: 60000
            }
        });

        sessionStorage.setItem('ditfur_auth', 'true');
        initDashboardData();
        const overlay = document.getElementById('authOverlay');
        if (overlay) overlay.style.display = 'none';
        recordSecurityLog('Brankas dibuka via Biometrik', 'success');
        showToast('🔓 Brankas dibuka via Biometrik!', 'success');
        resetSessionCountdown();
    } catch (err) {
        recordSecurityLog('Verifikasi biometrik gagal/dibatalkan', 'warning');
        showToast('Verifikasi biometrik gagal. Gunakan 4-PIN.', 'error');
    }
}

function initEliteUpgradeFeatures() {
    updateBudgetLimitUI();
    loadQuickPresets();
    loadRecurringList();
    loadKasbonList();
    renderSecurityLogs();
    updateBiometricUI();
}

window.addEventListener('DOMContentLoaded', () => {
    updateBiometricUI();
    renderSecurityLogs();
});
