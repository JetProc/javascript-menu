import { Random } from '@woowacourse/mission-utils';
import { MENU } from '../constants/menu.js';

class MenuService {
  #menu;

  constructor() {
    this.#menu = MENU.map((category) => ({
      ...category,
      count: 0, //해당 카테고리가 선택된 횟수 count
    }));
  }

  getRandomCategory() {
    const randomNumIdx = Random.pickNumberInRange(1, 5) - 1;
    const randomMenuObject = this.#menu[randomNumIdx];
    if (randomMenuObject.count < 2) {
      this.#menu[randomNumIdx].count += 1;
      return randomMenuObject.category;
    }
    return this.getRandomCategory();
  }

  getRandomMenu(category, coachNoFoods, coachSelectedFoods) {
    const menus = this.#menu.filter((menuObj) => menuObj.category === category)[0].menu;
    const availableMenus = menus.filter((m) => !coachNoFoods.includes(m) && !coachSelectedFoods.includes(m));
    if (availableMenus.length === 0) {
      throw new Error('추천 가능한 메뉴가 없습니다.');
    }
    const menuIdxArray = Array.from({ length: availableMenus.length }, (v, i) => i);
    const selectMenuIdx = Random.shuffle(menuIdxArray)[0];
    return availableMenus[selectMenuIdx];
  }
}
export default MenuService;
