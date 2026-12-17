import Warrior from './characters/Warrior';
import Archer from './characters/Archer';
import Mage from './characters/Mage';
import Dwarf from './characters/Dwart';
import Crossbowman from './characters/Crossbowman';
import Demiurge from './characters/Demourge';

export function createPlayers() {
  return [
    new Warrior(0, 'Алёша Попович'),
    new Archer(2, 'Леголас'),
    new Mage(4, 'Гендальф'),
    new Dwarf(6, 'Торин'),
    new Crossbowman(8, 'Робин'),
    new Demiurge(10, 'Мерлин'),
  ];
}

export function play(players = createPlayers()) {
  let rounds = 0;
  const history = [];
  players.forEach((player) => {
    player.setReporter((message) => {
      if (history.length < 150) {
        history.push(message);
      }
    });
  });
  const maxRounds = 2000;

  while (players.filter((player) => !player.isDead()).length > 1 && rounds < maxRounds) {
    const fighters = players.filter((player) => !player.isDead());
    fighters.forEach((fighter) => fighter.turn(fighters));
    rounds += 1;
  }

  const remaining = players.filter((player) => !player.isDead());
  const winner = remaining.length === 1 ? remaining[0] : null;

  if (typeof document !== 'undefined') {
    const status = document.getElementById('game-status');
    if (status) {
      status.textContent = winner
        ? `Победитель: ${winner.name} (${winner.description}). Ходов: ${rounds}.`
        : 'Ничья: победителя определить не удалось.';
    }

    const battleList = document.getElementById('battle-events');
    if (battleList) {
      history.forEach((message) => {
        const line = document.createElement('li');
        line.textContent = message;
        battleList.appendChild(line);
      });
    }
  }

  return winner;
}
