# מחבר וריאנטים רב-יקומי

> מחבר בין וריאנטים מהרב-יקום.

**Languages / שפות:** [עברית](./README.md) · [繁體中文](./README.zh-TW.md) · [Ελληνικά](./README.el.md)

ערכת כלים רעיונית לגילוי, קישור וסנכרון של וריאנטים חלופיים של ישויות בין יקומים מקבילים.

## תכונות

- **גילוי וריאנטים** – סריקה וזיהוי של גרסאות חלופיות לכל ישות
- **קישור בין-יקומי** – יצירת חיבורים יציבים בין וריאנטים
- **סנכרון מצב** – סנכרון מאפיינים בין וריאנטים מקושרים (אופציונלי)
- **מעקב סטייה** – מעקב אחר הסטייה של וריאנטים לאורך זמן
- **בידוד בטוח** – שמירה על ציר-זמן מסוכנים מבודדים

## הדגמה חיה

פתחו את [`index.html`](./index.html) בדפדפן לסורק רב-יקום אינטראקטיבי עם ממשק שדה-כוכבים.

גם זמין: [繁體中文](./index.zh.html) · [Ελληνικά](./index.el.html)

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

או כמודול:

```js
import { MultiverseConnector } from './src/index.js';

const connector = new MultiverseConnector({
  originUniverse: 'Prime',
  safetyLevel: 'balanced' // 'strict' | 'balanced' | 'chaos'
});

const variants = await connector.discover('Kakashi');
const link = await connector.connect(variants[0], variants[1]);
await link.sync('chakraLevel');
```

## מבנה הפרויקט

```
multiverse-variant-connector/
├── index.html / index.zh.html / index.el.html
├── src/
│   ├── index.js
│   ├── connector.js
│   ├── variant.js
│   └── universe.js
├── examples/
│   └── basic-usage.js
├── package.json
├── LICENSE
└── README.md / README.zh-TW.md / README.el.md
```

## רמות בטיחות

| רמה        | התנהגות                                          |
|------------|--------------------------------------------------|
| `strict`   | רק יקומים ידועים, ללא קישורים באותו יקום         |
| `balanced` | אפשרות לגלות יקומים חדשים                        |
| `chaos`    | חקירה מקסימלית (יש להשתמש בזהירות)               |

## רישיון

MIT © Kakashi
