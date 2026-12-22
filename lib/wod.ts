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

/**
 * Fetches WOD routines asynchronously from Google Drive using environment variables.
 * Supports both `{ routines: [...] }` and legacy `{ routine: {...} }` schemas.
 * Returns an empty routines list if the environment variable is missing or the request fails.
 */
export async function getWodData(): Promise<RoutineData> {
  const fileId = process.env.GOOGLE_DRIVE_FILE_ID;
  const apiKey = process.env.GOOGLE_API_KEY;

  if (!fileId) {
    console.error('[WOD Service] Missing GOOGLE_DRIVE_FILE_ID environment variable.');
    return { routines: [] };
  }

  try {
    const url = apiKey
      ? `https://www.googleapis.com/drive/v3/files/${fileId}?alt=media&key=${apiKey}`
      : `https://drive.google.com/uc?export=download&id=${fileId}`;

    const response = await fetch(url, {
      cache: 'no-store',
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
    console.error('[WOD Service] Error fetching from Google Drive:', error);
    return { routines: [] };
  }
}
