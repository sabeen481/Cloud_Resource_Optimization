function resolveAlert(btn) {
  let row = btn.closest('tr');
  row.querySelector('.status').textContent = 'Resolved';
  row.querySelector('.status').style.color = '#16a34a';
  btn.textContent = 'Resolved';
  btn.disabled = true;
  btn.style.background = '#16a34a';
  alert('Alert Resolved Successfully!');
}