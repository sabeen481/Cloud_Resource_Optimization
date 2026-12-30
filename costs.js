function viewCost(name) { alert('Viewing Cost Details for ' + name); }
let costValues = "1100 1250 1180 1350 1240 1080".split(" ").map(Number);
new Chart(document.getElementById('costChart'), { type: 'bar', data: { labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'], datasets: [{ label: 'Cost Dollar', data: costValues, backgroundColor: '#0ea5e9', borderRadius: 8 }] } });
let serviceValues = "680 320 140 100".split(" ").map(Number);
new Chart(document.getElementById('serviceChart'), { type: 'pie', data: { labels: ['Compute', 'Storage', 'Network', 'Database'], datasets: [{ data: serviceValues, backgroundColor: ['#0369a1', '#0ea5e9', '#7dd3fc', '#bae6fd'] }] } });