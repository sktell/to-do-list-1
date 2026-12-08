import { Screen } from '@/components/Screen';
import { Text } from 'react-native';
import { colors } from '@/constants/theme';

// 메인 탭: 오늘의 할 일 목록 (CRUD + 알림 설정은 2주차에 구현)
export default function TodayScreen() {
  return (
    <Screen title="오늘의 할 일">
      <Text style={{ color: colors.textMuted }}>아직 할 일이 없습니다.</Text>
    </Screen>
  );
}
