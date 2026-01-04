import { endsWith, isInputEmpty, startsWith } from '../validate/defaultValidator.js';

class Coach {
  #coachName;
  #noFoods;
  #selectedFoods;

  constructor(coachName, coachNoFoods) {
    this.#coachName = coachName;
    this.#noFoods = coachNoFoods;
    this.#selectedFoods = [];
  }

  // setSelectedFoods(foods) {
  //   this.#validateSelectedFood(food);
  // }

  getCoachInform() {
    return {
      name: this.#coachName,
      noFoods: this.#noFoods,
      selectedFoods: this.#selectedFoods,
    };
  }

  setMenu(menu) {
    this.#selectedFoods.push(menu);
  }
}

export default Coach;
