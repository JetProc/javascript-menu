import { Console } from '@woowacourse/mission-utils';

const OutputView = {
  printMessage(message) {
    Console.print(message);
  },

  printError(errorMessage) {
    Console.print(`[ERROR] ${errorMessage}`);
  },
};

export default OutputView;
