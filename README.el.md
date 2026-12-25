# Συνδετήρας Παραλλαγών Πολυσύμπαντος

> Συνδέστε παραλλαγές από το πολυσύμπαν.

Ένα εννοιολογικό εργαλείο για την ανακάλυψη, σύνδεση και συγχρονισμό εναλλακτικών εκδόσεων οντοτήτων σε παράλληλα σύμπαντα.

## Χαρακτηριστικά

- **Ανακάλυψη παραλλαγών** – Σάρωση και αναγνώριση εναλλακτικών εκδόσεων οποιασδήποτε οντότητας
- **Δια-συμπαντική σύνδεση** – Δημιουργία σταθερών συνδέσεων μεταξύ παραλλαγών
- **Συγχρονισμός κατάστασης** – Προαιρετικός συγχρονισμός ιδιοτήτων μεταξύ συνδεδεμένων παραλλαγών
- **Παρακολούθηση απόκλισης** – Παρακολούθηση της απόκλισης των παραλλαγών με την πάροδο του χρόνου
- **Ασφαλής απομόνωση** – Διατήρηση επικίνδυνων χρονογραμμών απομονωμένων

## Ζωντανή επίδειξη

Ανοίξτε το [`index.el.html`](./index.el.html) στον περιηγητή για διαδραστικό σαρωτή πολυσύμπαντος με διεπαφή αστεριών.

Διαθέσιμα επίσης: [Εβραϊκά](./index.html) · [Κινέζικα](./index.zh.html)

## Εγκατάσταση

```bash
git clone https://github.com/kakashijkakx/multiverse-variant-connector.git
cd multiverse-variant-connector
```

Χωρίς εξωτερικές εξαρτήσεις (καθαρό Node.js).

## Γρήγορη έναρξη (Node.js)

```bash
node examples/basic-usage.js
```

Ή ως module:

```js
import { MultiverseConnector } from './src/index.js';

const connector = new MultiverseConnector({
  originUniverse: 'Prime',
  safetyLevel: 'balanced' // 'strict' | 'balanced' | 'chaos'
});

// Ανακάλυψη παραλλαγών μιας οντότητας
const variants = await connector.discover('Kakashi');

// Σύνδεση δύο παραλλαγών
const link = await connector.connect(variants[0], variants[1]);

// Συγχρονισμός συγκεκριμένης ιδιότητας
await link.sync('chakraLevel');
```

## Δομή έργου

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
└── README.md / README.zh-CN.md / README.el.md
```

## Επίπεδα ασφαλείας

| Επίπεδο    | Συμπεριφορά                                      |
|------------|--------------------------------------------------|
| `strict`   | Μόνο γνωστά σύμπαντα, χωρίς συνδέσεις στο ίδιο   |
| `balanced` | Δυνατότητα ανακάλυψης νέων συμπάντων             |
| `chaos`    | Μέγιστη εξερεύνηση (χρησιμοποιήστε με προσοχή)   |

## Άδεια

MIT © Kakashi
