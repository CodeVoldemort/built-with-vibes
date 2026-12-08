// Keeps the score and lives, and updates the text at the top of the screen.
const HUD_STYLE = { fontFamily: 'Arial', fontSize: '24px', fontStyle: 'bold', color: '#ffffff', stroke: '#000000', strokeThickness: 4 };

export default class ScoreManager {
  constructor(scene) {
    this.score = 0;
    this.lives = 3;
    this.scoreText = scene.add.text(16, 12, '', HUD_STYLE).setDepth(10);
    this.livesText = scene.add.text(16, 44, '', HUD_STYLE).setDepth(10);
    this.updateText();
  }

  addPoints(n) {
    this.score += n;
    this.updateText();
  }

  loseLife() {
    this.lives -= 1;
    this.updateText();
  }

  isOutOfLives() {
    return this.lives <= 0;
  }

  updateText() {
    this.scoreText.setText('Score: ' + this.score);
    this.livesText.setText('Lives: ' + this.lives);
  }
}
