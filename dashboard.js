function viewDash(name) { alert('Viewing Details of ' + name); }
function updateCPU() {
  let r = function(a, b) { return Math.floor(Math.random() * (b - a + 1)) + a; };
  let c1 = r(55, 75), c2 = r(18, 35), c3 = r(5, 15);
  let avg = Math.floor((c1 + c2 + c3) / 3);
  document.getElementById('cpu1').textContent = c1 + '%';
  document.getElementById('cpu2').textContent = c2 + '%';
  document.getElementById('cpu3').textContent = c3 + '%';
  document.getElementById('cpuCard').textContent = avg + '%';
  let s = document.getElementById('cpuStatus');
  if (avg > 70) { s.textContent = 'Warning'; s.className = 'red'; }
  else { s.textContent = 'Healthy'; s.className = 'green'; }
}
updateCPU();
setInterval(updateCPU, 3000);