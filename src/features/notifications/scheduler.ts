import * as Notifications from 'expo-notifications';
import { Platform } from 'react-native';

// 포그라운드에서도 알림 배너를 보여준다.
export function configureNotificationHandler(): void {
  Notifications.setNotificationHandler({
    handleNotification: async () => ({
      shouldShowBanner: true,
      shouldShowList: true,
      shouldPlaySound: true,
      shouldSetBadge: false,
    }),
  });

  if (Platform.OS === 'android') {
    void Notifications.setNotificationChannelAsync('todo-reminders', {
      name: '할 일 알림',
      importance: Notifications.AndroidImportance.HIGH,
    });
  }
}

export async function requestNotificationPermission(): Promise<boolean> {
  const current = await Notifications.getPermissionsAsync();
  if (current.granted) return true;
  const next = await Notifications.requestPermissionsAsync();
  return next.granted;
}

// 지정 시각(HH:mm)에 매일 반복되는 로컬 알림을 예약하고 알림 ID를 반환한다.
// 날짜별 1회성 알림이 필요해지면 trigger를 DATE 타입으로 바꾼다 (PROGRESS.md 2주차 항목 참고).
export async function scheduleTodoReminder(title: string, remindTime: string): Promise<string> {
  const [hour, minute] = remindTime.split(':').map(Number);

  return Notifications.scheduleNotificationAsync({
    content: {
      title: '할 일 알림',
      body: title,
    },
    trigger: {
      type: Notifications.SchedulableTriggerInputTypes.DAILY,
      hour,
      minute,
      channelId: 'todo-reminders',
    },
  });
}

export async function cancelTodoReminder(notifId: string): Promise<void> {
  await Notifications.cancelScheduledNotificationAsync(notifId);
}
