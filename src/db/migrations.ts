import type { SQLiteDatabase } from 'expo-sqlite';

// 로컬 DB 파일 이름. 서버 없이 기기 안에만 저장된다 (오프라인 우선).
export const DATABASE_NAME = 'todolist.db';

// 스키마 버전별 마이그레이션. 새 변경은 항목을 추가만 하고 기존 항목은 수정하지 않는다.
const MIGRATIONS: Array<(db: SQLiteDatabase) => Promise<void>> = [
  // v1: 할 일 테이블
  async (db) => {
    await db.execAsync(`
      CREATE TABLE IF NOT EXISTS todos (
        id          TEXT PRIMARY KEY NOT NULL,
        title       TEXT NOT NULL,
        date_key    TEXT NOT NULL,            -- 대상 날짜 (YYYY-MM-DD, 로컬 기준)
        remind_time TEXT,                     -- 알림 시각 (HH:mm), 없으면 NULL
        notif_id    TEXT,                     -- 예약된 로컬 알림 ID
        is_done     INTEGER NOT NULL DEFAULT 0,
        done_at     TEXT,
        created_at  TEXT NOT NULL,
        updated_at  TEXT NOT NULL
      );
      CREATE INDEX IF NOT EXISTS idx_todos_date_key ON todos(date_key);
    `);
  },
];

// PRAGMA user_version으로 현재 스키마 버전을 기록해, 실행되지 않은 마이그레이션만 순서대로 적용한다.
export async function migrateDatabase(db: SQLiteDatabase): Promise<void> {
  await db.execAsync('PRAGMA journal_mode = WAL;');

  const row = await db.getFirstAsync<{ user_version: number }>('PRAGMA user_version;');
  const currentVersion = row?.user_version ?? 0;

  for (let version = currentVersion; version < MIGRATIONS.length; version++) {
    await MIGRATIONS[version](db);
    await db.execAsync(`PRAGMA user_version = ${version + 1};`);
  }
}
