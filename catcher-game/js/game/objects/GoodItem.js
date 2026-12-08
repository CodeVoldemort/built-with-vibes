// A good item: when caught it adds points. Returns true so GameScene counts it towards the level goal.
import FallingItem from './FallingItem.js';

export default class GoodItem extends FallingItem {
  constructor(scene, x, texture, fallSpeed) {
    super(scene, x, texture, fallSpeed);
    this.points = 10;
  }

  onCaught(scene) {
    scene.scoreManager.addPoints(this.points);
    scene.soundManager.play('catch');
    return true;
  }
}
