// Log-in page: saves the typed name as the current user, then opens the game.
import UserStore from './UserStore.js';

const form = document.getElementById('login-form');
const input = document.getElementById('username');

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const username = input.value.trim();
  if (username === '') {
    return;
  }
  UserStore.login(username);
  window.location.href = 'game.html';
});
