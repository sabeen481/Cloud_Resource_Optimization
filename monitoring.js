function checkAlert(name) { alert('Checking alert for ' + name); }
let cpuValues = "45 60 55 70 65 58".split(" ").map(Number);
new Chart(document.getElementById('cpuChart'), { type: 'line', data: { labels: ['9 AM', '10 AM', '11 AM', '12 PM', '1 PM', '2 PM'], datasets: [{ label: 'CPU Percent', data: cpuValues, borderColor: '#0ea5e9', backgroundColor: '#e0f2fe', fill: true, tension: 0.4 }] } });
let ramValues = "72 28".split(" ").map(Number);
new Chart(document.getElementById('ramChart'), { type: 'doughnut', data: { labels: ['Used RAM', 'Free RAM'], datasets: [{ data: ramValues, backgroundColor: ['#0ea5e9', '#e0f2fe'] }] } });