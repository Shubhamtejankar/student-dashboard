// Section switching
function showSection(id) {
  document.querySelectorAll('.section').forEach(sec => {
    sec.classList.remove('active');
  });
  document.getElementById(id).classList.add('active');

  document.querySelectorAll('.sidebar li').forEach(li => {
    li.classList.remove('active');
  });
  event.target.classList.add('active');
}

// Dark / Light Mode
function toggleTheme() {
  document.body.classList.toggle('light');
}

// Chart
const ctx = document.getElementById('performanceChart');
new Chart(ctx, {
  type: 'line',
  data: {
    labels: ['Jan','Feb','Mar','Apr','May'],
    datasets: [{
      label: 'Performance',
      data: [65, 72, 78, 85, 92],
      borderColor: '#38bdf8',
      tension: 0.4
    }]
  }
});
