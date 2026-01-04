import { Random } from '@woowacourse/mission-utils';
import MenuService from '../src/services/MenuService.js';

const mockRandoms = (numbers) => {
  Random.pickNumberInRange = jest.fn();
  numbers.reduce((acc, number) => {
    return acc.mockReturnValueOnce(number);
  }, Random.pickNumberInRange);
};

const mockShuffles = (rows) => {
  Random.shuffle = jest.fn();
  rows.reduce((acc, row) => {
    return acc.mockReturnValueOnce(row);
  }, Random.shuffle);
};

describe('MenuService 기능 테스트', () => {
  let menuService;

  beforeEach(() => {
    menuService = new MenuService();
  });

  describe('카테고리 추천 테스트', () => {
    test('랜덤 숫자에 맞춰 올바른 카테고리를 반환해야 한다 (1:일식 ~ 5:양식)', () => {
      mockRandoms([1, 2, 3, 4, 5]);

      expect(menuService.getRandomCategory()).toBe('일식');
      expect(menuService.getRandomCategory()).toBe('한식');
      expect(menuService.getRandomCategory()).toBe('중식');
      expect(menuService.getRandomCategory()).toBe('아시안');
      expect(menuService.getRandomCategory()).toBe('양식');
    });

    test('한 카테고리가 2번 초과 선택되면 재추첨해야 한다', () => {
      mockRandoms([1, 1, 1, 2]);

      expect(menuService.getRandomCategory()).toBe('일식');
      expect(menuService.getRandomCategory()).toBe('일식');
      expect(menuService.getRandomCategory()).toBe('한식');
    });
  });

  describe('메뉴 추천 테스트', () => {
    test('못 먹는 메뉴나 이미 먹은 메뉴는 제외하고 추천해야 한다', () => {
      const category = '한식';
      const noFoods = ['김밥'];
      const selectedFoods = ['불고기'];

      mockShuffles([
        [0], // 첫 번째 시도 (김밥)
        [6], // 두 번째 시도 (불고기)
        [4], // 세 번째 시도 (비빔밥)
      ]);

      const result = menuService.getRandomMenu(category, noFoods, selectedFoods);
      expect(result).toBe('비빔밥');
    });
  });
});
