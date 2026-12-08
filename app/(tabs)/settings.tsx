import { Text } from 'react-native';
import { Screen } from '@/components/Screen';
import { colors } from '@/constants/theme';

// 설정 탭: 알림 권한 상태, 데이터 관리 (7주차 이후 구현)
export default function SettingsScreen() {
  return (
    <Screen title="설정">
      <Text style={{ color: colors.textMuted }}>설정 항목이 준비 중입니다.</Text>
    </Screen>
  );
}
