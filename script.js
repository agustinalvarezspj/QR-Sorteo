// ─────────────────────────────────────────────────────────────────
//  PASO 1: Pegá acá la URL de tu Google Apps Script una vez que
//          lo hayas desplegado (ver archivo google-apps-script.gs)
// ─────────────────────────────────────────────────────────────────
const APPS_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbxREk7D887CH7sOOuibPgoHI0AXQW_xI_0CkXE1i9N9BvYYZ0DFE6aR3Q4dtFEmQE8m/exec';

const GOOGLE_REVIEW_URL = 'https://g.page/r/CXXGo76uSB3uEBM/review';

// ─── DOM refs ────────────────────────────────────────────────────
const form          = document.getElementById('acceptanceForm');
const submitBtn     = document.getElementById('submitBtn');
const btnText       = document.getElementById('btnText');
const btnLoading    = document.getElementById('btnLoading');
const overlay       = document.getElementById('successOverlay');
const countdownEl   = document.getElementById('countdown');
const successNombre = document.getElementById('successNombre');

// ─── Submit ──────────────────────────────────────────────────────
form.addEventListener('submit', async (e) => {
  e.preventDefault();
  if (!validate()) return;

  setLoading(true);

  const nombre    = document.getElementById('nombre').value.trim();
  const email     = document.getElementById('email').value.trim();
  const timestamp = new Date().toLocaleString('es-AR', { timeZone: 'America/Argentina/Buenos_Aires' });
  const userAgent = navigator.userAgent;
  const mesAnio   = new Date().toLocaleString('es-AR', { month: 'long', year: 'numeric', timeZone: 'America/Argentina/Buenos_Aires' });

  let ip = 'no disponible';
  try {
    const r = await Promise.race([
      fetch('https://api.ipify.org?format=json'),
      new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), 4000))
    ]);
    const d = await r.json();
    ip = d.ip;
  } catch (_) {}

  if (APPS_SCRIPT_URL && APPS_SCRIPT_URL !== 'PEGAR_URL_APPS_SCRIPT_AQUI') {
    try {
      await Promise.race([
        fetch(APPS_SCRIPT_URL, {
          method: 'POST',
          mode: 'no-cors',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ nombre, email, timestamp, mesAnio, ip, userAgent })
        }),
        new Promise(resolve => setTimeout(resolve, 6000))
      ]);
    } catch (_) {}
  } else {
    console.warn('Apps Script URL no configurada. Los datos NO se están guardando en Google Sheets.');
  }

  successNombre.textContent = nombre.split(' ')[0];
  overlay.hidden = false;

  let count = 3;
  const tick = setInterval(() => {
    count--;
    countdownEl.textContent = count;
    if (count <= 0) {
      clearInterval(tick);
      window.location.href = GOOGLE_REVIEW_URL;
    }
  }, 1000);
});

// ─── Validation ──────────────────────────────────────────────────
function validate() {
  clearErrors();
  let ok = true;

  const nombre = document.getElementById('nombre').value.trim();
  const email  = document.getElementById('email').value.trim();
  const acepto = document.getElementById('acepto').checked;

  if (nombre.length < 3) {
    showErr('nombre', 'nombreErr');
    ok = false;
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    showErr('email', 'emailErr');
    ok = false;
  }
  if (!acepto) {
    document.getElementById('aceptoErr').classList.add('show');
    ok = false;
  }
  return ok;
}

function showErr(inputId, errId) {
  document.getElementById(inputId).classList.add('invalid');
  document.getElementById(errId).classList.add('show');
}

function clearErrors() {
  document.querySelectorAll('.err').forEach(el => el.classList.remove('show'));
  document.querySelectorAll('.invalid').forEach(el => el.classList.remove('invalid'));
}

function setLoading(on) {
  submitBtn.disabled = on;
  btnText.hidden     = on;
  btnLoading.hidden  = !on;
}
