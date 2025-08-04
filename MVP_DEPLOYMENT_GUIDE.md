# מדריך פריסה - ארנק Sela MVP 

## סקירה כללית
זוהי גרסת MVP מלאה של ארנק Sela הכוללת:
- ארנק קריפטו עם תמיכה ב-BSC ו-SLH token
- אזור אישי עם פרופיל מלא
- מערכת חנויות עם קטגוריות ומוצרים
- פלטפורמת בלוג אישית
- קהילה חברתית עם פוסטים ותגובות
- קבלות דיגיטליות עם QR codes
- סטייקינג SLH עם תגמולים
- ממשק בעברית (RTL) עם ניווט תחתון

## דרישות מערכת
- Node.js 18 או גדול יותר
- npm או yarn
- PostgreSQL database (ניתן להשתמש ב-Neon Database)

## התקנה מקומית

### 1. הורד והתקן
```bash
# חלץ את הקבצים
tar -xzf sela-wallet-mvp-final.tar.gz
cd sela-wallet-app

# התקן dependencies
npm install

# הגדר PostgreSQL database (אופציונלי)
npm run db:push
```

### 2. הגדרת משתני סביבה
צור קובץ `.env` עם:
```env
# חובה לפעילות בסיסית
SESSION_SECRET=your-session-secret-here
DATABASE_URL=your-postgresql-url

# אופציונלי לפונקציונליות מלאה
VITE_TRANSAK_API_KEY=your-transak-key
VITE_PINATA_API_KEY=your-pinata-key
VITE_PINATA_SECRET_KEY=your-pinata-secret
```

### 3. הרץ את האפליקציה
```bash
npm run dev
```

## פריסה ב-Replit

### אפשרות 1: העלאה ישירה
1. צור Repl חדש (Node.js)
2. העלה את התוכן של `sela-wallet-app/`
3. הרץ `npm install`
4. הגדר משתני סביבה ב-Secrets
5. הרץ `npm run dev`

### אפשרות 2: GitHub Import
1. העלה את הקוד ל-GitHub repository
2. צור Repl חדש מ-GitHub
3. בחר את ה-repository שיצרת

## פריסה ב-Vercel/Netlify

### Vercel
```bash
# התקן Vercel CLI
npm i -g vercel

# בתיקיית הפרויקט
vercel

# הגדר משתני סביבה בדשבורד Vercel
```

### Netlify
```bash
# בנה לפריסה
npm run build

# העלה את תיקיית dist/
# הגדר משתני סביבה בדשבורד Netlify
```

## פיצ'רים בגרסת MVP

### ארנק קריפטו
- תמיכה ב-Binance Smart Chain (BSC)
- אינטגרציה עם SLH token (15 עשרוניות)
- היסטוריית עסקאות
- שליחה וקבלה של טוקנים
- רכישת BNB דרך Transak
- החלפת SLH דרך PancakeSwap

### אזור אישי
- פרופיל מלא עם תמונה וכיסוי
- ביוגרפיה אישית
- סטטיסטיקות פעילות
- ניהול הגדרות פרטיות

### מערכת חנויות
- יצירה וניהול חנות
- קטגוריות מוצרים
- מלאי ומחירים
- תמונות מוצרים

### פלטפורמת בלוג
- כתיבת פוסטים עם עורך עשיר
- טיוטות ופרסום
- קטגוריות ותגים
- ממשק קריאה ידידותי

### קהילה חברתית
- פוסטים ציבוריים
- מערכת תגובות מקוננת
- לייקים ושיתופים
- פרופילים חברתיים

### קבלות דיגיטליות
- יצירת קבלות אוטומטית
- QR codes לאמות
- שמירה ב-IPFS (דרך Pinata)
- אימות אותנטיות

### סטייקינג
- פולים מרובים של SLH
- APY דינמי
- מעקב תגמולים
- משיכת רווחים

## אבטחה והגדרות
- מושבי משתמש מאובטחים
- אבטחת API keys
- הצפנת נתונים רגישים
- HTTPS חובה בפרודקשן

## תמיכה ופיתוח
- ממשק RTL מלא לעברית
- נגיש ממובייל
- PWA מוכן
- Service Worker לעבודה אופליין

## הערות חשובות
1. בפרודקשן - הגדר SESSION_SECRET חזק
2. השתמש ב-HTTPS תמיד
3. בדוק משתני סביבה לפני פריסה
4. גבה את הדאטהבייס באופן קבוע

---
נוצר על ידי צוות Sela - ינואר 2025