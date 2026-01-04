export const INPUT_MESSAGE = Object.freeze({
  COUCH_NAMES: `코치의 이름을 입력해 주세요. (, 로 구분)\n`,
  COUCH_NO_EAT: (name) => `${name}(이)가 못 먹는 메뉴를 입력해 주세요.\n`,
});

export const OUTPUT_MESSAGE = Object.freeze({
  START: '점심 메뉴 추천을 시작합니다.\n\n',
  RESULT_INFORM: '메뉴 추천 결과입니다.',
  RESULT_HEADER: '[ 구분 | 월요일 | 화요일 | 수요일 | 목요일 | 금요일 ]',
  RESULT_CATEGORY: (categories) => `[ 카테고리 | ${categories.join(' | ')} ]`,
  RESULT_COACH: (name, menus) => `[ ${name} | ${menus.join(' | ')} ]`,
  END: '\n추천을 완료했습니다.\n',
});
