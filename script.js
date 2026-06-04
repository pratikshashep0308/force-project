/* =========================================================
   Force Project — Sign In Page Logic
   Handles: show/hide password, validation, loading, success
   ========================================================= */

// Grab the elements we need from the page
const form          = document.getElementById('loginForm');
const usernameInput = document.getElementById('username');
const passwordInput = document.getElementById('password');
const usernameError = document.getElementById('usernameError');
const passwordError = document.getElementById('passwordError');
const togglePassword = document.getElementById('togglePassword');
const signInBtn     = document.getElementById('signInBtn');
const successBanner = document.getElementById('successBanner');

/* ---------------------------------------------------------
   1) SHOW / HIDE PASSWORD
   Switch the input type between "password" and "text"
   --------------------------------------------------------- */
togglePassword.addEventListener('click', () => {
  const isHidden = passwordInput.type === 'password';
  passwordInput.type = isHidden ? 'text' : 'password';

  // swap the eye icon + update accessibility label
  togglePassword.classList.toggle('revealed', isHidden);
  togglePassword.setAttribute('aria-label', isHidden ? 'Hide password' : 'Show password');
});

/* ---------------------------------------------------------
   2) HELPER: show / clear an error message on a field
   --------------------------------------------------------- */
function showError(input, errorEl, message) {
  errorEl.textContent = message;
  errorEl.classList.add('show');
  input.closest('.input-shell').classList.add('invalid');
}
function clearError(input, errorEl) {
  errorEl.textContent = '';
  errorEl.classList.remove('show');
  input.closest('.input-shell').classList.remove('invalid');
}

/* ---------------------------------------------------------
   3) VALIDATION
   Returns true only if every field passes its rule
   --------------------------------------------------------- */
function validateForm() {
  let isValid = true;

  // Username is required
  if (usernameInput.value.trim() === '') {
    showError(usernameInput, usernameError, 'Username is required.');
    isValid = false;
  } else {
    clearError(usernameInput, usernameError);
  }

  // Password is required (and we add a small length check as a bonus)
  if (passwordInput.value.trim() === '') {
    showError(passwordInput, passwordError, 'Password is required.');
    isValid = false;
  } else if (passwordInput.value.length < 4) {
    showError(passwordInput, passwordError, 'Password must be at least 4 characters.');
    isValid = false;
  } else {
    clearError(passwordInput, passwordError);
  }

  return isValid;
}

// Clear an error as soon as the user starts typing again (nice UX)
usernameInput.addEventListener('input', () => clearError(usernameInput, usernameError));
passwordInput.addEventListener('input', () => clearError(passwordInput, passwordError));

/* ---------------------------------------------------------
   4) FORM SUBMIT
   Validate -> show loading spinner -> show success
   --------------------------------------------------------- */
form.addEventListener('submit', (event) => {
  event.preventDefault(); // stop the page from reloading

  // Hide any previous success message
  successBanner.classList.remove('show');

  // Step 1: validate. Stop here if something is wrong.
  if (!validateForm()) return;

  // Step 2: show loading state on the button
  signInBtn.classList.add('loading');
  signInBtn.disabled = true;

  // Step 3: simulate a network request (e.g. checking credentials).
  // In a real app you would call your backend API here.
  setTimeout(() => {
    // Stop loading
    signInBtn.classList.remove('loading');
    signInBtn.disabled = false;

    // Show success message
    successBanner.classList.add('show');

    // (Optional) read the "Remember me" choice
    const remember = document.getElementById('remember').checked;
    console.log('Sign in successful. Remember me:', remember);

    // In a real app, you would redirect the user here, e.g.:
    // window.location.href = 'dashboard.html';
  }, 1800); // 1.8 second fake delay so the spinner is visible
});
