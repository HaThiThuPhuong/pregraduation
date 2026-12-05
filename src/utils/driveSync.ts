import { FilmPhoto } from '../types';
import { FILM_PHOTOS } from '../data/defaultData';

export interface DriveFileInfo {
  id: string;
  name: string;
  mimeType: string;
  url: string;
}

const ORIGINAL_DRIVE_AVATAR_ID = '1IfJuLHT3J1QwWzoTzNdUBs50BDopJY8t';

export interface DriveSyncResult {
  avatarUrl?: string;
  avatarCutoutUrl?: string;
  openingPhotos?: [string, string];
  filmPhotos?: FilmPhoto[];
  ilyPhotos?: [string, string];
  audioUrl?: string | null;
}

function isCutoutFileName(name: string): boolean {
  const lower = name.toLowerCase();
  return (
    lower.includes('cutout') ||
    lower.includes('tach-nen') ||
    lower.includes('tachnen') ||
    lower.includes('nobg') ||
    lower.includes('no-bg')
  );
}

/**
 * Maps Google Drive folder files strictly to website photo slots:
 * - avatar.* (or portrait/hero) -> Avatar (both Opening Curtain & Hero Section, 2 layers: base + AI cutout)
 * - photo-1.*, photo-2.* -> 2 Polaroid photos on the Opening Curtain screen
 * - film-1.*, film-2.*, film-3.*, ... -> Film Strip section (supports unlimited numbered film photos)
 * - ILY-1.*, ILY-2.* -> Heartfelt Note ("Đôi Lời Bày Tỏ") Picture-in-Picture photos
 */
export function mapDriveFilesToPhotos(
  files: DriveFileInfo[],
  basePhotos: FilmPhoto[] = FILM_PHOTOS
): DriveSyncResult {
  if (!files || files.length === 0) {
    return {};
  }

  const result: DriveSyncResult = {};
  const isAudioOrVideo = (f: DriveFileInfo) =>
    f.mimeType.startsWith('audio/') ||
    f.mimeType.startsWith('video/') ||
    /\.(mp3|m4a|wav|ogg|aac|flac|mp4|mov|avi|pdf|txt|docx?|xlsx?)$/i.test(f.name);

  const imageFiles = files.filter(
    (f) =>
      !f.mimeType.includes('folder') &&
      !isAudioOrVideo(f) &&
      (f.mimeType.startsWith('image/') ||
        /\.(jpg|jpeg|png|webp|gif|heic|avif)$/i.test(f.name) ||
        !f.mimeType)
  );

  // 1. Dedicated cutout file if manually uploaded, otherwise AI cutout endpoint from avatar
  const cutoutFile = imageFiles.find((f) => isCutoutFileName(f.name));

  // 2. Avatar / Hero photo (shared by Opening Curtain & Hero Section)
  const avatarFile = imageFiles.find((f) => {
    if (f === cutoutFile) return false;
    const lower = f.name.toLowerCase();
    return (
      lower.startsWith('avatar') ||
      lower.includes('portrait') ||
      lower.includes('hero') ||
      lower.includes('thuphuong') ||
      lower.includes('thu-phuong')
    );
  });

  if (avatarFile) {
    result.avatarUrl = avatarFile.url;
  }

  if (cutoutFile) {
    result.avatarCutoutUrl = cutoutFile.url;
  } else if (avatarFile?.id === ORIGINAL_DRIVE_AVATAR_ID) {
    result.avatarCutoutUrl = '/images/avatar-cutout.png';
  } else if (avatarFile && /\.png$/i.test(avatarFile.name)) {
    result.avatarCutoutUrl = avatarFile.url;
  } else if (avatarFile) {
    result.avatarCutoutUrl = `/api/avatar-cutout?fileId=${encodeURIComponent(avatarFile.id)}&v=2`;
  }

  // 3. Opening screen 2 Polaroids: photo-1 & photo-2
  const photo1File = imageFiles.find((f) => /^photo[-_]?1(?:\.[^.]+)?$/i.test(f.name));
  const photo2File = imageFiles.find((f) => /^photo[-_]?2(?:\.[^.]+)?$/i.test(f.name));
  result.openingPhotos = [
    photo1File?.url || '/images/photo-1.jpg',
    photo2File?.url || '/images/photo-2.jpg',
  ];

  // 4. Heartfelt Note ("Đôi Lời Bày Tỏ") 2 photos: ILY-1 & ILY-2
  const ily1File = imageFiles.find((f) => /^ily[-_]?1(?:\.[^.]+)?$/i.test(f.name));
  const ily2File = imageFiles.find((f) => /^ily[-_]?2(?:\.[^.]+)?$/i.test(f.name));
  result.ilyPhotos = [
    ily1File?.url || photo1File?.url || '/images/photo-1.jpg',
    ily2File?.url || photo2File?.url || '/images/photo-2.jpg',
  ];

  // 5. Film Strip photos: film-1, film-2, film-3, ...
  const filmMatches: Array<{ num: number; file: DriveFileInfo }> = [];
  imageFiles.forEach((f) => {
    const m = f.name.match(/^film[-_]?(\d+)(?:\.[^.]+)?$/i);
    if (m) {
      filmMatches.push({ num: parseInt(m[1], 10), file: f });
    }
  });
  filmMatches.sort((a, b) => a.num - b.num);

  if (filmMatches.length > 0) {
    result.filmPhotos = filmMatches.map(({ num, file }, idx) => {
      const template = basePhotos[idx % basePhotos.length] || basePhotos[0];
      return {
        id: `film-${num}`,
        imageUrl: file.url,
        caption: template?.caption || `Khoảnh khắc tốt nghiệp #${num} 🌸`,
        frameNumber: `EXP ${String(num).padStart(2, '0')}`,
        tag: template?.tag || 'MEMORIES',
      };
    });
  } else {
    // Graceful fallback if film-1..N have not been uploaded yet
    const excluded = new Set([avatarFile, cutoutFile, photo1File, photo2File, ily1File, ily2File]);
    const otherFiles = imageFiles.filter((f) => !excluded.has(f));
    const fallbackPhotos = basePhotos.map((p) => ({ ...p }));

    otherFiles.forEach((f) => {
      const match = f.name.match(/(?:photo|anh|pic)[-_]?(\d+)/i);
      if (match) {
        const idx = parseInt(match[1], 10) - 1;
        if (idx >= 0 && idx < fallbackPhotos.length) {
          fallbackPhotos[idx] = { ...fallbackPhotos[idx], imageUrl: f.url };
        }
      }
    });

    let unmappedIdx = 0;
    otherFiles.forEach((f) => {
      if (!fallbackPhotos.some((p) => p.imageUrl === f.url)) {
        while (unmappedIdx < fallbackPhotos.length && fallbackPhotos[unmappedIdx].imageUrl.startsWith('http')) {
          unmappedIdx++;
        }
        if (unmappedIdx < fallbackPhotos.length) {
          fallbackPhotos[unmappedIdx] = { ...fallbackPhotos[unmappedIdx], imageUrl: f.url };
          unmappedIdx++;
        }
      }
    });

    result.filmPhotos = fallbackPhotos;
  }

  return result;
}

/**
 * Fetches real-time Drive folder files from backend /api/drive-photos
 */
export async function fetchDrivePhotos(
  basePhotos: FilmPhoto[] = FILM_PHOTOS
): Promise<DriveSyncResult> {
  try {
    const res = await fetch('/api/drive-photos', { cache: 'no-store' });
    if (!res.ok) {
      return {};
    }
    const data = await res.json();
    if (data.success && Array.isArray(data.files)) {
      const mapped = mapDriveFilesToPhotos(data.files, basePhotos);
      return {
        ...mapped,
        audioUrl: typeof data.audioUrl === 'string' ? data.audioUrl : null,
      };
    }
    if (typeof data.audioUrl === 'string') {
      return { audioUrl: data.audioUrl };
    }
  } catch (err) {
    console.warn('Drive photos sync skipped:', err);
  }
  return {};
}
