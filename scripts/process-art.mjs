import { readdir, mkdir, writeFile } from 'node:fs/promises'
import path from 'node:path'
import sharp from 'sharp'

const source = 'projects'
const destination = 'public/art'
await mkdir(destination, { recursive: true })
const files = (await readdir(source)).filter((file) => /\.(jpe?g)$/i.test(file) && file !== 'SoftenYourGrip.jpg')
const dimensions = {}
for (const file of files) {
  const metadata = await sharp(path.join(source, file)).metadata()
  dimensions[file] = { width: metadata.width, height: metadata.height }
  const slug = path.parse(file).name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
  for (const width of [480, 960, 1600]) {
    await sharp(path.join(source, file)).rotate().resize({ width, withoutEnlargement: true }).webp({ quality: 78, effort: 5 }).toFile(path.join(destination, `${slug}-${width}.webp`))
  }
}
await writeFile('src/image-dimensions.json', `${JSON.stringify(dimensions, null, 2)}\n`)
console.log(`Processed ${files.length} artwork images.`)
