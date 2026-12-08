// Runs the game: background, player, falling items, catching, levels and the HUD.
import Player from '../objects/Player.js';
import GoodItem from '../objects/GoodItem.js';
import BadItem from '../objects/BadItem.js';
import LevelManager from '../managers/LevelManager.js';
import ScoreManager from '../managers/ScoreManager.js';
import SoundManager from '../managers/SoundManager.js';

const GOOD_TEXTURES = ['bottle', 'can', 'paper'];
const BAD_TEXTURES = ['battery', 'glass'];
const LEVEL_COMPLETE_BONUS = 50;
const HUD_STYLE = { fontFamily: 'Arial', fontSize: '24px', fontStyle: 'bold', color: '#ffffff', stroke: '#000000', strokeThickness: 4 };

export default class GameScene extends Phaser.Scene {
  constructor() {
    super('GameScene');
    this.player = null;
    this.items = null;
    this.levelManager = null;
    this.scoreManager = null;
    this.soundManager = null;
    this.spawnTimer = null;
  }

  create() {
    this.gameEnded = false;
    this.background = null;
    this.spawnTimer = null;
    this.messageText = null;

    this.levelManager = new LevelManager();
    this.scoreManager = new ScoreManager(this);
    this.soundManager = new SoundManager(this);

    this.player = new Player(this, 400, 540);
    this.cursors = this.input.keyboard.createCursorKeys();
    this.items = this.physics.add.group();
    this.physics.add.overlap(this.player, this.items, this.handleCatch, null, this);

    this.levelText = this.add.text(400, 12, '', HUD_STYLE).setOrigin(0.5, 0).setDepth(10);
    this.createMuteButton();
    this.startLevel();
  }

  createMuteButton() {
    this.muteButton = this.add.text(784, 12, this.soundManager.muted ? 'Sound: OFF' : 'Sound: ON', {
      ...HUD_STYLE, fontSize: '18px', backgroundColor: '#00000088', padding: { x: 8, y: 4 }
    }).setOrigin(1, 0).setDepth(10).setInteractive({ useHandCursor: true });
    this.muteButton.on('pointerdown', () => {
      this.soundManager.toggleMute();
      this.muteButton.setText(this.soundManager.muted ? 'Sound: OFF' : 'Sound: ON');
      this.soundManager.play('click');
    });
  }

  startLevel() {
    const settings = this.levelManager.getSettings();
    const levelNumber = this.levelManager.levelNumber;

    if (this.background) {
      this.background.setTexture(settings.background);
    } else {
      this.background = this.add.image(400, 300, settings.background).setDepth(-1);
    }
    this.items.clear(true, true);
    this.updateLevelText();

    let message = 'Level ' + levelNumber;
    if (levelNumber > 1) {
      message = 'Level complete! +' + LEVEL_COMPLETE_BONUS + '\n' + message;
    }
    this.showMessage(message);

    if (this.spawnTimer) {
      this.spawnTimer.remove(false);
    }
    this.spawnTimer = this.time.addEvent({
      delay: settings.spawnDelay,
      callback: this.spawnItem,
      callbackScope: this,
      loop: true
    });
  }

  showMessage(text) {
    if (this.messageText) {
      this.messageText.destroy();
    }
    const message = this.add.text(400, 250, text, {
      fontFamily: 'Arial', fontSize: '48px', fontStyle: 'bold', color: '#ffeb3b', stroke: '#000000', strokeThickness: 8, align: 'center'
    }).setOrigin(0.5).setDepth(20);
    this.messageText = message;
    this.time.delayedCall(1500, () => {
      message.destroy();
      if (this.messageText === message) {
        this.messageText = null;
      }
    });
  }

  updateLevelText() {
    const settings = this.levelManager.getSettings();
    this.levelText.setText('Level ' + this.levelManager.levelNumber + '   Caught: ' + this.levelManager.catches + '/' + settings.goal);
  }

  spawnItem() {
    const settings = this.levelManager.getSettings();
    const x = Phaser.Math.Between(40, 760);
    let item;
    if (Math.random() < settings.badChance) {
      item = new BadItem(this, x, Phaser.Utils.Array.GetRandom(BAD_TEXTURES), settings.fallSpeed);
    } else {
      item = new GoodItem(this, x, Phaser.Utils.Array.GetRandom(GOOD_TEXTURES), settings.fallSpeed);
    }
    this.items.add(item);
    item.fall();
  }

  handleCatch(player, item) {
    if (this.gameEnded) {
      return;
    }
    const wasGoodItem = item.onCaught(this);
    item.destroy();

    if (this.scoreManager.isOutOfLives()) {
      this.endGame(false);
      return;
    }

    if (wasGoodItem) {
      this.levelManager.addCatch();
      this.updateLevelText();
      if (this.levelManager.isLevelComplete()) {
        this.scoreManager.addPoints(LEVEL_COMPLETE_BONUS);
        this.soundManager.play('level-up');
        if (this.levelManager.isLastLevel()) {
          this.endGame(true);
        } else {
          this.levelManager.nextLevel();
          this.startLevel();
        }
      }
    }
  }

  update() {
    if (this.gameEnded) {
      return;
    }
    this.player.update(this.cursors);
    this.items.getChildren().slice().forEach((item) => {
      if (item.y > 620) {
        item.destroy();
      }
    });
  }

  endGame(won) {
    this.gameEnded = true;
    if (this.spawnTimer) {
      this.spawnTimer.remove(false);
    }
    this.soundManager.play('game-over');
    this.scene.start('GameOverScene', { score: this.scoreManager.score, won: won });
  }
}
