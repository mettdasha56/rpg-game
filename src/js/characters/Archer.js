import Player from './Player';
import Bow from '../weapons/Bow';

export default class Archer extends Player {
  constructor(position = 0, name = 'Лучник') {
    super(position, name);
    this.life = 80;
    this.maxLife = 80;
    this.magic = 35;
    this.maxMagic = 35;
    this.attack = 5;
    this.agility = 10;
    this.description = 'Лучник';
    this.weapon = new Bow();
  }

  getDamage(distance) {
    if (distance <= 0 || distance > this.weapon.range) {
      return 0;
    }

    return ((this.attack + this.weapon.getDamage()) * this.getLuck() * distance)
      / this.weapon.range;
  }
}
