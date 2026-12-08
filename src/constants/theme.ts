// 앱 전역 디자인 토큰. 색상·간격은 여기서만 정의하고 컴포넌트에서 직접 값을 쓰지 않는다.
export const colors = {
  primary: '#4F46E5',
  background: '#F8FAFC',
  surface: '#FFFFFF',
  text: '#0F172A',
  textMuted: '#64748B',
  border: '#E2E8F0',
  success: '#22C55E',
  danger: '#EF4444',
} as const;

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
} as const;

export const radius = {
  md: 12,
} as const;
