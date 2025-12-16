const fs = require('fs')
const path = require('path')

module.exports = async function (ctx) {
    console.log(ctx.appOutDir);
    
  const src = path.join(
    ctx.appOutDir,
    'resources',
    'start_with_log.bat'
  )

  const dest = path.join(
    ctx.appOutDir,
    'start_with_log.bat'
  )

  fs.copyFileSync(src, dest)
}
