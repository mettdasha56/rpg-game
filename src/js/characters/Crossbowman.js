import Archer from './Archer';
import LongBow from '../weapons/LongBow';

export default class Crossbowman extends Archer {
  constructor(position = 0, name = 'Арбалетчик') {
    super(position, name);
    this.life = 85;
    this.maxLife = 85;
    this.attack = 8;
    this.agility = 20;
    this.luck = 15;
    this.description = 'Арбалетчик';
    this.weapon = new LongBow();
  }
}
