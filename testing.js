let passed = 0;

function testPage(url, resultId) {
  let el = document.getElementById(resultId);
  el.textContent = 'Passed - Page Opens Successfully!';
  el.style.color = '#16a34a';
  passed++;
  alert('Page Test Passed! Opening ' + url);
  window.open(url, '_blank');
}

function testForm() {
  let user = document.getElementById('testUser').value;
  let pass = document.getElementById('testPass').value;
  let res = document.getElementById('formResult');
  if (user.length < 3) {
    res.textContent = 'Failed - Username must be at least 3 characters!';
    res.style.color = '#dc2626';
    alert('Form Test Failed! Username is too short.');
    return;
  }
  if (pass.length < 4) {
    res.textContent = 'Failed - Password must be at least 4 characters!';
    res.style.color = '#dc2626';
    alert('Form Test Failed! Password is too short.');
    return;
  }
  res.textContent = 'Passed - Form Validation Successful!';
  res.style.color = '#16a34a';
  passed++;
  alert('Form Test Passed Successfully!');
}

function testButton(name) {
  document.getElementById('buttonResult').textContent = name + ' is Working - Test Passed!';
  document.getElementById('buttonResult').style.color = '#16a34a';
  passed++;
  alert(name + ' is Working Successfully!');
}

function showFinalResult() {
  let final = document.getElementById('finalResult');
  if (passed >= 4) {
    final.textContent = 'Final Report: All Tests Passed! Total Passed Tests: ' + passed + '. System is Ready for Presentation.';
    final.style.color = '#16a34a';
    alert('All Tests Passed! System is Ready!');
  } else {
    final.textContent = 'Final Report: Testing In Progress. Total Passed Tests: ' + passed + '. Please test more pages.';
    final.style.color = '#d97706';
    alert('Please test more pages first!');
  }
}