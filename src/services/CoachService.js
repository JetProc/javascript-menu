// 코치 정보 입력 및 문자열 검증을 다룸

import { INPUT_MESSAGE } from '../constants/messages.js';
import { endsWith, isInputEmpty, startsWith } from '../validate/defaultValidator.js';
import InputView from '../views/InputView.js';
import OutputView from '../views/OutputView.js';

class CoachService {
  // 1. 코치 이름 입력 - 값 입력
  getCoachNames() {
    return this.#readInputWithValidation(INPUT_MESSAGE.COUCH_NAMES, (input) => this.#validateCoachNames(input));
  }

  // 1. 코치 이름 입력 - 입력 문자열 검증
  #validateCoachNames(coachNames) {
    if (isInputEmpty(coachNames) || startsWith(coachNames, ',') || endsWith(coachNames, ',')) {
      throw new Error('잘못된 입력값 형식입니다.');
    }
    const splitNames = coachNames.split(',');
    if (splitNames.length < 2 || splitNames.length > 5) {
      throw new Error('코치는 최소 2명, 최대 5명까지 식사를 함께 해야합니다.');
    }
    // 개별 이름 유효성 검사
    splitNames.forEach((name) => this.#validateCoachName(name));

    // 검증 완료 후 코치 이름 배열 return
    return splitNames;
  }

  // 1. 코치 이름 입력 - 코치 이름 유효성 검증
  #validateCoachName(coachName) {
    if (coachName.length < 2 || coachName.length > 4) {
      throw new Error('코치의 이름은 최소 2글자, 최대 4글자여야 합니다.');
    }
  }

  // 2. 코치가 못 먹는 음식 입력 - 값 입력
  async getNoFoods(coachNames) {
    const noFoodsList = [];
    for (const coachName of coachNames) {
      const noFoods = await this.#readInputWithValidation(INPUT_MESSAGE.COUCH_NO_EAT(coachName), (input) =>
        this.#validateNoFoods(input)
      );

      noFoodsList.push(noFoods);
    }

    return noFoodsList;
  }

  // 2. 코치가 못 먹는 음식 입력 - 입력 문자열 검증
  #validateNoFoods(foods) {
    if (startsWith(foods, ',') || endsWith(foods, ',')) {
      throw new Error('잘못된 입력값 형식입니다.');
    }
    const parts = foods.split(',');
    if (parts.length > 2) {
      throw new Error('각 코치는 최소 0개, 최대 2개의 못 먹는 메뉴가 있어야 합니다.');
    }

    //검증 완료 후 음식 배열 return
    return parts;
  }

  // 검증 함수가 true일 때까지 반복 입력
  async #readInputWithValidation(readMsg, validateFunc) {
    while (true) {
      try {
        const input = await InputView.readStringWithMsg(readMsg);
        return validateFunc(input.trim());
      } catch (error) {
        OutputView.printError(error.message);
      }
    }
  }
}

export default CoachService;
