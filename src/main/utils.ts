

import { is } from '@electron-toolkit/utils'
import { dirname, join } from 'path'
import fs, { createWriteStream } from 'fs'
import { app} from 'electron'
import yauzl from 'yauzl'
// eslint-disable-next-line @typescript-eslint/no-require-imports
const AdmZip = require('adm-zip')
// 用admzip的形式解压 ZIP 文件
const extractZip = async (zipPath: string, extractTo: string): Promise<void> => {
  try {
    const zip = new AdmZip(zipPath)
    zip.extractAllTo(extractTo, true)
    console.log('解压成功')
  } catch (error) {
    throw new Error(`解压失败: ${(error as Error).message}`)
  }
}


// 用Yauzl的形式解压
const extractZip4Yauzl = async (zipPath: string, extractTo: string): Promise<void> => {
  return new Promise((resolve, reject) => {
    console.log('3开始解压文件...')

    yauzl.open(zipPath, { lazyEntries: true }, (err, zipfile) => {
      console.log('4' + zipPath +extractTo)
      if (err) {
        reject(new Error(`解压失败: ${err.message}`))
        return
      }
      console.log('5')
      zipfile.readEntry()

      zipfile.on('entry', (entry) => {
        console.log('6')
        if (/\/$/.test(entry.fileName)) {
          // 处理目录
          const dirPath = join(extractTo, entry.fileName)
          console.log('7'+dirPath)
          try {
            if (!fs.existsSync(dirPath)) {
              fs.mkdirSync(dirPath, { recursive: true })
            }
            zipfile.readEntry()
          } catch (mkdirErr) {
            console.log('8')
            zipfile.close()
            reject(new Error(`创建目录失败: ${JSON.stringify(mkdirErr)}`))
          }
        } else {
          // 处理文件
          const filePath = join(extractTo, entry.fileName)
          const dirPath = dirname(filePath)
          console.log('9'+filePath+dirPath)
          // 确保目录存在
          try {
            if (!fs.existsSync(dirPath)) {
              fs.mkdirSync(dirPath, { recursive: true })
            }
          } catch (mkdirErr) {
            zipfile.close()
            reject(new Error(`创建目录失败: ${JSON.stringify(mkdirErr)}`))
            return
          }
          console.log('10')
          // 解压文件
          zipfile.openReadStream(entry, (readErr, readStream) => {
            if (readErr) {
              zipfile.close()
              console.log('11')
              reject(new Error(`读取文件失败: ${readErr.message}`))
              return
            }
            console.log('12')
            const writeStream = createWriteStream(filePath)
            readStream.pipe(writeStream)

            writeStream.on('close', () => {
              zipfile.readEntry()
            })

            writeStream.on('error', (writeErr) => {
              zipfile.close()
              console.log('13')
              reject(new Error(`写入文件失败: ${writeErr.message}`))
            })
          })
        }
      })

      zipfile.on('end', () => {
        console.log(`文件解压完成: ${extractTo}`)
        resolve()
      })

      zipfile.on('error', (zipErr) => {
        console.log('14'+zipErr.message)
        reject(new Error(`解压失败: ${zipErr.message}`))
      })
    })
  })
}

export const handleDistZip = async ()=>{
  const appDir = getAppDir()
  const distZipPath = join(appDir, 'dist.zip')
  console.log('源压缩文件目录:', distZipPath)
  if(!fs.existsSync(distZipPath)){
    console.log('压缩包不存在, 请先创建一个')
    return  false
  }
  const distDir = join(appDir, 'zip_err')
  console.log('目标路径:', distDir)
  // 用两种不同的库进行解压操作
  await extractZip(distZipPath, distDir)
  // await extractZip4Yauzl(distZipPath, distDir)
  return true
}

// 获取程序运行目录
export const getAppDir = (): string => {
  if (is.dev) {
    return join(__dirname, '../../')
  }
  return join(app.getAppPath(), '../')
}


