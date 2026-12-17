let expenses = JSON.parse(localStorage.getItem('expenses') || '[]');
const list = document.getElementById('list');
const totalEl = document.getElementById('total');

function save() { localStorage.setItem('expenses', JSON.stringify(expenses)); }

function render() {
  list.innerHTML = '';
  let total = 0;
  expenses.forEach((e, i) => {
    total += e.amount;
    const li = document.createElement('li');
    li.innerHTML = '<span>' + e.title + ' (' + e.category + ') - ₹' + e.amount + '</span>';
    const del = document.createElement('button');
    del.textContent = 'X';
    del.onclick = () => { expenses.splice(i, 1); save(); render(); };
    li.appendChild(del);
    list.appendChild(li);
  });
  totalEl.textContent = total;
}

document.getElementById('add').onclick = () => {
  const title = document.getElementById('title').value.trim();
  const amount = parseFloat(document.getElementById('amount').value);
  const category = document.getElementById('category').value;
  if (!title || isNaN(amount)) return alert('Enter a title and amount');
  expenses.push({ title, amount, category });
  save(); render();
  document.getElementById('title').value = '';
  document.getElementById('amount').value = '';
};

function showStatus() {
  document.getElementById('status').textContent =
    navigator.onLine ? 'Online' : 'Offline mode - data saved on this device';
}
window.addEventListener('online', showStatus);
window.addEventListener('offline', showStatus);
showStatus(); render();

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => navigator.serviceWorker.register('sw.js'));
}