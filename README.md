# 提示词批量生成器 · Prompt Matrix

[English](README.en.md)

把一条提示词模板与多组变量组合，批量生成测试样本，导出 JSONL 或纯文本。

[在线使用](https://modb-api.github.io/prompt-matrix/) · [AI 模型选型与接入指南](https://modb-api.github.io/ai-model-guide/) · [ModbAPI 模型与价格](https://modbapi.com/zh/?utm_source=github&utm_medium=referral&utm_campaign=prompt-matrix&utm_content=readme)

## 使用方法

### 1. 设计对照

让同一个变量名出现在多个位置，每条样本内会保持一致。只改变一个变量时，其他数组保留一个值即可。

### 2. 检查规模

样本数等于各变量选项数量的乘积。重复选项会保留，未引用的变量会提示。单批最多 1000 条。

### 3. 保留实验记录

JSONL 每行包含 id、variables 和 prompt。比较模型回答时用 id 对齐相同提示词。

## 可复现示例

示例中 2 种商品 × 3 种风格 = 6 条提示词。第一条为“为纸灯写一条俏皮的短标题，限制在 12 字内。”把模板里的 `{{商品}}` 再写一次仍是 6 条。

## 本地运行与隐私

下载仓库后直接打开 `index.html`，无需依赖、构建步骤或 API Key。输入和计算结果只存在于当前页面，不会发送给模型服务。导出文件会保留在本机；刷新前请先下载需要的结果。

页面入口为 `index.html`，逻辑在 `app.js`，样式在 `style.css`。发布时将 GitHub Pages 指向 `main` 分支根目录。报告问题请使用脱敏样例并附上预期结果。

## 如何控制组合数量？

每个变量先保留两个值。三组变量会得到八种组合，先抽查格式，再扩充样本。

[GPT Image 2.6 Flare 与 Sunburst：海报小字测试](https://modb-api.github.io/ai-model-guide/guide-image-typography.html) · [gpt-image-2.6-flare](https://modb-api.github.io/ai-model-guide/gpt-image-2.6-flare.html) · [gpt-image-2.6-sunburst](https://modb-api.github.io/ai-model-guide/gpt-image-2.6-sunburst.html) · [Nano Banana API · 构图实验室](https://modb-api.github.io/nano-banana-api/) · [AI 模型回答盲测台 · Blind Pair Review](https://modb-api.github.io/llm-blind-test/)
