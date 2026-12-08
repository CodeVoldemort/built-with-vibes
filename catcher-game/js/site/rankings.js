// Rankings page: lists every user's top score, highest first.
import UserStore from './UserStore.js';

const body = document.getElementById('rankings-body');
const users = UserStore.getUsers();
const current = UserStore.getCurrentUser();

const rows = Object.keys(users)
  .map((name) => ({ name: name, topScore: users[name].topScore }))
  .sort((a, b) => b.topScore - a.topScore);

if (rows.length === 0) {
  const row = body.insertRow();
  const cell = row.insertCell();
  cell.colSpan = 3;
  cell.textContent = 'No scores yet. Log in and play!';
}

rows.forEach((entry, index) => {
  const row = body.insertRow();
  row.insertCell().textContent = index + 1;
  row.insertCell().textContent = entry.name;
  row.insertCell().textContent = entry.topScore;
  if (entry.name === current) {
    row.classList.add('current-user');
  }
});
