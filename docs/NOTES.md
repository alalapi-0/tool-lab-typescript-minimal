# 学习笔记（NOTES）

## 为何使用 `tsx` 而不是直接 `node`

Node 原生不能直接执行 `.ts`。`tsx` 会在运行时编译 TS，适合学习与脚本。

上线项目常见做法是 `tsc` 编译出 `.js` 再运行，或由打包工具统一处理。

## `npm run typecheck` 做了什么

调用 `tsc --noEmit`：**只做类型检查，不生成文件**。配合 CI 很实用（后续 Stage 会涉及）。

## 练习建议

1. 保持 wrong 示例仍注释，`npm run typecheck` 应通过。
2. 取消注释，`npm run typecheck` 应失败——阅读报错中英文关键词：`Type 'string' is not assignable to type 'number'` 等。
