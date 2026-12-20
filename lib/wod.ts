import localWodData from '@/public/wod.json';
import { Routine, RoutineData } from '@/app/type';

function normalizeRoutineData(raw: unknown): RoutineData | null {
  if (!raw || typeof raw !== 'object') {
    return null;
  }

  const record = raw as { routines?: unknown; routine?: unknown };

  if (Array.isArray(record.routines) && record.routines.length > 0) {
    return { routines: record.routines as Routine[] };
  }

  if (record.routine && typeof record.routine === 'object') {
    return { routines: [record.routine as Routine] };
  }

  return null;
}

function getLocalFallback(): RoutineData {
  return normalizeRoutineData(localWodData) ?? { routines: [] };
}

/**
 * Fetches WOD routines asynchronously from Google Drive using environment variables.
 * Supports both `{ routines: [...] }` and legacy `{ routine: {...} }` schemas.
 * Falls back to the local public/wod.json file if the environment variable is missing or request fails.
 */
export async function getWodData(): Promise<RoutineData> {
  const fileId = process.env.GOOGLE_DRIVE_FILE_ID;
  const apiKey = process.env.GOOGLE_API_KEY;

  if (!fileId) {
    return getLocalFallback();
  }

  try {
    const url = apiKey
      ? `https://www.googleapis.com/drive/v3/files/${fileId}?alt=media&key=${apiKey}`
      : `https://drive.google.com/uc?export=download&id=${fileId}`;

    const response = await fetch(url, {
      next: { revalidate: 60 },
    });

    if (!response.ok) {
      throw new Error(`Google Drive API returned status ${response.status}: ${response.statusText}`);
    }

    const data = await response.json();
    const normalized = normalizeRoutineData(data);

    if (!normalized) {
      throw new Error('Invalid WOD data structure received from Google Drive');
    }

    return normalized;
  } catch (error) {
    console.error('[WOD Service] Error fetching from Google Drive, falling back to local json:', error);
    return getLocalFallback();
  }
}
