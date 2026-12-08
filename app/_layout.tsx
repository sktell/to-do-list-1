import { useEffect } from 'react';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { SQLiteProvider } from 'expo-sqlite';
import { DATABASE_NAME, migrateDatabase } from '@/db/migrations';
import { configureNotificationHandler } from '@/features/notifications/scheduler';

// 루트 레이아웃: 로컬 DB 초기화(마이그레이션)와 알림 핸들러 등록을 한 번만 수행한다.
export default function RootLayout() {
  useEffect(() => {
    configureNotificationHandler();
  }, []);

  return (
    <SQLiteProvider databaseName={DATABASE_NAME} onInit={migrateDatabase}>
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="(tabs)" />
      </Stack>
      <StatusBar style="auto" />
    </SQLiteProvider>
  );
}
