import localWodData from '@/public/wod.json';
import { RoutineData } from '@/app/type';

/**
 * Fetches WOD routine data asynchronously from Google Drive using environment variables.
 * Falls back to the local public/wod.json file if the environment variable is missing or request fails.
 */
export async function getWodData(): Promise<RoutineData> {
  const fileId = process.env.GOOGLE_DRIVE_FILE_ID;
  const apiKey = process.env.GOOGLE_API_KEY;

  if (!fileId) {
    return localWodData as RoutineData;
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

    if (!data || typeof data !== 'object' || !('routine' in data)) {
      throw new Error('Invalid WOD data structure received from Google Drive');
    }

    return data as RoutineData;
  } catch (error) {
    console.error('[WOD Service] Error fetching from Google Drive, falling back to local json:', error);
    return localWodData as RoutineData;
  }
}
