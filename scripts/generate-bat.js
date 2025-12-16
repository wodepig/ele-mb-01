// scripts/generate-bat.js
const fs = require('fs');
const path = require('path');
// const { appName } = require('./get-app-info');

const genBatFile = async (context)=>{
    
// console.log(context);
console.log('context.appInfo',context.appInfo);
// console.log(context.packager);
// console.log(context.packager.info._appInfo);
// console.log(context.packager.info._appInfo.productName);
const appName = context.packager.info._appInfo.productName
// 1. 定义bat脚本内容模板（动态替换应用名称）
const batTemplate = `@echo off
chcp 65001 >nul 2>&1
cd /d "%~dp0"
powershell -Command "$OutputEncoding = [Console]::OutputEncoding = [System.Text.UTF8Encoding]::new(); .\\${appName}.exe --no-sandbox 2>&1 | Tee-Object -FilePath app.log"
pause
`;

// 2. 定义bat文件输出路径（项目根目录的scripts临时目录，打包时会复制）
const batOutputPath = path.join(__dirname, 'start_with_log.bat');

// 3. 生成bat文件
fs.writeFileSync(batOutputPath, batTemplate, 'utf8');
console.log(`✅ 已生成批处理脚本：${batOutputPath}（应用名称：${appName}）`);
}
module.exports = async (context) => {
  await genBatFile(context)
}