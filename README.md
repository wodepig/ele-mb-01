# 问题
添加electron-store后无法运行，用mimiblink打包成功,运行报错, 日志在**报错/app.log**
https://github.com/sindresorhus/electron-store/issues/289
vite下正确的使用方式:
```ts
import StorePkg from 'electron-store';
//@ts-ignore
const Store = StorePkg.default || StorePkg;
const windowStore = new Store({ name: 'window' });
```

## 命令
本地启动: pmpm dev
打包: pnpm build:win
## 其他
miniblink132_251212打包正常,运行正常