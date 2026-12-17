import Mage from './Mage';
import StormStaff from '../weapons/StormStaff';

// The filename follows the earlier Webpack homework (Demourge.js).
// The class name follows the final RPG specification (Demiurge).
export default class Demiurge extends Mage {
  constructor(position = 0, name = 'Демиург') {
    super(position, name);
    this.life = 80;
    this.maxLife = 80;
    this.magic = 120;
    this.maxMagic = 120;
    this.attack = 6;
    this.luck = 12;
    this.description = 'Демиург';
    this.weapon = new StormStaff();
  }

  getDamage(distance) {
    if (distance <= 0 || distance > this.weapon.range) {
      return 0;
    }

    const luck = this.getLuck();
    const damage = ((this.attack + this.weapon.getDamage()) * luck) / distance;
    return this.magic > 0 && luck > 0.6 ? damage * 1.5 : damage;
  }
}
