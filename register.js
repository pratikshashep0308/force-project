/* =========================================================
   Force Project — Registration Logic (offline, localStorage)
   Saves new users on THIS computer's browser.
   ========================================================= */

// Elements
const registerForm = document.getElementById('registerForm');
const newUserId    = document.getElementById('newUserId');
const regPassword  = document.getElementById('regPassword');
const regDob       = document.getElementById('regDob');
const newUserIdError   = document.getElementById('newUserIdError');
const regPasswordError = document.getElementById('regPasswordError');
const regDobError      = document.getElementById('regDobError');
const toggleRegPw  = document.getElementById('toggleRegPw');
const registerBtn  = document.getElementById('registerBtn');
const regSuccess   = document.getElementById('regSuccess');

/* ---- Shared user storage helpers ----
   All users are kept under one localStorage key as JSON.
   Each user: { password: "...", dob: "..." }                */
const STORAGE_KEY = 'forceProjectUsers';

function getUsers() {
  // Read the saved users object, or start empty
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {};
  } catch {
    return {};
  }
}
function saveUsers(users) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(users));
}

// Make sure the default admin account always exists
(function ensureAdmin() {
  const users = getUsers();
  if (!users['admin']) {
    users['admin'] = { password: 'Admin@123', dob: '01/01/1990' };
    saveUsers(users);
  }
})();

/* ---- Show / hide password ---- */
toggleRegPw.addEventListener('click', () => {
  const hidden = regPassword.type === 'password';
  regPassword.type = hidden ? 'text' : 'password';
  toggleRegPw.textContent = hidden ? '🙈' : '👁️';
});

/* ---- Error helpers ---- */
function showError(input, el, msg) {
  el.textContent = msg;
  el.classList.add('show');
  input.closest('.input-shell').classList.add('invalid');
}
function clearError(input, el) {
  el.textContent = '';
  el.classList.remove('show');
  input.closest('.input-shell').classList.remove('invalid');
}
newUserId.addEventListener('input', () => clearError(newUserId, newUserIdError));
regPassword.addEventListener('input', () => clearError(regPassword, regPasswordError));
regDob.addEventListener('input', () => clearError(regDob, regDobError));

// Simple DD/MM/YYYY format check
function isValidDob(value) {
  return /^\d{2}\/\d{2}\/\d{4}$/.test(value.trim());
}

/* ---- Submit: validate and save the new user ---- */
registerForm.addEventListener('submit', (e) => {
  e.preventDefault();
  regSuccess.classList.remove('show');

  const id  = newUserId.value.trim();
  const pw  = regPassword.value;
  const dob = regDob.value.trim();
  let valid = true;

  // User ID required
  if (id === '') {
    showError(newUserId, newUserIdError, 'User ID is required.');
    valid = false;
  } else if (getUsers()[id]) {
    // Already taken
    showError(newUserId, newUserIdError, 'That User ID already exists.');
    valid = false;
  }

  // Password required + min length
  if (pw.trim() === '') {
    showError(regPassword, regPasswordError, 'Password is required.');
    valid = false;
  } else if (pw.length < 4) {
    showError(regPassword, regPasswordError, 'Password must be at least 4 characters.');
    valid = false;
  }

  // Date of birth required + format
  if (dob === '') {
    showError(regDob, regDobError, 'Date of birth is required.');
    valid = false;
  } else if (!isValidDob(dob)) {
    showError(regDob, regDobError, 'Use the format DD/MM/YYYY.');
    valid = false;
  }

  if (!valid) return;

  // Show spinner briefly, then save
  registerBtn.classList.add('loading');
  registerBtn.disabled = true;

  setTimeout(() => {
    const users = getUsers();
    users[id] = { password: pw, dob: dob };  // store this user's answer too
    saveUsers(users);

    registerBtn.classList.remove('loading');
    registerBtn.disabled = false;
    regSuccess.classList.add('show');

    // Send them to the login page after a moment
    setTimeout(() => { window.location.href = 'index.html'; }, 1200);
  }, 900);
});