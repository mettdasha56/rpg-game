import Arm from '../weapons/Arm';
import Knife from '../weapons/Knife';

export default class Player {
  constructor(position = 0, name = 'Игрок') {
    this.life = 100;
    this.maxLife = 100;
    this.magic = 20;
    this.maxMagic = 20;
    this.speed = 1;
    this.attack = 10;
    this.agility = 5;
    this.luck = 10;
    this.description = 'Игрок';
    this.weapon = new Arm();
    this.position = position;
    this.name = name;
    this.report = null;
  }

  setReporter(handler) {
    this.report = handler;
  }

  notify(message) {
    if (this.report) {
      this.report(`${this.name}: ${message}`);
    }
  }

  getLuck() {
    return (Math.random() * 100 + this.luck) / 100;
  }

  getDamage(distance) {
    if (distance > this.weapon.range || distance <= 0) {
      return 0;
    }

    return ((this.attack + this.weapon.getDamage()) * this.getLuck()) / distance;
  }

  takeDamage(damage) {
    this.life = Math.max(0, this.life - Math.max(0, damage));
    this.notify(`получено урона ${damage.toFixed(1)}; здоровье ${this.life.toFixed(1)}`);
  }

  isDead() {
    return this.life === 0;
  }

  moveLeft(distance) {
    this.position -= Math.min(Math.abs(distance), this.speed);
    this.notify(`перемещение в позицию ${this.position}`);
  }

  moveRight(distance) {
    this.position += Math.min(Math.abs(distance), this.speed);
    this.notify(`перемещение в позицию ${this.position}`);
  }

  move(distance) {
    if (distance < 0) {
      this.moveLeft(distance);
    } else {
      this.moveRight(distance);
    }
  }

  isAttackBlocked() {
    return this.getLuck() > (100 - this.luck) / 100;
  }

  dodged() {
    return this.getLuck() > (100 - this.agility - this.speed * 3) / 100;
  }

  checkWeapon() {
    if (!this.weapon.isBroken()) {
      return;
    }

    if (this.weapon instanceof Arm) {
      return;
    }

    this.weapon = this.weapon instanceof Knife ? new Arm() : new Knife();
    this.notify(`оружие сломано, новое оружие: ${this.weapon.name}`);
  }

  takeAttack(damage) {
    if (this.isDead()) {
      return;
    }

    if (this.isAttackBlocked()) {
      this.weapon.takeDamage(damage);
      this.notify('блокирует удар оружием');
      this.checkWeapon();
    } else if (!this.dodged()) {
      this.takeDamage(damage);
    } else {
      this.notify('уклоняется от удара');
    }
  }

  tryAttack(enemy) {
    if (!enemy || enemy.isDead() || this.isDead()) {
      return false;
    }

    const samePosition = enemy.position === this.position;
    const distance = Math.max(1, Math.abs(this.position - enemy.position));
    if (distance > this.weapon.range) {
      this.notify(`не достаёт до ${enemy.name}`);
      return false;
    }

    this.weapon.takeDamage(10 * this.getLuck());
    const damage = this.getDamage(distance);
    if (samePosition) {
      enemy.moveRight(1);
    }
    this.notify(`атакует ${enemy.name} (${damage.toFixed(1)} урона)`);
    enemy.takeAttack(samePosition ? damage * 2 : damage);
    this.checkWeapon();
    return true;
  }

  chooseEnemy(players) {
    const enemies = players.filter((player) => player !== this && !player.isDead());
    if (enemies.length === 0) {
      return null;
    }

    return enemies.reduce((weakest, player) => (
      player.life < weakest.life ? player : weakest
    ));
  }

  moveToEnemy(enemy) {
    if (!enemy) {
      return;
    }

    this.move(enemy.position - this.position);
  }

  turn(players) {
    if (this.isDead()) {
      return;
    }

    const enemy = this.chooseEnemy(players);
    if (!enemy) {
      return;
    }

    this.moveToEnemy(enemy);
    this.tryAttack(enemy);
  }
}
