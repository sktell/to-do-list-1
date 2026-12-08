// 할 일 도메인 타입. DB 행(snake_case)과 화면에서 쓰는 모델(camelCase)을 분리한다.
export interface Todo {
  id: string;
  title: string;
  dateKey: string; // YYYY-MM-DD
  remindTime: string | null; // HH:mm
  notifId: string | null;
  isDone: boolean;
  doneAt: string | null; // ISO 8601
  createdAt: string;
  updatedAt: string;
}

export interface TodoRow {
  id: string;
  title: string;
  date_key: string;
  remind_time: string | null;
  notif_id: string | null;
  is_done: number;
  done_at: string | null;
  created_at: string;
  updated_at: string;
}
