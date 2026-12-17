import Weapon from '../src/js/weapons/Weapon';
import Arm from '../src/js/weapons/Arm';
import Bow from '../src/js/weapons/Bow';
import Sword from '../src/js/weapons/Sword';
import Knife from '../src/js/weapons/Knife';
import Staff from '../src/js/weapons/Staff';
import LongBow from '../src/js/weapons/LongBow';
import Axe from '../src/js/weapons/Axe';
import StormStaff from '../src/js/weapons/StormStaff';
import Player from '../src/js/characters/Player';
import Warrior from '../src/js/characters/Warrior';
import Archer from '../src/js/characters/Archer';
import Mage from '../src/js/characters/Mage';
import Dwarf from '../src/js/characters/Dwart';
import Crossbowman from '../src/js/characters/Crossbowman';
import Demiurge from '../src/js/characters/Demourge';
import { createPlayers, play } from '../src/js/game';

describe('Weapon and derived weapons', () => {
  test('Weapon stores properties and clamps damage', () => {
    const weapon = new Weapon('Старый меч', 20, 10, 1);
    expect(weapon).toMatchObject({ name: 'Старый меч', attack: 20, initDurability: 10, range: 1 });
    weapon.takeDamage(5);
    expect(weapon.durability).toBe(5);
    weapon.takeDamage(50);
    expect(weapon.durability).toBe(0);
    expect(weapon.getDamage()).toBe(0);
    expect(weapon.isBroken()).toBe(true);
  });

  test('Damage is full above 30%, half below, zero when broken', () => {
    const bow = new Bow();
    expect(bow.getDamage()).toBe(10);
    bow.takeDamage(140);
    expect(bow.getDamage()).toBe(10);
    bow.takeDamage(10);
    expect(bow.getDamage()).toBe(5);
    bow.takeDamage(1000);
    expect(bow.getDamage()).toBe(0);
  });

  test('Arm cannot be broken', () => {
    const arm = new Arm();
    arm.takeDamage(10000);
    expect(arm.durability).toBe(Infinity);
    expect(arm.getDamage()).toBe(1);
    expect(arm.isBroken()).toBe(false);
  });

  test('Every weapon has the specified properties', () => {
    expect(new Sword()).toMatchObject({ name: 'Меч', attack: 25, durability: 500, range: 1 });
    expect(new Knife()).toMatchObject({ name: 'Нож', attack: 5, durability: 300, range: 1 });
    expect(new Staff()).toMatchObject({ name: 'Посох', attack: 8, durability: 300, range: 2 });
    expect(new LongBow()).toMatchObject({ name: 'Длинный лук', attack: 15, durability: 200, range: 4 });
    expect(new Axe()).toMatchObject({ name: 'Секира', attack: 27, durability: 800, initDurability: 800 });
    expect(new StormStaff()).toMatchObject({ name: 'Посох Бури', attack: 10, durability: 300, range: 3 });
  });
});

describe('Player and character inheritance', () => {
  test('base player defaults and distance rules', () => {
    const hero = new Player(10, 'Бэтмен');
    expect(hero).toMatchObject({
      life: 100, magic: 20, speed: 1, attack: 10, agility: 5, luck: 10,
      description: 'Игрок', position: 10, name: 'Бэтмен',
    });
    expect(hero.weapon).toBeInstanceOf(Arm);
    hero.getLuck = () => 1;
    expect(hero.getDamage(1)).toBe(11);
    expect(hero.getDamage(2)).toBe(0);
    expect(hero.getDamage(0)).toBe(0);
    hero.takeDamage(1000);
    expect(hero.life).toBe(0);
    expect(hero.isDead()).toBe(true);
    hero.takeDamage(10);
    expect(hero.life).toBe(0);
  });

  test('getLuck uses random value', () => {
    const random = jest.spyOn(Math, 'random').mockReturnValue(0.5);
    const player = new Player();
    expect(player.getLuck()).toBeCloseTo(0.6);
    random.mockRestore();
  });

  test('derived classes have required statistics and weapons', () => {
    expect(new Warrior()).toMatchObject({ life: 120, speed: 2, description: 'Воин' });
    expect(new Archer()).toMatchObject({ life: 80, magic: 35, attack: 5, agility: 10 });
    expect(new Mage()).toMatchObject({ life: 70, magic: 100, attack: 5, agility: 8 });
    expect(new Dwarf()).toMatchObject({ life: 130, attack: 15, luck: 20, description: 'Гном' });
    expect(new Crossbowman()).toMatchObject({ life: 85, attack: 8, agility: 20, luck: 15 });
    expect(new Demiurge()).toMatchObject({ life: 80, magic: 120, attack: 6, luck: 12 });
    expect(new Warrior().weapon).toBeInstanceOf(Sword);
    expect(new Archer().weapon).toBeInstanceOf(Bow);
    expect(new Mage().weapon).toBeInstanceOf(Staff);
    expect(new Dwarf().weapon).toBeInstanceOf(Axe);
    expect(new Crossbowman().weapon).toBeInstanceOf(LongBow);
    expect(new Demiurge().weapon).toBeInstanceOf(StormStaff);
  });

  test('warrior spends mana on lucky low-health hits', () => {
    const warrior = new Warrior();
    warrior.life = 50;
    warrior.getLuck = () => 0.9;
    warrior.takeDamage(5);
    expect(warrior.life).toBe(50);
    expect(warrior.magic).toBe(15);
    warrior.magic = 0;
    warrior.takeDamage(5);
    expect(warrior.life).toBe(45);
    warrior.getLuck = () => 0.1;
    warrior.magic = 10;
    warrior.takeDamage(5);
    expect(warrior.life).toBe(40);
  });

  test('mage shields with mana while it is over half', () => {
    const mage = new Mage();
    mage.takeDamage(50);
    expect(mage.life).toBe(45);
    expect(mage.magic).toBe(88);
    mage.magic = 50;
    mage.takeDamage(20);
    expect(mage.life).toBe(25);
  });

  test('archer damage increases with distance within bow reach', () => {
    const archer = new Archer();
    archer.getLuck = () => 1;
    expect(archer.getDamage(1)).toBe(5);
    expect(archer.getDamage(3)).toBe(15);
    expect(archer.getDamage(4)).toBe(0);
  });

  test('every sixth hit is reduced for a lucky dwarf', () => {
    const dwarf = new Dwarf();
    dwarf.getLuck = () => 0.6;
    for (let i = 0; i < 5; i += 1) dwarf.takeDamage(5);
    dwarf.takeDamage(10);
    expect(dwarf.life).toBe(100);
  });

  test('unlucky sixth hit is not reduced', () => {
    const dwarf = new Dwarf();
    dwarf.getLuck = () => 0.1;
    for (let i = 0; i < 6; i += 1) dwarf.takeDamage(10);
    expect(dwarf.life).toBe(70);
  });

  test('demiurge deals 1.5x when lucky and has mana', () => {
    const demiurge = new Demiurge();
    demiurge.getLuck = () => 1;
    expect(demiurge.getDamage(1)).toBe(24);
    demiurge.magic = 0;
    expect(demiurge.getDamage(1)).toBe(16);
    demiurge.magic = 100;
    demiurge.getLuck = () => 0.4;
    expect(demiurge.getDamage(1)).toBeCloseTo(6.4);
    expect(demiurge.getDamage(4)).toBe(0);
  });
});

describe('Movement and battles', () => {
  test('movement never exceeds player speed', () => {
    const hero = new Warrior(6);
    hero.moveLeft(5);
    expect(hero.position).toBe(4);
    hero.moveRight(2);
    expect(hero.position).toBe(6);
    hero.move(-1);
    expect(hero.position).toBe(5);
    hero.move(1);
    expect(hero.position).toBe(6);
  });

  test('blocking and dodging respond to luck', () => {
    const hero = new Player();
    hero.getLuck = () => 1;
    expect(hero.isAttackBlocked()).toBe(true);
    expect(hero.dodged()).toBe(true);
    hero.getLuck = () => 0;
    expect(hero.isAttackBlocked()).toBe(false);
    expect(hero.dodged()).toBe(false);
  });

  test('block affects weapon, successful dodge prevents damage', () => {
    const hero = new Warrior();
    hero.isAttackBlocked = () => true;
    hero.takeAttack(10);
    expect(hero.life).toBe(120);
    expect(hero.weapon.durability).toBe(490);
    hero.isAttackBlocked = () => false;
    hero.dodged = () => true;
    hero.takeAttack(10);
    expect(hero.life).toBe(120);
    hero.dodged = () => false;
    hero.takeAttack(10);
    expect(hero.life).toBe(110);
  });

  test('weapon degrades Sword -> Knife -> Arm', () => {
    const hero = new Warrior();
    hero.weapon.takeDamage(500);
    hero.checkWeapon();
    expect(hero.weapon).toBeInstanceOf(Knife);
    hero.weapon.takeDamage(300);
    hero.checkWeapon();
    expect(hero.weapon).toBeInstanceOf(Arm);
    hero.checkWeapon();
    expect(hero.weapon).toBeInstanceOf(Arm);
  });

  test('out-of-range attacks do nothing', () => {
    const warrior = new Warrior(0);
    const enemy = new Archer(3);
    expect(warrior.tryAttack(enemy)).toBe(false);
    expect(enemy.life).toBe(80);
  });

  test('direct strike hurts and wears the weapon', () => {
    const warrior = new Warrior(0);
    const enemy = new Archer(1);
    warrior.getLuck = () => 1;
    enemy.isAttackBlocked = () => false;
    enemy.dodged = () => false;
    warrior.tryAttack(enemy);
    expect(enemy.life).toBe(45);
    expect(warrior.weapon.durability).toBe(490);
  });

  test('same-position hit knocks enemy right and deals double damage', () => {
    const warrior = new Warrior(0);
    const enemy = new Archer(0);
    warrior.getLuck = () => 1;
    enemy.isAttackBlocked = () => false;
    enemy.dodged = () => false;
    warrior.tryAttack(enemy);
    expect(enemy.life).toBe(10);
    expect(enemy.position).toBe(1);
  });

  test('choose weakest living enemy and move towards him', () => {
    const hero = new Warrior(0);
    const weak = new Archer(5);
    const strong = new Mage(7);
    weak.life = 2;
    expect(hero.chooseEnemy([hero, strong, weak])).toBe(weak);
    hero.moveToEnemy(weak);
    expect(hero.position).toBe(2);
    strong.life = 0;
    weak.life = 0;
    expect(hero.chooseEnemy([hero, strong, weak])).toBeNull();
  });

  test('turn selects, approaches and attacks', () => {
    const hero = new Warrior(0);
    const enemy = new Archer(3);
    hero.getLuck = () => 1;
    enemy.isAttackBlocked = () => false;
    enemy.dodged = () => false;
    hero.turn([hero, enemy]);
    expect(hero.position).toBe(2);
    expect(enemy.life).toBeLessThan(80);
  });

  test('play determines winner with two predictable opponents', () => {
    const warrior = new Warrior(0, 'Победитель');
    const mage = new Mage(1, 'Проигравший');
    warrior.getLuck = () => 1;
    mage.getLuck = () => 0;
    mage.isAttackBlocked = () => false;
    mage.dodged = () => false;
    warrior.isAttackBlocked = () => true;
    const winner = play([warrior, mage]);
    expect(winner).toBe(warrior);
  });

  test('game creates all six combat classes', () => {
    const players = createPlayers();
    expect(players).toHaveLength(6);
    expect(players[0]).toBeInstanceOf(Warrior);
    expect(players[1]).toBeInstanceOf(Archer);
    expect(players[2]).toBeInstanceOf(Mage);
    expect(players[3]).toBeInstanceOf(Dwarf);
    expect(players[4]).toBeInstanceOf(Crossbowman);
    expect(players[5]).toBeInstanceOf(Demiurge);
  });
});
