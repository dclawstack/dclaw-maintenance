export interface MaintenancePrediction {
  id: string;
  asset_id: string;
  health_score: number;
  time_to_failure_hours: number;
  recommended_maintenance: string;
  spare_parts_needed: string[];
  created_at: string;
}

export interface ScheduleItem {
  task: string;
  due_in_hours: number;
  priority: string;
}

export async function api<T>(
  path: string,
  init: RequestInit = {}
): Promise<T> {
  const url = `/api/v1${path}`;
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    ...(init.headers as Record<string, string>),
  };

  const res = await fetch(url, {
    ...init,
    headers,
  });

  if (!res.ok) {
    const text = await res.text().catch(() => "Unknown error");
    throw new Error(`API error ${res.status}: ${text}`);
  }

  return res.json() as Promise<T>;
}
