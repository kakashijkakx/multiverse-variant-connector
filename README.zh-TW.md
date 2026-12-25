# 多元宇宙變體連接器

> 連接來自多元宇宙的變體。

一套用於發現、連結和同步平行宇宙中實體替代版本的概念工具包。

## 功能

- **變體發現** – 掃描並識別任何實體的替代版本
- **跨宇宙連結** – 在變體之間建立穩定連接
- **狀態同步** – 可選地在已連結的變體之間同步屬性
- **偏差追蹤** – 監控變體隨時間的漂移
- **安全隔離** – 將危險時間線隔離

## 線上演示

在瀏覽器中開啟 [`index.zh.html`](./index.zh.html) 體驗帶星空介面的互動多元宇宙掃描器。

也可用：[希伯來語](./index.html) · [希臘語](./index.el.html)

## 安裝

```bash
git clone https://github.com/kakashijkakx/multiverse-variant-connector.git
cd multiverse-variant-connector
```

無需外部依賴（純 Node.js）。

## 快速開始（Node.js）

```bash
node examples/basic-usage.js
```

或作為模組使用：

```js
import { MultiverseConnector } from './src/index.js';

const connector = new MultiverseConnector({
  originUniverse: 'Prime',
  safetyLevel: 'balanced' // 'strict' | 'balanced' | 'chaos'
});

// 發現實體的變體
const variants = await connector.discover('Kakashi');

// 連接兩個變體
const link = await connector.connect(variants[0], variants[1]);

// 同步特定屬性
await link.sync('chakraLevel');
```

## 專案結構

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

## 安全級別

| 級別       | 行為                         |
|------------|------------------------------|
| `strict`   | 僅已知宇宙，禁止同宇宙連結   |
| `balanced` | 可發現新宇宙                 |
| `chaos`    | 最大探索（請謹慎使用）       |

## 授權條款

MIT © Kakashi
