import express from 'express';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import * as XLSX from 'xlsx';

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
  try {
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
  } catch (err) {
    console.warn('Data store init warning:', err);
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

  // 1. Wishes API - GET all wishes & Gift Box settings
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
