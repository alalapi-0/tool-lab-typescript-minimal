/**
 * TypeScript 最小实验
 *
 * TypeScript ≈ JavaScript + 静态类型。
 * 类型错误会在「编写/编译阶段」暴露，而不是等到运行时才抛出奇怪的错误。
 */

/** User：演示「对象形状」——必须有 id / name / role，且 role 只能是两种字面量之一 */
type User = {
  id: number;
  name: string;
  role: 'admin' | 'user';
};

/** 把用户信息格式化成一行可读字符串 */
function formatUser(user: User): string {
  return `[${user.role}] #${user.id} ${user.name}`;
}

const demo: User = {
  id: 1,
  name: '小林',
  role: 'user',
};

console.log('演示输出：');
console.log(formatUser(demo));

/*
下方示例刻意写成「类型不正确」。
如果你取消注释整段代码并保存，然后运行 npm run typecheck，
TypeScript 会在编译期报错（这正是我们想要的效果）。

const wrong: User = {
  id: 'abc', // ❌ id 应为 number，这里是 string
  name: '小王',
  role: 'guest', // ❌ role 只能是 'admin' | 'user'
};
console.log(formatUser(wrong));
*/
