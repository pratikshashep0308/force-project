/* =========================================================
   Force Project — Simple Sign In Logic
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

// Sample accounts (for demo only — never store real passwords in JS)
const ACCOUNTS = {
  'admin': 'Admin@123'
};

/* ---- Show / hide password ---- */
toggleBtn.addEventListener('click', () => {
  const hidden = password.type === 'password';
  password.type = hidden ? 'text' : 'password';
  toggleBtn.textContent = hidden ? '🙈' : '👁️';
  toggleBtn.setAttribute('aria-label', hidden ? 'Hide password' : 'Show password');
});

/* ---- Forgot password ---- */
forgotLink.addEventListener('click', (e) => {
  e.preventDefault();
  success.classList.remove('show');

  const id = userid.value.trim();
  if (id === '') {
    // Ask the user to type their ID first
    info.textContent = 'Enter your User ID above, then click "Forgot password?" to get a reset link.';
  } else {
    // Real app: this is where you'd call your backend to send a reset email
    info.textContent = `A password reset link has been sent for "${id}". Please check your email.`;
  }
  info.classList.add('show');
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

// Clear errors as the user types
userid.addEventListener('input', () => clearError(userid, useridError));
password.addEventListener('input', () => clearError(password, passwordError));

/* ---- Submit ---- */
form.addEventListener('submit', (e) => {
  e.preventDefault();
  success.classList.remove('show');
  info.classList.remove('show');

  let valid = true;

  // User ID required
  if (userid.value.trim() === '') {
    showError(userid, useridError, 'User ID is required.');
    valid = false;
  }
  // Password required
  if (password.value.trim() === '') {
    showError(password, passwordError, 'Password is required.');
    valid = false;
  }
  if (!valid) return;

  // Show loading spinner
  signInBtn.classList.add('loading');
  signInBtn.disabled = true;

  // Simulate checking credentials
  setTimeout(() => {
    signInBtn.classList.remove('loading');
    signInBtn.disabled = false;

    const id = userid.value.trim();
    const pw = password.value;

    // Check against sample accounts
    if (ACCOUNTS[id] && ACCOUNTS[id] === pw) {
      success.textContent = '✓ Signed in successfully!';
      success.classList.add('show');
      // Real app: window.location.href = 'dashboard.html';
    } else {
      showError(password, passwordError, 'Invalid user ID or password.');
    }
  }, 1200);
});