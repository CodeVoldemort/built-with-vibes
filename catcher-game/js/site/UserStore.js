// Shared website storage: remembers the logged-in user and each user's top score in localStorage.
const USERS_KEY = 'users';
const CURRENT_USER_KEY = 'currentUser';

export default class UserStore {
  static getUsers() {
    const saved = localStorage.getItem(USERS_KEY);
    return saved ? JSON.parse(saved) : {};
  }

  static getCurrentUser() {
    return localStorage.getItem(CURRENT_USER_KEY);
  }

  static login(username) {
    const users = UserStore.getUsers();
    if (!users[username]) {
      users[username] = { topScore: 0 };
      localStorage.setItem(USERS_KEY, JSON.stringify(users));
    }
    localStorage.setItem(CURRENT_USER_KEY, username);
  }

  static logout() {
    localStorage.removeItem(CURRENT_USER_KEY);
  }

  static getTopScore(username) {
    const user = UserStore.getUsers()[username];
    return user ? user.topScore : 0;
  }

  // Saves the score only if it beats the user's best. Returns the top score.
  static updateTopScore(username, score) {
    const users = UserStore.getUsers();
    if (!users[username]) {
      users[username] = { topScore: 0 };
    }
    if (score > users[username].topScore) {
      users[username].topScore = score;
      localStorage.setItem(USERS_KEY, JSON.stringify(users));
    }
    return users[username].topScore;
  }
}
