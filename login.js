document.getElementById('eyeBtn').addEventListener('click', function() {
  let pass = document.getElementById('password');
  if (pass.type === 'password') { pass.type = 'text'; this.textContent = '🙈'; }
  else { pass.type = 'password'; this.textContent = '👁️'; }
});
function showSignup() { alert('Sign Up will be available soon!'); }
function forgotPass() { alert('Password reset link sent to your email!'); }
function socialLogin(name) { alert('Login with ' + name + ' will be available soon!'); }
document.getElementById('loginForm').addEventListener('submit', function() {
  let user = document.getElementById('username').value;
  if (user.length < 3) { alert('Please enter a valid username!'); }
});