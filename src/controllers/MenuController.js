import MenuService from '../services/MenuService.js';

class MenuController {
  #dayCounter;
  #category;

  constructor() {
    this.#dayCounter = 0;
    this.#category = [];
  }

  async run(coaches) {
    const menuService = new MenuService();

    //월화수목금 총 5번 반복
    while (this.#dayCounter < 5) {
      //해당 요일의 랜덤 카테고리 선택
      const todayCategory = menuService.getRandomCategory();
      this.#category.push(todayCategory);
      coaches.map((coach) => {
        //코치 이름, 코치의 못 먹는 음식, 이미 선택된 음식 정보 가져오기
        const coachInform = coach.getCoachInform();

        //유효한 랜덤 메뉴 선택
        const validMenu = menuService.getRandomMenu(todayCategory, coachInform.noFoods, coachInform.selectedFoods);

        //코치의 메뉴 정보 업데이트
        coach.setMenu(validMenu);
      });

      this.#dayCounter += 1;
    }

    return this.#category;
  }
}

export default MenuController;
