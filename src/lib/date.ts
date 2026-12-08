// 로컬 타임존 기준 날짜 키(YYYY-MM-DD). DB의 date_key 컬럼과 동일한 형식이다.
// toISOString()은 UTC라서 자정 근처에 날짜가 하루 밀리므로 사용하지 않는다.
export function toDateKey(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function todayKey(): string {
  return toDateKey(new Date());
}
