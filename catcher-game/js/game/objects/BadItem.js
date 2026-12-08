// A bad item: when caught it costs a life, plays the ouch sound and flashes the player.
import FallingItem from './FallingItem.js';

export default class BadItem extends FallingItem {
  onCaught(scene) {
    scene.scoreManager.loseLife();
    scene.soundManager.play('hurt');
    scene.player.flash();
    return false;
  }
}
