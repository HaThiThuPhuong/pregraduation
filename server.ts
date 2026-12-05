import express from 'express';
import path from 'path';
import fs from 'fs';
import { createRequire } from 'module';
import { fileURLToPath } from 'url';
import * as XLSX from 'xlsx';
import { removeBackground } from '@imgly/background-removal-node';

const require = createRequire(import.meta.url);
const sharp = require('sharp');
const inFlightCutouts = new Map<string, Promise<Buffer | null>>();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const DATA_DIR = path.resolve(__dirname, 'data');
const WISHES_FILE = path.resolve(DATA_DIR, 'wishes.json');
const CONFIG_FILE = path.resolve(DATA_DIR, 'config.json');
const EXCEL_PUBLIC_PATH = path.resolve(__dirname, 'public', 'hop-qua-loi-chuc.xlsx');

export interface RsvpWish {
  id: string;
  name: string;
  attendance: 'yes' | 'no' | 'maybe';
  wishes: string;
  boxColor: 'pink' | 'rose' | 'peach' | 'lavender' | 'gold';
  ribbonColor: string;
  createdAt: string;
  isCustomNew?: boolean;
}

const DEFAULT_INITIAL_WISHES: RsvpWish[] = [];

// Ensure data directory and files exist
function ensureDataStore() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(path.resolve(__dirname, 'public'))) {
    fs.mkdirSync(path.resolve(__dirname, 'public'), { recursive: true });
  }
  if (!fs.existsSync(WISHES_FILE)) {
    fs.writeFileSync(WISHES_FILE, JSON.stringify(DEFAULT_INITIAL_WISHES, null, 2), 'utf-8');
    generateExcelFile(DEFAULT_INITIAL_WISHES);
  }
}

// Generate an Excel (.xlsx) file with professional formatting
export function generateExcelFile(wishes: RsvpWish[]): string {
  try {
    const rows = wishes.map((w, index) => {
      const attendanceLabel =
        w.attendance === 'yes'
          ? 'Chắc chắn tham dự 🎉'
          : w.attendance === 'maybe'
          ? 'Còn phân vân 💭'
          : 'Không thể tham dự 💌';

      const colorLabel =
        w.boxColor === 'rose'
          ? 'Hồng Rose'
          : w.boxColor === 'pink'
          ? 'Hồng Pastel'
          : w.boxColor === 'peach'
          ? 'Cam Đào'
          : w.boxColor === 'lavender'
          ? 'Tím Lavender'
          : 'Vàng Kim';

      return {
        'STT': index + 1,
        'Thời Gian Gửi': w.createdAt || '',
        'Họ Và Tên Khách Mời': w.name,
        'Trạng Thái Tham Dự': attendanceLabel,
        'Lời Chúc Mừng Tốt Nghiệp': w.wishes,
        'Màu Giấy Hộp Quà': colorLabel,
      };
    });

    const worksheet = XLSX.utils.json_to_sheet(rows);

    // Auto-fit column widths
    worksheet['!cols'] = [
      { wch: 6 },  // STT
      { wch: 20 }, // Thời Gian
      { wch: 28 }, // Tên Khách Mời
      { wch: 26 }, // Trạng Thái
      { wch: 65 }, // Lời Chúc
      { wch: 18 }, // Màu Giấy
    ];

    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, 'Hộp Quà Lời Chúc');

    // Save to public directory for direct download
    XLSX.writeFile(workbook, EXCEL_PUBLIC_PATH);
    return EXCEL_PUBLIC_PATH;
  } catch (err) {
    console.error('Error generating Excel file:', err);
    return '';
  }
}

export function readWishesFromFile(): RsvpWish[] {
  ensureDataStore();
  try {
    const content = fs.readFileSync(WISHES_FILE, 'utf-8');
    return JSON.parse(content);
  } catch (err) {
    console.error('Error reading wishes from file:', err);
    return DEFAULT_INITIAL_WISHES;
  }
}

export function saveWishesToFile(wishes: RsvpWish[]) {
  ensureDataStore();
  fs.writeFileSync(WISHES_FILE, JSON.stringify(wishes, null, 2), 'utf-8');
  generateExcelFile(wishes);
}

// Fetch photos from Google Drive folder
export async function createDrivePhotosHandler() {
  const folderId = '11pPte_0tsvS4HW6OkZUKARKPWRMn9phI';
  const url = `https://drive.google.com/drive/folders/${folderId}`;
  const response = await fetch(url, {
    headers: {
      'accept-language': 'en',
      'User-Agent':
        'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
    },
  });
  const html = await response.text();

  const m = html.match(/window\['_DRIVE_ivd'\]\s*=\s*'(.*?)';/s);
  if (!m) {
    return [];
  }

  const raw = m[1];
  const bytes: number[] = [];
  for (let i = 0; i < raw.length; i++) {
    const c = raw[i];
    if (c === '\\') {
      const n = raw[i + 1];
      if (n === 'x' && /^[0-9a-fA-F]{2}$/.test(raw.slice(i + 2, i + 4))) {
        bytes.push(parseInt(raw.slice(i + 2, i + 4), 16));
        i += 3;
      } else {
        bytes.push(c.charCodeAt(0));
      }
    } else {
      bytes.push(c.charCodeAt(0));
    }
  }

  const dec = new TextDecoder('utf-8').decode(new Uint8Array(bytes));
  const parsed = JSON.parse(dec);
  const files: Array<{ id: string; name: string; mimeType: string; url: string }> = [];

  if (parsed && Array.isArray(parsed[0])) {
    for (const item of parsed[0]) {
      if (Array.isArray(item) && typeof item[0] === 'string' && item[0].length > 20) {
        files.push({
          id: item[0],
          name: typeof item[2] === 'string' ? item[2] : '',
          mimeType: typeof item[3] === 'string' ? item[3] : '',
          url: `https://lh3.googleusercontent.com/d/${item[0]}=s1600`,
        });
      }
    }
  }

  return files;
}

function readConfig(): Record<string, any> {
  try {
    if (fs.existsSync(CONFIG_FILE)) {
      return JSON.parse(fs.readFileSync(CONFIG_FILE, 'utf-8'));
    }
  } catch {}
  return {};
}

function writeConfig(patch: Record<string, any>) {
  ensureDataStore();
  const current = readConfig();
  fs.writeFileSync(CONFIG_FILE, JSON.stringify({ ...current, ...patch }, null, 2), 'utf-8');
}

function getGiftBoxSettings(): { mode: 'hidden' | 'visible' | 'scheduled'; revealAt: string } {
  const cfg = readConfig();
  const s = cfg.giftBoxSettings;
  if (s && (s.mode === 'hidden' || s.mode === 'visible' || s.mode === 'scheduled')) {
    return {
      mode: s.mode,
      revealAt: typeof s.revealAt === 'string' ? s.revealAt : '',
    };
  }
  return { mode: 'hidden', revealAt: '' };
}

async function startServer() {
  ensureDataStore();
  const app = express();
  app.use(express.json({ limit: '5mb' }));
  // In dev mode, must strictly bind to 3000 for AI Studio environment
  const PORT = process.env.NODE_ENV === 'production' ? (Number(process.env.PORT) || 3000) : 3000;

  const isAudioFile = (name: string, mimeType = '') =>
    mimeType.startsWith('audio/') || /\.(mp3|m4a|wav|ogg|aac|flac)$/i.test(name);

  const pickPreferredAudioName = (names: string[]) => {
    const preferred = names.find((n) =>
      /cam[\s_-]*on|thuc[\s_-]*cung[\s_-]*toi|phung[\s_-]*khanh[\s_-]*linh|bgm|music|nhac/i.test(n)
    );
    return preferred || names[0] || null;
  };

  const findLocalAudioUrl = (): string | null => {
    const audioDir = path.resolve(__dirname, 'public', 'audio');
    if (!fs.existsSync(audioDir)) return null;
    try {
      const candidates = fs
        .readdirSync(audioDir)
        .filter((name) => /\.(mp3|m4a|wav|ogg|aac|flac)$/i.test(name));
      const chosen = pickPreferredAudioName(candidates);
      return chosen ? `/audio/${encodeURIComponent(chosen)}` : null;
    } catch {
      return null;
    }
  };

  // 1. Google Drive photos (+ optional custom audio) API
  app.get('/api/drive-photos', async (req, res) => {
    try {
      const files = await createDrivePhotosHandler();
      const localAudioUrl = findLocalAudioUrl();
      const driveAudioFiles = files.filter((f) => isAudioFile(f.name, f.mimeType));
      let driveAudioUrl: string | null = null;
      if (driveAudioFiles.length > 0) {
        const chosenName = pickPreferredAudioName(driveAudioFiles.map((f) => f.name));
        const chosenFile =
          driveAudioFiles.find((f) => f.name === chosenName) || driveAudioFiles[0];
        driveAudioUrl = `/api/drive-audio?fileId=${encodeURIComponent(chosenFile.id)}`;
      }
      return res.json({
        success: true,
        files,
        audioUrl: localAudioUrl || driveAudioUrl,
      });
    } catch (err: any) {
      console.error('Error fetching drive photos:', err);
      return res.status(500).json({
        success: false,
        error: err?.message || 'Failed',
        files: [],
        audioUrl: findLocalAudioUrl(),
      });
    }
  });

  // 1a. Proxy stream audio files uploaded into the public Google Drive assets folder
  app.get('/api/drive-audio', async (req, res) => {
    const fileId = String(req.query.fileId || '').trim();
    if (!/^[a-zA-Z0-9_-]{10,80}$/.test(fileId)) {
      return res.status(400).send('Invalid fileId');
    }

    try {
      const driveUrl = `https://drive.google.com/uc?export=download&confirm=t&id=${encodeURIComponent(fileId)}`;
      const headers: Record<string, string> = {
        'User-Agent':
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
      };
      if (typeof req.headers.range === 'string') {
        headers.Range = req.headers.range;
      }

      const upstream = await fetch(driveUrl, { headers, redirect: 'follow' });
      if (!upstream.ok && upstream.status !== 206) {
        return res.status(upstream.status).send('Audio not accessible');
      }

      const contentType = upstream.headers.get('content-type') || 'audio/mpeg';
      if (contentType.includes('text/html')) {
        return res.status(404).send('Drive audio returned HTML instead of media stream');
      }

      res.status(upstream.status);
      res.setHeader('Content-Type', contentType.startsWith('audio/') ? contentType : 'audio/mpeg');
      const contentLength = upstream.headers.get('content-length');
      if (contentLength) res.setHeader('Content-Length', contentLength);
      const contentRange = upstream.headers.get('content-range');
      if (contentRange) res.setHeader('Content-Range', contentRange);
      res.setHeader('Accept-Ranges', 'bytes');
      res.setHeader('Cache-Control', 'public, max-age=3600');

      const buf = Buffer.from(await upstream.arrayBuffer());
      return res.send(buf);
    } catch (err: any) {
      console.error('Error in /api/drive-audio:', err);
      return res.status(500).send('Failed to stream audio');
    }
  });

  // 1b. AI background-removal cutout portrait API for Google Drive avatar photos
  app.get('/api/avatar-cutout', async (req, res) => {
    const fileId = String(req.query.fileId || '').trim();
    if (!/^[a-zA-Z0-9_-]{10,80}$/.test(fileId)) {
      return res.status(400).send('Invalid fileId');
    }

    if (fileId === '1IfJuLHT3J1QwWzoTzNdUBs50BDopJY8t') {
      const staticCutout = path.resolve(__dirname, 'public', 'images', 'avatar-cutout.png');
      if (fs.existsSync(staticCutout)) {
        return res.sendFile(staticCutout);
      }
    }

    const cutoutsDir = path.resolve(DATA_DIR, 'cutouts');
    const cachedPng = path.resolve(cutoutsDir, `${fileId}.ai-v2.png`);
    if (fs.existsSync(cachedPng)) {
      return res.sendFile(cachedPng);
    }

    try {
      let job = inFlightCutouts.get(fileId);
      if (!job) {
        job = (async (): Promise<Buffer | null> => {
          if (!fs.existsSync(cutoutsDir)) {
            fs.mkdirSync(cutoutsDir, { recursive: true });
          }

          const driveUrl = `https://lh3.googleusercontent.com/d/${fileId}=s1600`;
          const imgRes = await fetch(driveUrl);
          if (!imgRes.ok) {
            return null;
          }

          const imgBuffer = Buffer.from(await imgRes.arrayBuffer());

          // Normalize orientation & resize oversized uploads cleanly before AI segmentation
          const normBuf = await sharp(imgBuffer)
            .rotate()
            .resize({ width: 1200, height: 1600, fit: 'inside', withoutEnlargement: true })
            .png()
            .toBuffer();

          // Check if the uploaded PNG already has transparent alpha background
          const { data: normData, info: normInfo } = await sharp(normBuf)
            .ensureAlpha()
            .raw()
            .toBuffer({ resolveWithObject: true });

          let hasExistingAlpha = false;
          for (let i = 3; i < normData.length; i += 64) {
            if (normData[i] < 245) {
              hasExistingAlpha = true;
              break;
            }
          }

          let cutoutBuf: Buffer;
          if (hasExistingAlpha) {
            cutoutBuf = normBuf;
          } else {
            const inputBlob = new Blob([normBuf], { type: 'image/png' });
            const resultBlob = await removeBackground(inputBlob, {
              model: 'medium',
              output: { format: 'image/png' },
            });
            cutoutBuf = Buffer.from(await resultBlob.arrayBuffer());
          }

          // Tightly extract only the segmented person bounding box (alpha > 20)
          const { data, info } = await sharp(cutoutBuf)
            .ensureAlpha()
            .raw()
            .toBuffer({ resolveWithObject: true });

          let minX = info.width;
          let minY = info.height;
          let maxX = -1;
          let maxY = -1;

          for (let y = 0; y < info.height; y++) {
            const rowOffset = y * info.width;
            for (let x = 0; x < info.width; x++) {
              if (data[(rowOffset + x) * 4 + 3] > 20) {
                if (x < minX) minX = x;
                if (x > maxX) maxX = x;
                if (y < minY) minY = y;
                if (y > maxY) maxY = y;
              }
            }
          }

          let finalBuf = cutoutBuf;
          if (maxX > minX && maxY > minY) {
            const padX = Math.round(info.width * 0.015);
            const padTop = Math.round(info.height * 0.015);
            const left = Math.max(0, minX - padX);
            const top = Math.max(0, minY - padTop);
            const width = Math.min(info.width - left, maxX - left + 1 + padX);
            const height = Math.min(info.height - top, maxY - top + 1);
            finalBuf = await sharp(cutoutBuf)
              .extract({ left, top, width, height })
              .png()
              .toBuffer();
          }

          fs.writeFileSync(cachedPng, finalBuf);
          return finalBuf;
        })().finally(() => {
          inFlightCutouts.delete(fileId);
        });

        inFlightCutouts.set(fileId, job);
      }

      const resultBuf = await job;
      if (!resultBuf) {
        return res.status(404).send('Image not found');
      }

      res.setHeader('Content-Type', 'image/png');
      res.setHeader('Cache-Control', 'public, max-age=86400');
      return res.send(resultBuf);
    } catch (err: any) {
      console.error('Error in /api/avatar-cutout:', err);
      return res.status(500).send('Failed to process avatar cutout');
    }
  });

  // 2. Wishes API - GET all wishes & Gift Box settings
  app.get('/api/wishes', (req, res) => {
    try {
      const localWishes = readWishesFromFile();
      return res.json({
        success: true,
        wishes: localWishes,
        giftBoxSettings: getGiftBoxSettings(),
      });
    } catch (err: any) {
      console.error('Error in GET /api/wishes:', err);
      return res.status(500).json({ success: false, error: err.message, wishes: [] });
    }
  });

  // 3. Wishes API - POST new wish
  app.post('/api/wishes', (req, res) => {
    try {
      const { name, attendance, wishes, boxColor, ribbonColor } = req.body;
      if (!name || !wishes) {
        return res.status(400).json({ success: false, error: 'Thiếu tên hoặc lời chúc' });
      }

      const now = new Date();
      const timeStr = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}, ${now.getDate()}/${now.getMonth() + 1}/${now.getFullYear()}`;

      const newRecord: RsvpWish = {
        id: `wish-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`,
        name: String(name).trim(),
        attendance: attendance || 'yes',
        wishes: String(wishes).trim(),
        boxColor: boxColor || 'rose',
        ribbonColor: ribbonColor || '#f43f5e',
        createdAt: timeStr,
        isCustomNew: true,
      };

      const currentWishes = readWishesFromFile();
      const updatedWishes = [newRecord, ...currentWishes];
      saveWishesToFile(updatedWishes);

      return res.json({
        success: true,
        record: newRecord,
        downloadUrl: '/api/wishes/download-excel',
      });
    } catch (err: any) {
      console.error('Error in POST /api/wishes:', err);
      return res.status(500).json({ success: false, error: err.message });
    }
  });

  // 4. Download Excel file directly (.xlsx)
  app.get('/api/wishes/download-excel', (req, res) => {
    try {
      const wishes = readWishesFromFile();
      const excelPath = generateExcelFile(wishes);
      return res.download(excelPath, 'Hop-qua-loi-chuc-Thu-Phuong.xlsx');
    } catch (err: any) {
      return res.status(500).send('Không thể tạo file Excel: ' + err.message);
    }
  });

  // 5. Download CSV file with UTF-8 BOM (.csv)
  app.get('/api/wishes/download-csv', (req, res) => {
    try {
      const wishes = readWishesFromFile();
      let csv = '\uFEFF"STT","Thời Gian Gửi","Họ Và Tên Khách Mời","Trạng Thái Tham Dự","Lời Chúc Mừng Tốt Nghiệp","Màu Giấy Hộp Quà"\n';
      wishes.forEach((w, i) => {
        const att = w.attendance === 'yes' ? 'Tham dự' : w.attendance === 'maybe' ? 'Có thể' : 'Không tham dự';
        csv += `"${i + 1}","${w.createdAt}","${w.name.replace(/"/g, '""')}","${att}","${w.wishes.replace(/"/g, '""')}","${w.boxColor}"\n`;
      });
      res.setHeader('Content-Type', 'text/csv; charset=utf-8');
      res.setHeader('Content-Disposition', 'attachment; filename="Hop-qua-loi-chuc.csv"');
      return res.send(csv);
    } catch (err: any) {
      return res.status(500).send('Lỗi CSV: ' + err.message);
    }
  });

  // 6. Gift Box UI visibility settings (hidden / visible / scheduled)
  app.get('/api/giftbox-settings', (req, res) => {
    return res.json({ success: true, settings: getGiftBoxSettings() });
  });

  app.post('/api/giftbox-settings', (req, res) => {
    try {
      const mode = req.body?.mode;
      const revealAt = typeof req.body?.revealAt === 'string' ? req.body.revealAt : '';
      if (mode !== 'hidden' && mode !== 'visible' && mode !== 'scheduled') {
        return res.status(400).json({ success: false, error: 'Chế độ hiển thị không hợp lệ' });
      }
      const nextSettings = { mode, revealAt };
      writeConfig({ giftBoxSettings: nextSettings });
      return res.json({ success: true, settings: nextSettings });
    } catch (err: any) {
      return res.status(500).json({ success: false, error: err.message });
    }
  });

  if (process.env.NODE_ENV === 'production') {
    app.use(express.static(path.resolve(__dirname, 'dist')));
    app.get('*', (req, res) => {
      res.sendFile(path.resolve(__dirname, 'dist', 'index.html'));
    });
  } else {
    const { createServer } = await import('vite');
    const vite = await createServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on http://0.0.0.0:${PORT}`);
  });
}

// Only start when run directly
if (process.env.TEST_MODE !== 'true') {
  startServer();
}
