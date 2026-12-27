// 由 public/icon.svg 生成各尺寸 PNG：npm run icons
import { readFile } from 'node:fs/promises'
import sharp from 'sharp'

const svg = await readFile(new URL('../public/icon.svg', import.meta.url))
for (const [size, name] of [[180, 'apple-touch-icon'], [192, 'icon-192'], [512, 'icon-512']]) {
  await sharp(svg, { density: 300 }).resize(size, size).png().toFile(`public/${name}.png`)
}
