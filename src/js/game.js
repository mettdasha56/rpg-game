import Warrior from './characters/Warrior';
import Archer from './characters/Archer';
import Mage from './characters/Mage';
import Dwart from './characters/Dwart';
import Crossbowman from './characters/Crossbowman';
import Demourge from './characters/Demourge';

export default function play() {
  const characters = [
    new Warrior(),
    new Archer(),
    new Mage(),
    new Dwart(),
    new Crossbowman(),
    new Demourge(),
  ];

  const status = document.getElementById('game-status');
  if (status) {
    status.textContent = `Модули работают: загружено ${characters.length} персонажей.`;
  }

  return characters;
}
