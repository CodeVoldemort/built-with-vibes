// Plays sounds by name and turns mute on and off (the choice is remembered between scenes).
export default class SoundManager {
  constructor(scene) {
    this.scene = scene;
    this.muted = scene.registry.get('muted') === true;
    scene.sound.mute = this.muted;
  }

  play(key) {
    if (!this.muted) {
      this.scene.sound.play(key);
    }
  }

  toggleMute() {
    this.muted = !this.muted;
    this.scene.registry.set('muted', this.muted);
    this.scene.sound.mute = this.muted;
  }
}
