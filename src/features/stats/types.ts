// 통계 도메인 타입. 달성 판정 기준은 아직 확정 전이므로 값은 계산 함수에서 채운다.
export interface DailyResult {
  dateKey: string; // YYYY-MM-DD
  total: number; // 그날 예정된 할 일 수
  done: number; // 완료한 할 일 수
  isGoalMet: boolean; // "목표를 지킨 날" 여부
}

export interface PeriodRate {
  from: string; // YYYY-MM-DD
  to: string; // YYYY-MM-DD
  successPercent: number; // 0~100, 소수점 반올림
}
