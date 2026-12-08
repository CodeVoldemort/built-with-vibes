// Title screen with how to play and a Play button (or a log-in message if nobody is logged in).
import SoundManager from '../managers/SoundManager.js';
import UserStore from '../../site/UserStore.js';

export default class MenuScene extends Phaser.Scene {
  constructor() {
    super('MenuScene');
  }

  create() {
    this.add.image(400, 300, 'level1-bg');
    this.add.rectangle(400, 300, 640, 440, 0x000000, 0.45);

    this.add.text(400, 130, 'Recycling Hero', {
      fontFamily: 'Arial', fontSize: '56px', fontStyle: 'bold', color: '#ffffff', stroke: '#1b5e20', strokeThickness: 8
    }).setOrigin(0.5);

    const howToPlay = [
      'How to play',
      'Use the LEFT and RIGHT arrow keys to move.',
      'Catch the bottles, cans and paper: +10 points.',
      'Avoid batteries and broken glass: you lose a life.',
      'Catch 15 good items to finish a level. Beat 3 levels to win!'
    ];
    this.add.text(400, 280, howToPlay, {
      fontFamily: 'Arial', fontSize: '20px', color: '#ffffff', align: 'center', lineSpacing: 10
    }).setOrigin(0.5);

    const user = UserStore.getCurrentUser();
    if (!user) {
      this.add.text(400, 440, 'Please log in to play.\nUse the Login link at the top of the page.', {
        fontFamily: 'Arial', fontSize: '24px', fontStyle: 'bold', color: '#ffeb3b', align: 'center'
      }).setOrigin(0.5);
      return;
    }

    this.add.text(400, 405, 'Player: ' + user, { fontFamily: 'Arial', fontSize: '20px', color: '#ffeb3b' }).setOrigin(0.5);

    const soundManager = new SoundManager(this);
    const playButton = this.add.text(400, 475, ' PLAY ', {
      fontFamily: 'Arial', fontSize: '40px', fontStyle: 'bold', color: '#ffffff', backgroundColor: '#2e7d32', padding: { x: 20, y: 8 }
    }).setOrigin(0.5).setInteractive({ useHandCursor: true });

    playButton.on('pointerover', () => playButton.setBackgroundColor('#43a047'));
    playButton.on('pointerout', () => playButton.setBackgroundColor('#2e7d32'));
    playButton.on('pointerdown', () => {
      soundManager.play('click');
      this.scene.start('GameScene');
    });
  }
}
