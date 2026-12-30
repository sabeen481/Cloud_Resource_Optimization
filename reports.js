function generateReport() {
  let month = document.getElementById('reportMonth').value;
  let type = document.getElementById('reportType').value;
  document.getElementById('reportText').textContent = 'Report Generated Successfully for ' + month + ' - Type: ' + type + '. Total Cost: $1,240, Saved: $180.';
  alert('Report Generated Successfully!');
}
function downloadReport() { alert('Report Downloaded Successfully!'); }