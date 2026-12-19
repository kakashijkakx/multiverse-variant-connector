# מחבר גרסאות היקום המקביל

> חבר בין גרסאות מהיקומים המקבילים.

ערכת כלים רעיונית לגילוי, קישור וסנכרון של גרסאות חלופיות של ישויות בין יקומים מקבילים.

## תכונות

- **גילוי גרסאות** – סרוק וזהה גרסאות חלופיות של כל ישות
- **קישור בין-יקומי** – צור חיבורים יציבים בין גרסאות
- **סנכרון מצב** – סנכרן מאפיינים בין גרסאות מקושרות (אופציונלי)
- **מעקב סטייה** – עקוב אחרי איך הגרסאות מתרחקות עם הזמן
- **בידוד בטוח** – שמור על ציר-זמן מסוכנים מבודדים

## הדגמה חיה

פתח את [`index.html`](./index.html) בדפדפן שלך לסורק יקומים אינטראקטיבי עם ממשק שדה-כוכבים.

## התקנה

```bash
git clone https://github.com/kakashijkakx/multiverse-variant-connector.git
cd multiverse-variant-connector
```

אין תלויות חיצוניות (Node.js טהור).

## התחלה מהירה (Node.js)

```bash
node examples/basic-usage.js
```

או השתמש כמודול:

```js
import { MultiverseConnector } from './src/index.js';

const connector = new MultiverseConnector({
  originUniverse: 'Prime',
  safetyLevel: 'balanced' // 'strict' | 'balanced' | 'chaos'
});

// גלה גרסאות של ישות
const variants = await connector.discover('Kakashi');

// חבר בין שתי גרסאות
const link = await connector.connect(variants[0], variants[1]);

// סנכרן מאפיין ספציפי
await link.sync('chakraLevel');
```

## מבנה הפרויקט

```
multiverse-variant-connector/
├── index.html              # הדגמה אינטראקטיבית באינטרנט
├── src/
│   ├── index.js            # נקודת כניסה
│   ├── connector.js        # מחלקת MultiverseConnector
│   ├── variant.js          # מחלקת Variant
│   └── universe.js         # מחלקת Universe
├── examples/
│   └── basic-usage.js      # הדגמת שורת פקודה
├── package.json
├── LICENSE
└── README.md
```

## רמות בטיחות

| רמה        | התנהגות                                          |
|------------|--------------------------------------------------|
| `strict`   | רק יקומים ידועים, ללא קישורים באותו יקום         |
| `balanced` | יכול לגלות יקומים חדשים                          |
| `chaos`    | חקירה מקסימלית (השתמש בזהירות)                   |

## רישיון

MIT © Kakashi
