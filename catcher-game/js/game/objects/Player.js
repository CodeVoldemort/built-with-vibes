// The player character: moves with the arrow keys, plays walk/idle animations, flashes red when hurt.
export default class Player extends Phaser.Physics.Arcade.Sprite {
  constructor(scene, x, y) {
    super(scene, x, y, 'player');
    scene.add.existing(this);
    scene.physics.add.existing(this);

    this.speed = 300;
    this.setScale(1.5);
    this.setCollideWorldBounds(true);
    this.setDepth(5);
    this.play('idle');
  }

  update(cursors) {
    if (cursors.left.isDown) {
      this.setVelocityX(-this.speed);
      this.setFlipX(true);
      this.play('walk', true);
    } else if (cursors.right.isDown) {
      this.setVelocityX(this.speed);
      this.setFlipX(false);
      this.play('walk', true);
    } else {
      this.setVelocityX(0);
      this.play('idle', true);
    }
  }

  flash() {
    this.setTint(0xff0000);
    this.scene.time.delayedCall(300, () => {
      this.clearTint();
    });
  }
}
