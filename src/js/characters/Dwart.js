import Warrior from './Warrior';
import Axe from '../weapons/Axe';

// The filename follows the earlier Webpack homework (Dwart.js).
// The class name follows the final RPG specification (Dwarf).
export default class Dwarf extends Warrior {
  constructor(position = 0, name = 'Гном') {
    super(position, name);
    this.life = 130;
    this.maxLife = 130;
    this.attack = 15;
    this.luck = 20;
    this.description = 'Гном';
    this.weapon = new Axe();
    this.hitsReceived = 0;
  }

  takeDamage(damage) {
    this.hitsReceived += 1;
    const sixthHit = this.hitsReceived % 6 === 0;
    const reducedDamage = sixthHit && this.getLuck() > 0.5 ? damage / 2 : damage;
    super.takeDamage(reducedDamage);
  }
}
