# 多元宇宙变体连接器

> 连接来自多元宇宙的变体。

一套用于发现、链接和同步平行宇宙中实体替代版本的概念工具包。

## 功能

- **变体发现** – 扫描并识别任何实体的替代版本
- **跨宇宙链接** – 在变体之间建立稳定连接
- **状态同步** – 可选地在已链接的变体之间同步属性
- **偏差追踪** – 监控变体随时间的漂移
- **安全隔离** – 将危险时间线隔离

## 在线演示

在浏览器中打开 [`index.zh.html`](./index.zh.html) 体验带星空界面的互动多元宇宙扫描器。

也可用：[希伯来语](./index.html) · [希腊语](./index.el.html)

## 安装

```bash
git clone https://github.com/kakashijkakx/multiverse-variant-connector.git
cd multiverse-variant-connector
```

无需外部依赖（纯 Node.js）。

## 快速开始（Node.js）

```bash
node examples/basic-usage.js
```

或作为模块使用：

```js
import { MultiverseConnector } from './src/index.js';

const connector = new MultiverseConnector({
  originUniverse: 'Prime',
  safetyLevel: 'balanced' // 'strict' | 'balanced' | 'chaos'
});

// 发现实体的变体
const variants = await connector.discover('Kakashi');

// 连接两个变体
const link = await connector.connect(variants[0], variants[1]);

// 同步特定属性
await link.sync('chakraLevel');
```

## 项目结构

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

## 安全级别

| 级别       | 行为                         |
|------------|------------------------------|
| `strict`   | 仅已知宇宙，禁止同宇宙链接   |
| `balanced` | 可发现新宇宙                 |
| `chaos`    | 最大探索（请谨慎使用）       |

## 许可证

MIT © Kakashi
