import { Text } from 'react-native';
import { Screen } from '@/components/Screen';
import { colors } from '@/constants/theme';

// 통계 탭: 달력 잔디 / 스트릭 / 주간·월간 성공률 (5~6주차에 구현)
export default function StatsScreen() {
  return (
    <Screen title="통계">
      <Text style={{ color: colors.textMuted }}>통계는 곧 제공됩니다.</Text>
    </Screen>
  );
}
