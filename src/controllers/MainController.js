import { OUTPUT_MESSAGE } from '../constants/messages.js';
import OutputView from '../views/OutputView.js';

import CoachController from './CoachController.js';
import MenuController from './MenuController.js';

class MainController {
  #coachController;
  #menuController;

  constructor() {
    this.#coachController = new CoachController();
    this.#menuController = new MenuController();
  }

  async run() {
    // 1. 시작 메시지 출력
    OutputView.printMessage(OUTPUT_MESSAGE.START);

    // 2. 코치 정보 입력 및 저장
    const coaches = await this.#coachController.run();

    // 3. 메뉴 추천 및 결과 저장
    const menuCategoryResult = await this.#menuController.run(coaches);

    // 4. 결과 출력
    this.#showResult(coaches, menuCategoryResult);

    // 5. 마무리 메시지 출력
    // OutputView.printMessage(OUTPUT_MESSAGE.END);
  }

  #showResult(coaches, menuCategoryResult) {
    OutputView.printMessage(OUTPUT_MESSAGE.RESULT_INFORM);
    OutputView.printMessage(OUTPUT_MESSAGE.RESULT_HEADER);
    OutputView.printMessage(OUTPUT_MESSAGE.RESULT_CATEGORY(menuCategoryResult));
    for (const coach of coaches) {
      const coachInform = coach.getCoachInform();
      OutputView.printMessage(OUTPUT_MESSAGE.RESULT_COACH(coachInform.name, coachInform.selectedFoods));
    }
    OutputView.printMessage(OUTPUT_MESSAGE.END);
  }
}

export default MainController;
