/* =========================================================
   Force Project — Sign In Logic (offline, localStorage)
   Reads users saved on THIS computer (shared with register.js).
   ========================================================= */

// Grab elements
const form         = document.getElementById('loginForm');
const userid       = document.getElementById('userid');
const password     = document.getElementById('password');
const useridError  = document.getElementById('useridError');
const passwordError= document.getElementById('passwordError');
const toggleBtn    = document.getElementById('togglePassword');
const signInBtn    = document.getElementById('signInBtn');
const success      = document.getElementById('success');
const forgotLink   = document.getElementById('forgotLink');
const info         = document.getElementById('info');
const resetPanel   = document.getElementById('resetPanel');
const questionStep = document.getElementById('questionStep');
const newPwStep    = document.getElementById('newPwStep');
const securityAnswer = document.getElementById('securityAnswer');
const answerError  = document.getElementById('answerError');
const verifyBtn    = document.getElementById('verifyBtn');
const newPassword  = document.getElementById('newPassword');
const newPwError   = document.getElementById('newPwError');
const savePwBtn    = document.getElementById('savePwBtn');

/* ---- Shared user storage (same key as register.js) ----
   Each user: { password: "...", dob: "..." }                */
const STORAGE_KEY = 'forceProjectUsers';

function getUsers() {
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
toggleBtn.addEventListener('click', () => {
  const hidden = password.type === 'password';
  password.type = hidden ? 'text' : 'password';
  toggleBtn.textContent = hidden ? '🙈' : '👁️';
  toggleBtn.setAttribute('aria-label', hidden ? 'Hide password' : 'Show password');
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

/* ---- Forgot password: security question flow ---- */

// 1) Open the panel (needs a known User ID first)
forgotLink.addEventListener('click', (e) => {
  e.preventDefault();
  success.classList.remove('show');
  info.classList.remove('show');

  const id = userid.value.trim();
  const users = getUsers();

  if (id === '') {
    info.textContent = 'Enter your User ID above first, then click "Forgot password?".';
    info.classList.add('show');
    return;
  }
  if (!users[id]) {
    info.textContent = 'No account found for "' + id + '".';
    info.classList.add('show');
    return;
  }

  // Reset to step 1 and show the panel
  newPwStep.classList.add('hidden');
  questionStep.classList.remove('hidden');
  securityAnswer.value = '';
  clearError(securityAnswer, answerError);
  resetPanel.classList.add('show');
});

// 2) Verify the security answer against THIS user's saved DOB
verifyBtn.addEventListener('click', () => {
  const id = userid.value.trim();
  const users = getUsers();
  const user = users[id];

  if (securityAnswer.value.trim() === '') {
    showError(securityAnswer, answerError, 'Please enter your date of birth.');
    return;
  }
  if (!user || securityAnswer.value.trim() !== user.dob) {
    showError(securityAnswer, answerError, 'Incorrect answer. Try again.');
    return;
  }
  // Correct -> reveal new password step
  clearError(securityAnswer, answerError);
  questionStep.classList.add('hidden');
  newPwStep.classList.remove('hidden');
});

// 3) Save the new password for this user
savePwBtn.addEventListener('click', () => {
  if (newPassword.value.trim() === '') {
    showError(newPassword, newPwError, 'Enter a new password.');
    return;
  }
  if (newPassword.value.length < 4) {
    showError(newPassword, newPwError, 'Password must be at least 4 characters.');
    return;
  }
  const id = userid.value.trim();
  const users = getUsers();
  users[id].password = newPassword.value;  // update saved password
  saveUsers(users);

  clearError(newPassword, newPwError);
  resetPanel.classList.remove('show');
  info.textContent = 'Password updated for "' + id + '". You can now sign in.';
  info.classList.add('show');
});

// Clear reset-field errors while typing
securityAnswer.addEventListener('input', () => clearError(securityAnswer, answerError));
newPassword.addEventListener('input', () => clearError(newPassword, newPwError));

// Clear login errors while typing
userid.addEventListener('input', () => clearError(userid, useridError));
password.addEventListener('input', () => clearError(password, passwordError));

/* ---- Submit: check credentials against saved users ---- */
form.addEventListener('submit', (e) => {
  e.preventDefault();
  success.classList.remove('show');
  info.classList.remove('show');
  resetPanel.classList.remove('show');

  let valid = true;

  if (userid.value.trim() === '') {
    showError(userid, useridError, 'User ID is required.');
    valid = false;
  }
  if (password.value.trim() === '') {
    showError(password, passwordError, 'Password is required.');
    valid = false;
  }
  if (!valid) return;

  signInBtn.classList.add('loading');
  signInBtn.disabled = true;

  setTimeout(() => {
    signInBtn.classList.remove('loading');
    signInBtn.disabled = false;

    const id = userid.value.trim();
    const pw = password.value;
    const users = getUsers();

    if (users[id] && users[id].password === pw) {
      success.textContent = '✓ Signed in successfully!';
      success.classList.add('show');
      // Real app: window.location.href = 'dashboard.html';
    } else {
      showError(password, passwordError, 'Invalid user ID or password.');
    }
  }, 1200);
});