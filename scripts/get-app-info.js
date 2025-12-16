// scripts/get-app-info.js
const fs = require('fs');
const path = require('path');

// 读取package.json（相对于当前脚本的路径，根据实际项目结构调整）
const packageJsonPath = path.join(__dirname, '../package.json');
const packageJson = JSON.parse(fs.readFileSync(packageJsonPath, 'utf8'));

// 导出应用名称（name字段），可额外导出version、productName等
module.exports = {
  appName: packageJson.name, // 核心：读取name字段
  appVersion: packageJson.version,
  productName: packageJson.build?.productName || packageJson.name // 兼容electron-builder的productName
};