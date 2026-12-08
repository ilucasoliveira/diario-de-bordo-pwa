const fs = require('node:fs/promises')
const { minify } = require('html-minifier-terser')
const terser = require('terser')

async function build() {
  const css = await fs.readFile('src/style.css', 'utf8')
  const template = await fs.readFile('src/index.html', 'utf8')
  const html = template.replace('<link rel="stylesheet" href="./style.css">', '<style>' + css + '</style>')
  await fs.writeFile('index.html', await minify(html, { collapseWhitespace: true, minifyCSS: true }))
  for (const name of ['script.js', 'service-worker.js']) {
    const source = await fs.readFile('src/' + name, 'utf8')
    const result = await terser.minify(source, { compress: true, mangle: true })
    await fs.writeFile(name, result.code)
  }
}
build().catch(error => { console.error(error); process.exitCode = 1 })
