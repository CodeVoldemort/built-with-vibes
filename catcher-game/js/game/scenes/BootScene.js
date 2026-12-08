// Loads every image, sprite sheet and sound, creates the animations, then starts the menu.
export default class BootScene extends Phaser.Scene {
  constructor() {
    super('BootScene');
  }

  preload() {
    this.add.text(400, 300, 'Loading...', { fontFamily: 'Arial', fontSize: '28px', color: '#ffffff' }).setOrigin(0.5);

    this.load.image('level1-bg', 'assets/images/level1-bg.png');
    this.load.image('level2-bg', 'assets/images/level2-bg.png');
    this.load.image('level3-bg', 'assets/images/level3-bg.png');

    this.load.spritesheet('player', 'assets/images/sprites/player.png', { frameWidth: 48, frameHeight: 48 });
    this.load.image('bottle', 'assets/images/sprites/bottle.png');
    this.load.image('can', 'assets/images/sprites/can.png');
    this.load.image('paper', 'assets/images/sprites/paper.png');
    this.load.image('battery', 'assets/images/sprites/battery.png');
    this.load.image('glass', 'assets/images/sprites/glass.png');

    this.load.audio('catch', 'assets/audio/catch.mp3');
    this.load.audio('hurt', 'assets/audio/hurt.mp3');
    this.load.audio('level-up', 'assets/audio/level-up.mp3');
    this.load.audio('game-over', 'assets/audio/game-over.mp3');
    this.load.audio('click', 'assets/audio/click.mp3');
  }

  create() {
    if (!this.anims.exists('walk')) {
      this.anims.create({
        key: 'walk',
        frames: this.anims.generateFrameNumbers('player', { start: 1, end: 4 }),
        frameRate: 10,
        repeat: -1
      });
    }
    if (!this.anims.exists('idle')) {
      this.anims.create({
        key: 'idle',
        frames: [{ key: 'player', frame: 0 }],
        frameRate: 1
      });
    }
    this.scene.start('MenuScene');
  }
}
