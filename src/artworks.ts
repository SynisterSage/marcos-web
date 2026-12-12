export type Medium = 'Painting' | 'Drawing' | 'Collage' | 'Ceramics'
export type Artwork = {
  file: string
  slug?: string
  imageUrl?: string
  width?: number
  height?: number
  featured?: boolean
  title: string
  medium: Medium
  year?: string
  materials?: string
  dimensions?: string
  description: string
}

export const artworks: Artwork[] = [
  { file: 'DeJesus_Celestial Gaze of the Subconscious Mind_AcrylicPaint_24x20_2025.jpg', title: 'Celestial Gaze of the Subconscious Mind', medium: 'Painting', year: '2025', materials: 'Acrylic paint', dimensions: '24 × 20', description: 'A figure in profile beneath a patterned night sky, surrounded by branching forms and concentric color.' },
  { file: 'Fav Ink1.jpg', title: 'Untitled 2', medium: 'Drawing', description: 'A tightly layered black ink drawing of interlocking faces, eyes, and spirals.' },
  { file: 'DeJesus_Love Me If Only For Tonight_AcrylicPaint&OilPastel_16x20_2024.jpg', title: 'Love Me If Only For Tonight', medium: 'Painting', year: '2024', materials: 'Acrylic paint and oil pastel', dimensions: '16 × 20', description: 'Bright rings and geometric marks cross a dark ground.' },
  { file: 'MD-B01.Drawing 1.jpeg', title: 'Untitled 15', medium: 'Drawing', description: 'A horizontal monochrome drawing of a figure with curling forms.' },
  { file: 'DeJesus_FragileExistence.jpeg', title: 'Fragile Existence', medium: 'Drawing', description: 'A fragmented grayscale face set against a warm red ground.' },
  { file: 'MD-B06.Painting 1.jpeg', title: 'Untitled 19', medium: 'Painting', description: 'A suspended golden face above a sparse landscape.' },
  { file: 'MD-B07.Heavenhell collage.jpeg', title: 'Heaven/Hell', medium: 'Collage', description: 'A vertical collage of figures and symbolic imagery against a blue sky.' },
  { file: 'DeJesus_Soften Your Grip and Let Go_16x20_2024.jpg', title: 'Soften Your Grip and Let Go', medium: 'Painting', year: '2024', dimensions: '16 × 20', description: 'A vivid scene of celestial forms, stars, and flowing color.' },
  { file: 'IMG_2932.jpeg', title: 'Untitled 4', medium: 'Drawing', description: 'A dense black line drawing of overlapping faces, eyes, teeth, and spirals.' },
  { file: 'TheBeautyOfEnlightenment 1.jpeg', title: 'The Beauty of Enlightenment', medium: 'Painting', description: 'A surreal interior scene with a floating face, flower, and checkerboard floor.' },
  { file: 'MD-B08.Creation collage.jpeg', title: 'Creation', medium: 'Collage', description: 'A layered collage of historical figures and circular forms.' },
  { file: 'landscape.jpeg', title: 'Untitled 20', medium: 'Painting', description: 'A colorful landscape of flowing lines, a tree, and a luminous circular sky.' },
  { file: 'DeJesus.jpeg', title: 'Untitled 1', medium: 'Painting', description: 'A surreal horizontal painting of a face, raised hand, and stairway.' },
  { file: 'IMG_2106.jpeg', title: 'Untitled 3', medium: 'Drawing', description: 'A dark drawing of a tree and a suspended figure.' },
  { file: 'IMG_4081.jpg', title: 'Untitled 5', medium: 'Drawing', description: 'An expressive black line portrait with wide eyes.' },
  { file: 'IMG_4378.jpg', title: 'Untitled 6', medium: 'Painting', description: 'A horizontal abstract painting with circular swirls of blue, green, and red.' },
  { file: 'IMG_4397.jpg', title: 'Untitled 7', medium: 'Drawing', description: 'A loosely drawn portrait in dark line on pale paper.' },
  { file: 'IMG_4406.jpg', title: 'Untitled 8', medium: 'Painting', description: 'A vertical abstract composition with circular forms and dark blue.' },
  { file: 'IMG_5163.jpg', title: 'Untitled 9', medium: 'Painting', description: 'A colorful, close-up painted face with blue ears and pink lips.' },
  { file: 'IMG_5206.jpg', title: 'Untitled 10', medium: 'Painting', description: 'A colorful painted face with concentric rainbow lines.' },
  { file: 'IMG_5222.jpg', title: 'Untitled 11', medium: 'Drawing', description: 'A black line portrait with asymmetrical facial features.' },
  { file: 'IMG_5265.jpg', title: 'Untitled 12', medium: 'Painting', description: 'A gestural abstract painting in blue, pink, yellow, and green.' },
  { file: 'IMG_6885.jpg', title: 'Untitled 13', medium: 'Painting', description: 'A colorful abstract painting of repeating rings and small circular marks.' },
  { file: 'IMG_6966.jpg', title: 'Untitled 14', medium: 'Painting', description: 'A vivid abstract painting of layered spirals and curved bands.' },
  { file: 'MD-A03.Beauty.jpeg', title: 'Beauty', medium: 'Painting', description: 'A portrait with a pale face framed by colorful marks.' },
  { file: 'MD-B02.Drawing 1.jpeg', title: 'Untitled 16', medium: 'Drawing', description: 'A monochrome portrait with an open mouth and inset eyes.' },
  { file: 'MD-B04.Drawing2.jpeg', title: 'Untitled 17', medium: 'Drawing', description: 'A grayscale still life with a skull and rounded objects.' },
  { file: 'MD-B05.Painting 1.jpeg', title: 'Untitled 18', medium: 'Painting', description: 'A photograph showing four painted panels with different landscapes and figures.' },
]

export function slugFor(artwork: Artwork) {
  if (artwork.slug) return artwork.slug
  return artwork.file.replace(/\.[^.]+$/, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
}
export function artworkUrl(artwork: Artwork) { return `/work/${slugFor(artwork)}/` }
export function imageUrl(artwork: Artwork, width: 480 | 960 | 1600) {
  return artwork.imageUrl ? `${artwork.imageUrl}?w=${width}&auto=format` : `/art/${slugFor(artwork)}-${width}.webp`
}

export type AboutContent = { intro?: string; practice?: unknown[]; experience?: unknown[]; imageUrl?: string }
export let aboutContent: AboutContent | undefined
export let sanityProjectsLoaded = false

export async function loadSanityContent() {
  const endpoint = 'https://seqsbm4f.api.sanity.io/v2025-01-01/data/query/production'
  const fetchQuery = async <T,>(query: string): Promise<T | undefined> => {
    try {
      const response = await fetch(`${endpoint}?query=${encodeURIComponent(query)}`)
      if (!response.ok) return undefined
      const data = await response.json()
      return data.result as T
    } catch { return undefined }
  }
  const [projects, about] = await Promise.all([
    fetchQuery<Array<Artwork & { slug: string; imageUrl: string; width: number; height: number }>>('*[_type == "project"] | order(order asc) {title, "slug": slug.current, medium, year, materials, dimensions, description, featured, order, "imageUrl": image.asset->url, "width": image.asset->metadata.dimensions.width, "height": image.asset->metadata.dimensions.height}'),
    fetchQuery<AboutContent>('*[_type == "about" && _id == "about-marcos"][0] {intro, practice, experience, "imageUrl": image.asset->url}'),
  ])
  if (projects) {
    artworks.splice(0, artworks.length, ...projects.map(project => ({...project, file: project.slug})))
    sanityProjectsLoaded = true
  }
  if (about) aboutContent = about
}
