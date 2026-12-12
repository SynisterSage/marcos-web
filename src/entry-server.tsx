import { renderToString } from 'react-dom/server'
import { App } from './App'
import { artworks, artworkUrl } from './artworks'
export { artworks, artworkUrl }

export function render(path: string) { return renderToString(<App path={path}/>) }
export const routes = ['/', '/work/', '/work/painting/', '/work/drawing/', '/work/collage/', '/work/ceramics/', '/about/', '/contact/', ...artworks.map(artworkUrl)]
export function metadata(path: string) {
  const work = artworks.find(art => artworkUrl(art) === path)
  if (work) return { title: `${work.title} — Marcos A. DeJesus`, description: `${work.title}, ${work.medium.toLowerCase()} by Marcos A. DeJesus.${work.year ? ` ${work.year}.` : ''} ${work.description}` }
  if (path === '/') return { title: 'Marcos A. DeJesus | Paintings and Drawings', description: 'Explore paintings, drawings, and collage by Marcos A. DeJesus, a fine arts student at Monmouth University.' }
  if (path === '/about/') return { title: 'About Marcos A. DeJesus | Artist', description: 'Meet Marcos A. DeJesus, a fine arts student at Monmouth University working across painting, drawing, and collage.' }
  if (path === '/contact/') return { title: 'Contact Marcos A. DeJesus | Artist', description: 'Contact Marcos A. DeJesus about paintings, drawings, collage, exhibitions, and other artwork.' }
  if (path === '/work/') return { title: 'Artwork Portfolio | Marcos A. DeJesus', description: 'Browse paintings, drawings, and collage by artist Marcos A. DeJesus.' }
  const section = path.split('/')[2]
  const label = `${section[0].toUpperCase()}${section.slice(1)}`
  return { title: `${label} Artwork | Marcos A. DeJesus`, description: `Browse ${label.toLowerCase()} by Marcos A. DeJesus, a fine arts student at Monmouth University.` }
}
