import Player from './Player';
import Staff from '../weapons/Staff';

export default class Mage extends Player {
  constructor(position = 0, name = 'Маг') {
    super(position, name);
    this.life = 70;
    this.maxLife = 70;
    this.magic = 100;
    this.maxMagic = 100;
    this.attack = 5;
    this.agility = 8;
    this.description = 'Маг';
    this.weapon = new Staff();
  }

  takeDamage(damage) {
    if (this.magic > this.maxMagic / 2) {
      super.takeDamage(damage / 2);
      this.magic = Math.max(0, this.magic - 12);
    } else {
      super.takeDamage(damage);
    }
  }
}
