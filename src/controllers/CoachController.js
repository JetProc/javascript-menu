import Coach from '../models/Coach.js';
import CoachService from '../services/CoachService.js';

class CoachController {
  #coaches;

  constructor() {
    this.#coaches = [];
  }

  async run() {
    // 0. 코치 관련 로직을 다루는 coachService 생성
    const coachService = new CoachService();

    // 1. 코치 이름 입력
    const coachNames = await coachService.getCoachNames();

    // 2. 코치가 못 먹는 음식 입력
    const coachNoFoods = await coachService.getNoFoods(coachNames);

    // 3. 코치 모델 생성
    this.#coaches = this.#generateCoaches(coachNames, coachNoFoods);

    return this.#coaches;
  }

  // 코치 모델 생성
  #generateCoaches(coachNames, coachNoFoods) {
    return coachNames.map((name, idx) => new Coach(name, coachNoFoods[idx]));
  }
}

export default CoachController;
