// Parent class for anything that falls: appears at the top and falls at the level's speed.
export default class FallingItem extends Phaser.Physics.Arcade.Sprite {
  constructor(scene, x, texture, fallSpeed) {
    super(scene, x, -20, texture);
    scene.add.existing(this);
    scene.physics.add.existing(this);
    this.fallSpeed = fallSpeed;
  }

  // Called after the item is in the group, because adding to a group can reset velocity.
  fall() {
    this.setVelocityY(this.fallSpeed);
  }

  onCaught() {
    // Each child class decides what happens when it is caught.
    return false;
  }
}
