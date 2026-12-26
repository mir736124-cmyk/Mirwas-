import type { AppData } from '../types';
import { createSeedData } from '../data/seedData';

const STORAGE_KEY = 'burhan_computer_academy_v1';

export function loadAppData(): AppData {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return createSeedData();
    const parsed = JSON.parse(raw) as Partial<AppData>;
    const seed = createSeedData();
    return {
      ...seed,
      ...parsed,
      settings: {
        ...seed.settings,
        ...(parsed.settings || {}),
        socialLinks: {
          ...seed.settings.socialLinks,
          ...(parsed.settings?.socialLinks || {}),
        },
      },
    };
  } catch {
    return createSeedData();
  }
}

export function saveAppData(data: AppData): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch (err) {
    console.warn('localStorage quota exceeded or unavailable', err);
  }
}

export function resetAppData(): AppData {
  const seed = createSeedData();
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(seed));
  } catch {
    // ignore storage errors
  }
  return seed;
}

export function readFileAsDataUrl(file: File, maxDimension = 1200): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Could not read file'));
    reader.onload = () => {
      const result = String(reader.result || '');
      if (!file.type.startsWith('image/') || file.type === 'image/svg+xml') {
        resolve(result);
        return;
      }
      const img = new Image();
      img.onerror = () => resolve(result);
      img.onload = () => {
        const scale = Math.min(1, maxDimension / Math.max(img.width, img.height));
        if (scale >= 1 && file.size < 250 * 1024) {
          resolve(result);
          return;
        }
        const canvas = document.createElement('canvas');
        canvas.width = Math.max(1, Math.round(img.width * scale));
        canvas.height = Math.max(1, Math.round(img.height * scale));
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(result);
          return;
        }
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL('image/jpeg', 0.82));
      };
      img.src = result;
    };
    reader.readAsDataURL(file);
  });
}

export function downloadTextFile(filename: string, content: string, mime = 'text/plain;charset=utf-8'): void {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function exportStudentsCsv(data: AppData): void {
  const header = ['Roll No', 'Name', 'Father Name', 'Father WhatsApp', 'Student Phone', 'Course', 'Class Time', 'Admission Date', 'Status', 'Total Fee'];
  const rows = data.students.map((s) => [
    s.rollNo,
    s.name,
    s.fatherName,
    s.fatherWhatsapp,
    s.studentPhone,
    s.courseName,
    s.classTime,
    s.admissionDate,
    s.status,
    String(s.totalFee),
  ]);
  const csv = [header, ...rows]
    .map((r) => r.map((cell) => `"${String(cell ?? '').replace(/"/g, '""')}"`).join(','))
    .join('\n');
  downloadTextFile('burhan-computer-academy-students.csv', csv, 'text/csv;charset=utf-8');
}

export function exportBackupJson(data: AppData): void {
  downloadTextFile('burhan-computer-academy-backup.json', JSON.stringify(data, null, 2), 'application/json');
}
