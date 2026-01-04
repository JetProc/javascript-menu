import MainController from './controllers/MainController.js';
import OutputView from './views/OutputView.js';

class App {
  async play() {
    try {
      const mainController = new MainController();
      await mainController.run();
    } catch (error) {
      OutputView.printError(error.message);
      throw error;
    }
  }
}

export default App;
