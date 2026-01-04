import CoachService from '../src/services/CoachService.js';
import InputView from '../src/views/InputView.js';
import OutputView from '../src/views/OutputView.js';

jest.mock('../src/views/InputView.js');
jest.mock('../src/views/OutputView.js');

describe('CoachService 기능 테스트', () => {
  let coachService;

  beforeEach(() => {
    coachService = new CoachService();
    jest.clearAllMocks();
  });

  describe('코치 이름 입력 (getCoachNames)', () => {
    test('정상적인 입력을 받아 배열로 반환해야 한다', async () => {
      InputView.readStringWithMsg.mockResolvedValue('토미,제임스');

      const names = await coachService.getCoachNames();

      expect(names).toEqual(['토미', '제임스']);
    });

    test('유효하지 않은 입력(이름 길이 부족)이 들어오면 에러를 출력하고 재입력을 받아야 한다', async () => {
      InputView.readStringWithMsg.mockResolvedValueOnce('김').mockResolvedValueOnce('토미,제임스');

      const names = await coachService.getCoachNames();

      expect(OutputView.printError).toHaveBeenCalledWith(expect.stringContaining('코치의 이름은 최소 2글자'));
      expect(names).toEqual(['토미', '제임스']);
    });

    test('코치 인원이 부족하면(2명 미만) 에러를 출력해야 한다', async () => {
      InputView.readStringWithMsg.mockResolvedValueOnce('토미').mockResolvedValueOnce('토미,포코');

      await coachService.getCoachNames();

      expect(OutputView.printError).toHaveBeenCalledWith(expect.stringContaining('코치는 최소 2명'));
    });
  });

  describe('못 먹는 음식 입력 (getNoFoods)', () => {
    test('못 먹는 음식을 정상적으로 입력받아 배열로 반환해야 한다', async () => {
      const coachNames = ['토미', '제임스'];

      InputView.readStringWithMsg.mockResolvedValueOnce('우동,스시').mockResolvedValueOnce('');

      const noFoodsList = await coachService.getNoFoods(coachNames);

      expect(noFoodsList).toEqual([['우동', '스시'], ['']]);
    });

    test('못 먹는 음식이 2개를 초과하면 에러를 출력하고 재입력을 받아야 한다', async () => {
      const coachNames = ['토미'];

      InputView.readStringWithMsg.mockResolvedValueOnce('우동,스시,라멘').mockResolvedValueOnce('우동');
      const noFoodsList = await coachService.getNoFoods(coachNames);

      expect(OutputView.printError).toHaveBeenCalledWith(expect.stringContaining('최대 2개'));
      expect(noFoodsList).toEqual([['우동']]);
    });
  });
});
