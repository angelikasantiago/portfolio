import { mkdir } from 'node:fs/promises'
import sharp from 'sharp'

const outputDirectory = 'public/images/optimized'
const assets = [
  { file: 'public/images/bg.jpg', name: 'bg', widths: [640, 1024, 1440, 1600] },
  { file: 'public/images/aika.png', name: 'aika', widths: [360, 540, 720, 960, 1200] },
  { file: 'public/images/rak-1.png', name: 'rak-1', widths: [480, 768, 1024, 1307] },
]

await mkdir(outputDirectory, { recursive: true })

for (const asset of assets) {
  const { width: sourceWidth } = await sharp(asset.file).metadata()
  if (!sourceWidth) throw new Error(`Could not read image width: ${asset.file}`)

  for (const width of asset.widths.filter(candidate => candidate <= sourceWidth)) {
    for (const format of ['avif', 'webp']) {
      const image = sharp(asset.file).resize({ width, withoutEnlargement: true })
      const output = format === 'avif'
        ? image.avif({ quality: 52, effort: 5 })
        : image.webp({ quality: 82, effort: 5 })

      await output.toFile(`${outputDirectory}/${asset.name}-${width}.${format}`)
    }
  }
}
