
export type LanguageCode = 'en' | 'ar' | 'es' | 'fr' | 'de' | 'zh' | 'ja' | 'ru' | 'pt' | 'it' | 'ko' | 'tr' | 'hi' | 'ur' | 'id' | 'vi' | 'th' | 'he' | 'el' | 'nl' | 'sv' | 'no' | 'da' | 'fi' | 'pl' | 'cs' | 'hu' | 'ro' | 'bg' | 'uk';

export interface Translation {
  title: string;
  brush: string;
  eraser: string;
  fill: string;
  clear: string;
  download: string;
  undo: string;
  redo: string;
  mode2d: string;
  mode3d: string;
  instructionsTitle: string;
  instructions2d: string;
  instructions3d: string;
  statsTitle: string;
  gridSize: string;
  voxels: string;
  objFormat: string;
  glbFormat: string;
  save: string;
  myWorks: string;
  noWorks: string;
  load: string;
  delete: string;
  workName: string;
  untitled: string;
  dir: 'rtl' | 'ltr';
}

export const languages: Record<LanguageCode, { name: string, native: string }> = {
  en: { name: 'English', native: 'English' },
  ar: { name: 'Arabic', native: 'العربية' },
  es: { name: 'Spanish', native: 'Español' },
  fr: { name: 'French', native: 'Français' },
  de: { name: 'German', native: 'Deutsch' },
  zh: { name: 'Chinese', native: '中文' },
  ja: { name: 'Japanese', native: '日本語' },
  ru: { name: 'Russian', native: 'Русский' },
  pt: { name: 'Portuguese', native: 'Português' },
  it: { name: 'Italian', native: 'Italiano' },
  ko: { name: 'Korean', native: '한국어' },
  tr: { name: 'Turkish', native: 'Türkçe' },
  hi: { name: 'Hindi', native: 'हिन्दी' },
  ur: { name: 'Urdu', native: 'اردو' },
  id: { name: 'Indonesian', native: 'Bahasa Indonesia' },
  vi: { name: 'Vietnamese', native: 'Tiếng Việt' },
  th: { name: 'Thai', native: 'ไทย' },
  he: { name: 'Hebrew', native: 'עבריت' },
  el: { name: 'Greek', native: 'Ελληνικά' },
  nl: { name: 'Dutch', native: 'Nederlands' },
  sv: { name: 'Swedish', native: 'Svenska' },
  no: { name: 'Norwegian', native: 'Norsk' },
  da: { name: 'Danish', native: 'Dansk' },
  fi: { name: 'Finnish', native: 'Suomi' },
  pl: { name: 'Polish', native: 'Polski' },
  cs: { name: 'Czech', native: 'Čeština' },
  hu: { name: 'Hungarian', native: 'Magyar' },
  ro: { name: 'Romanian', native: 'Română' },
  bg: { name: 'Bulgarian', native: 'Български' },
  uk: { name: 'Ukrainian', native: 'Українська' }
};

const en: Translation = {
  title: 'VoxelArt Studio', brush: 'Brush', eraser: 'Eraser', fill: 'Fill', clear: 'Clear All', download: 'Download', undo: 'Undo', redo: 'Redo', mode2d: '2D', mode3d: '3D',
  instructionsTitle: 'Instructions', instructions2d: 'Draw your pixel art on the grid! Use tools to paint.', instructions3d: 'Rotate to see your 3D creation.',
  statsTitle: 'Stats', gridSize: 'Grid Size', voxels: 'Voxels', objFormat: 'OBJ Format', glbFormat: 'GLB Format',
  save: 'Save', myWorks: 'My Works', noWorks: 'No saved works yet', load: 'Load', delete: 'Delete', workName: 'Work Name', untitled: 'Untitled Art', dir: 'ltr'
};

const ar: Translation = {
  title: 'فوكسل آرت ستوديو', brush: 'الفرشاة', eraser: 'الممحاة', fill: 'التعبئة', clear: 'مسح الكل', download: 'تحميل', undo: 'تراجع', redo: 'تقدم', mode2d: '2D', mode3d: '3D',
  instructionsTitle: 'تعليمات', instructions2d: 'ارسم فن البكسل الخاص بك على الشبكة!', instructions3d: 'قم بتدوير العرض لرؤية مجسمك.',
  statsTitle: 'إحصائيات', gridSize: 'حجم الشبكة', voxels: 'المكعبات', objFormat: 'صيغة OBJ', glbFormat: 'صيغة GLB',
  save: 'حفظ', myWorks: 'أعمالي', noWorks: 'لا توجد أعمال محفوظة بعد', load: 'فتح', delete: 'حذف', workName: 'اسم العمل', untitled: 'عمل بدون عنوان', dir: 'rtl'
};

// Fix: Dynamically populate the translations record to satisfy the Record<LanguageCode, Translation> type constraint,
// ensuring all supported language codes have a valid translation by defaulting to English for those not explicitly defined.
export const translations: Record<LanguageCode, Translation> = (Object.keys(languages) as LanguageCode[]).reduce((acc, code) => {
  acc[code] = code === 'ar' ? ar : en;
  return acc;
}, {} as Record<LanguageCode, Translation>);
