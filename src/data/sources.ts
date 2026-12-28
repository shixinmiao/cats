import { copy } from '../copy'
import type { Source } from './types'

// 上屏题名、作者和用途在 src/copy.ts。这里只保留网址。
const text = copy.sources

export const sources: Source[] = [
  { id: 'R01', url: 'https://pubmed.ncbi.nlm.nih.gov/15073370/', ...text.R01 },
  { id: 'R02', url: 'https://www.metmuseum.org/art/collection/search/552880', ...text.R02 },
  { id: 'R03', url: 'https://pubmed.ncbi.nlm.nih.gov/41308130/', ...text.R03 },
  { id: 'R04', url: 'https://web.bio.pku.edu.cn/en/index/detail-2263.html', ...text.R04 },
  { id: 'R05', url: 'https://pubmed.ncbi.nlm.nih.gov/19602409/', ...text.R05 },
  { id: 'R06', url: 'https://doi.org/10.1111/j.1469-7998.1991.tb04749.x', ...text.R06 },
  { id: 'R07', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8790375/', ...text.R07 },
  { id: 'R08', url: 'https://www.nature.com/articles/s41598-020-73426-0', ...text.R08 },
  { id: 'R09', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4019884/', ...text.R09 },
  { id: 'R10', url: 'https://pubmed.ncbi.nlm.nih.gov/31550468/', ...text.R10 },
  { id: 'R11', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6720588/', ...text.R11 },
  { id: 'R12', url: 'https://ccmc.luddy.iu.edu/news-archive/why-do-people-watch-cat-videos.html', ...text.R12 },
  { id: 'R13', url: 'https://nhm.org/stories/dont-be-scaredy-black-cats', ...text.R13 },
  { id: 'R14', url: 'https://www.museumofcambridge.org.uk/2021/11/folklore-in-cambridgeshire/', ...text.R14 },
]

export const sourceMap: Record<string, Source> = Object.fromEntries(
  sources.map((s) => [s.id, s]),
)
