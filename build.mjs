// Longtide Instruments. Developed by Syed Muhammad Tayyab
// npm install, then: npm run build   (writes one self-contained index.html)
import { build } from 'esbuild'
import { readFileSync, readdirSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

process.chdir(fileURLToPath(new URL('.', import.meta.url)))
const text = p => readFileSync(p, 'utf8').replace(/\r\n/g, '\n')
const b64 = p => readFileSync('src/' + p).toString('base64')

// 1. src/images.js lists every picture in src/img
const names = readdirSync('src/img').filter(f => f.endsWith('.webp')).map(f => f.slice(0, -5)).sort()
const id = n => 'i_' + n.replaceAll('-', '_')
writeFileSync('src/images.js', '// written by build.mjs\n' + names.map(n => `import ${id(n)} from "./img/${n}.webp"`).join('\n')
  + '\nexport default {' + names.map(n => `"${n}":${id(n)}`).join(',') + '}\n')

// 2. bundle the scripts, with the pictures inside
const out = await build({ entryPoints: ['src/main.js'], bundle: true, minify: true, format: 'iife', write: false, loader: { '.webp': 'dataurl' }, logLevel: 'error' })
const js = out.outputFiles[0].text.replaceAll('</script', '<\\/script')

// 3. put fonts, styles, pictures and scripts into the page
const css = text('src/style.css').replace(/url\((fonts\/[^)]+)\)/g, (_, p) => `url(data:font/woff2;base64,${b64(p)})`)
const html = text('src/index.html')
  .replace(/src="(img\/[^"]+)"/g, (_, p) => `src="data:image/webp;base64,${b64(p)}"`)
  .replace('<link rel="stylesheet" href="style.css">', () => `<style>${css}</style>`)
  .replace('<script src="app.js"></script>', () => `<script>${js}</script>`)
writeFileSync('index.html', html)
console.log('index.html', Math.round(html.length / 1024), 'KB')
