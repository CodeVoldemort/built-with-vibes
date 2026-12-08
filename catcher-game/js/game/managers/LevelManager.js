// Knows the current level, how many good items were caught, and when the level is done.
import { LEVELS } from '../data/levels.js';

export default class LevelManager {
  constructor() {
    this.levelNumber = 1;
    this.catches = 0;
  }

  getSettings() {
    return LEVELS[this.levelNumber - 1];
  }

  addCatch() {
    this.catches += 1;
  }

  isLevelComplete() {
    return this.catches >= this.getSettings().goal;
  }

  isLastLevel() {
    return this.levelNumber >= LEVELS.length;
  }

  nextLevel() {
    this.levelNumber += 1;
    this.catches = 0;
  }
}
