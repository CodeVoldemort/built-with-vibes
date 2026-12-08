// Fills the nav bar's user area with the logged-in name and a Logout link.
import UserStore from './UserStore.js';

const userArea = document.getElementById('nav-user');
const user = UserStore.getCurrentUser();

if (user) {
  userArea.textContent = 'Logged in as ' + user + ' ';
  const logoutLink = document.createElement('a');
  logoutLink.href = '#';
  logoutLink.textContent = 'Logout';
  logoutLink.addEventListener('click', (event) => {
    event.preventDefault();
    UserStore.logout();
    window.location.href = 'login.html';
  });
  userArea.appendChild(logoutLink);
} else {
  userArea.textContent = 'Not logged in';
}
