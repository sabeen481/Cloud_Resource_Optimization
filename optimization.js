function applyBtn(btn) { btn.textContent = 'Applied'; btn.style.background = '#16a34a'; btn.disabled = true; alert('Recommendation Applied Successfully!'); }
function ignoreBtn(btn) { btn.closest('.card').style.opacity = '0.5'; btn.textContent = 'Ignored'; alert('Recommendation Ignored!'); }
function applyAll() { alert('All Recommendations Applied Successfully!'); }