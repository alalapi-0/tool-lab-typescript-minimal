# tool-lab-typescript-minimal

最小 **TypeScript** 示例：`User` 类型 + 格式化函数 + 控制台输出；附带一段**注释掉的错误写法**，用来体会类型检查。

## 这个工具是什么

- **TypeScript**：JavaScript 的超集，核心是「静态类型系统」。源码是 `.ts`，运行前通过编译器（`tsc`）或工具链（如 `tsx`）处理。
- **不是一门完全不同的语言**：语法大部分与 JS 相同；多出来的是类型标注（如 `: User`）与更严格的检查规则。

## 这个最小实验验证什么

- `npm run start` 能在终端打印格式化后的用户信息。
- 取消注释 `src/main.ts` 底部的 `wrong` 示例后，`npm run typecheck` **应当报错**，提示 `id` / `role` 类型不对。

## 为什么类型检查能减少错误

- 许多 bug 本质是「数据结构不符合假设」（字段缺失、类型不对）。TS 让你在提交代码前就发现这些问题。
- 编辑器能获得更好的自动补全与跳转。

## 安装步骤

```bash
cd tool-lab-typescript-minimal
npm install
```

## 运行步骤

```bash
npm run start
```

可选（静态检查，不落盘 JS）：

```bash
npm run typecheck
```

## 成功后应该看到什么

终端输出类似：

```
演示输出：
[user] #1 小林
```

## 常见失败原因

| 现象 | 可能原因 |
| --- | --- |
| `tsx: command not found` | 未在项目目录执行 `npm install` |
| `typecheck` 报错看不懂 | 先看报错行列号，对照 `User` 类型定义 |

## 下一步可以怎么扩展

- 把 `formatUser` 改成接收可选字段（`email?: string`）。
- 试用联合类型、`readonly`、泛型函数。

## 安全注意事项

- 控制台脚本实验；不涉及密钥。

## 不确定语法时怎么办

请以 TypeScript 官方文档为准：`https://www.typescriptlang.org/docs/`

笔记：[`docs/NOTES.md`](./docs/NOTES.md)。
