# 问题
项目启动时用admzip库进行文件解压操作会报错. 解压逻辑在/src/main/utils中的handleDistZip方法. 大概意思就是将dist.zip解压到zip_err目录中去
把admzip换成yauzl库也是一样的问题.报错日志如下:
```
.\ele-mb-01.exe : (node:15204) [DEP0169] DeprecationWarning: `url.parse()` behavior is not standardized and prone to er
rors that have security implications. Use the WHATWG URL API instead. CVEs are not issued for `url.parse()` vulnerabili
ties.
At line:1 char:82
+ ... .Text.UTF8Encoding]::new(); .\ele-mb-01.exe --no-sandbox 2>&1 | Tee-O ...
+                                 ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~
    + CategoryInfo          : NotSpecified: ((node:15204) [D...ulnerabilities.:String) [], RemoteException
    + FullyQualifiedErrorId : NativeCommandError

(Use `ele-mb-01 --trace-deprecation ...` to show where the warning was created)
(node:15204) [DEP0005] DeprecationWarning: Buffer() is deprecated due to security and usability issues. Please use the
Buffer.alloc(), Buffer.allocUnsafe(), or Buffer.from() methods instead.
bar
开始解压文件...
源压缩文件目录: C:\Users\16864\Downloads\测试\ele-mb-01-1.0.0-win\resources\dist.zip
目标路径: C:\Users\16864\Downloads\测试\ele-mb-01-1.0.0-win\resources\zip_err
(node:15204) UnhandledPromiseRejectionWarning: Error: 解压失败: This is caused by either a bug in Node.js or incorrect usag
e of Node.js internals.
Please open an issue with this stack trace at https://github.com/nodejs/node/issues

    at extractZip (C:\Users\16864\Downloads\测试\ele-mb-01-1.0.0-win\resources\app.asar\out\main\index.js:15:11)
    at handleDistZip (C:\Users\16864\Downloads\测试\ele-mb-01-1.0.0-win\resources\app.asar\out\main\index.js:28:9)
    at createWindow (C:\Users\16864\Downloads\测试\ele-mb-01-1.0.0-win\resources\app.asar\out\main\index.js:42:9)
    at C:\Users\16864\Downloads\测试\ele-mb-01-1.0.0-win\resources\app.asar\out\main\index.js:73:3
(node:15204) UnhandledPromiseRejectionWarning: Unhandled promise rejection. This error originated either by throwing in
side of an async function without a catch block, or by rejecting a promise which was not handled with .catch(). To term
inate the node process on unhandled promise rejection, use the CLI flag `--unhandled-rejections=strict` (see https://no
dejs.org/api/cli.html#cli_unhandled_rejections_mode). (rejection id: 2)

```
原版的electron是能够成功运行的.
![admzip_error-1.png](resources/admzip_error-1.png)![](./resources/![admzip_error-1.png](resources/admzip_error-1.png))
# 复现步骤
1. 安装依赖
2. 更改打包配置
在electron-builder.yml中添加electronDist: D:\\soft\\electron:
3. D:\\soft\\electron目录里放的就是群文件下的electron.exe文件
```yml
appId: com.electron.app
productName: ele-mb-01
electronDist: D:\\soft\\electron
directories:
  buildResources: build
```
3. 启动项目
打包完成后是zip格式的,解压后有个start_with_log.bat, 双击运行即可
# 相关命令
本地启动: pmpm dev
打包: pnpm build:win

