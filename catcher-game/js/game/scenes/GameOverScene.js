// Shows "You win" or "Game over", the final score and best score; saves the score; Play again / Rankings buttons.
import SoundManager from '../managers/SoundManager.js';
import UserStore from '../../site/UserStore.js';

export default class GameOverScene extends Phaser.Scene {
  constructor() {
    super('GameOverScene');
    this.finalScore = 0;
    this.won = false;
  }

  init(data) {
    this.finalScore = data.score;
    this.won = data.won;
  }

  create() {
    this.add.image(400, 300, this.won ? 'level1-bg' : 'level3-bg');
    this.add.rectangle(400, 300, 640, 440, 0x000000, 0.55);

    const title = this.won ? 'You win!' : 'Game over';
    this.add.text(400, 150, title, {
      fontFamily: 'Arial', fontSize: '60px', fontStyle: 'bold', color: this.won ? '#a5d6a7' : '#ef9a9a', stroke: '#000000', strokeThickness: 6
    }).setOrigin(0.5);

    this.add.text(400, 240, 'Final score: ' + this.finalScore, { fontFamily: 'Arial', fontSize: '32px', color: '#ffffff' }).setOrigin(0.5);

    const user = UserStore.getCurrentUser();
    let bestScore = this.finalScore;
    let isNewBest = false;
    if (user) {
      const previousBest = UserStore.getTopScore(user);
      bestScore = UserStore.updateTopScore(user, this.finalScore);
      isNewBest = this.finalScore > previousBest;
    }
    this.add.text(400, 290, 'Best score: ' + bestScore, { fontFamily: 'Arial', fontSize: '26px', color: '#ffeb3b' }).setOrigin(0.5);
    if (isNewBest) {
      this.add.text(400, 330, 'New best score!', { fontFamily: 'Arial', fontSize: '22px', fontStyle: 'bold', color: '#ffffff' }).setOrigin(0.5);
    }

    const soundManager = new SoundManager(this);
    this.makeButton(270, 440, ' Play again ', '#2e7d32', '#43a047', () => {
      soundManager.play('click');
      this.scene.start('GameScene');
    });
    this.makeButton(540, 440, ' Rankings ', '#1565c0', '#1e88e5', () => {
      soundManager.play('click');
      window.location.href = 'rankings.html';
    });
  }

  makeButton(x, y, label, color, hoverColor, onClick) {
    const button = this.add.text(x, y, label, {
      fontFamily: 'Arial', fontSize: '28px', fontStyle: 'bold', color: '#ffffff', backgroundColor: color, padding: { x: 16, y: 8 }
    }).setOrigin(0.5).setInteractive({ useHandCursor: true });
    button.on('pointerover', () => button.setBackgroundColor(hoverColor));
    button.on('pointerout', () => button.setBackgroundColor(color));
    button.on('pointerdown', onClick);
    return button;
  }
}
