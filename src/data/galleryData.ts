import type { GalleryItem, BlogPost } from '../types'

export const galleryItems: GalleryItem[] = [
  {
    id: 'g1',
    title: "Pitcher's Game 2026",
    event: "Pitcher's Game",
    year: 2026,
    category: 'photo',
    color: '#38BDF8',
    image: 'https://ik.imagekit.io/ecellgcoea/ecell-website/ecellgcoea/events/pitchers2.webp',
  },
  {
    id: 'g2',
    title: 'E-Sammelan 2025 Conclave',
    event: 'E-Sammelan',
    year: 2025,
    category: 'photo',
    color: '#1E50FF',
    image: 'https://ik.imagekit.io/ecellgcoea/ecell-website/ecellgcoea/events/esammelan1.webp',
  },
  {
    id: 'g3',
    title: 'E-Sammelan Stage & Audience',
    event: 'E-Sammelan',
    year: 2025,
    category: 'photo',
    color: '#FFD700',
    image: 'https://ik.imagekit.io/ecellgcoea/ecell-website/ecellgcoea/events/esammelan2.webp',
  },
  {
    id: 'g4',
    title: 'National Entrepreneurship Challenge 25',
    event: 'NEC 25',
    year: 2025,
    category: 'photo',
    color: '#00FF88',
    image: 'https://ik.imagekit.io/ecellgcoea/ecell-website/ecellgcoea/events/nec1.webp',
  },
  {
    id: 'g5',
    title: "Pitcher's Game Showcase",
    event: "Pitcher's Game",
    year: 2025,
    category: 'photo',
    color: '#FF8C00',
    image: 'https://ik.imagekit.io/ecellgcoea/ecell-website/ecellgcoea/events/pitchers1.jpg',
  },
  {
    id: 'g6',
    title: 'Sameer Kubde — Keynote Session',
    event: 'Speakers',
    year: 2025,
    category: 'photo',
    color: '#38BDF8',
    image: 'https://ik.imagekit.io/ecellgcoea/ecell-website/ecellgcoea/speakers/sameerkubde.webp',
  },
  {
    id: 'g7',
    title: 'Mr. Chandan Jha — AVP @GeeksforGeeks',
    event: 'Speakers',
    year: 2025,
    category: 'photo',
    color: '#818CF8',
    image: 'https://ik.imagekit.io/ecellgcoea/ecell-website/ecellgcoea/speakers/chandanjha.webp',
  },
  {
    id: 'g8',
    title: 'Manoj Bhende — Industrial Ventures',
    event: 'Speakers',
    year: 2025,
    category: 'photo',
    color: '#34D399',
    image: 'https://ik.imagekit.io/ecellgcoea/ecell-website/ecellgcoea/speakers/sachinjadhao.webp',
  },
  {
    id: 'g9',
    title: 'Ranjit Band — Alumni Mentorship',
    event: 'Speakers',
    year: 2025,
    category: 'photo',
    color: '#60A5FA',
    image: 'https://ik.imagekit.io/ecellgcoea/ecell-website/ecellgcoea/speakers/ranjitband.webp',
  },
]

export const blogPosts: BlogPost[] = [
  {
    id: 'price-almost-1000',
    title: 'The Price That Was Almost ₹1000',
    slug: '/blogs/the-price-that-was-almost-1000',
    tag: 'Pricing Psychology',
    excerpt:
      'Why ₹999 feels meaningfully lower than ₹1,000 — exploring charm pricing, the left-digit effect, and how consumer perception shapes buying decisions.',
    image: 'https://ik.imagekit.io/ecellgcoea/ecell-website/ecellgcoea/blogs/the-price-that-was-almost-1000.jpeg',
    url: 'https://medium.com/@ecell_gcoea',
  },
  {
    id: 'jar-almost-empty',
    title: 'The Jar That Was Almost Empty',
    slug: '/blogs/the-jar-that-was-almost-empty',
    tag: 'Consumer Behavior',
    excerpt:
      'Insights from the classic scarcity experiment on how limited availability heightens perceived value and drives urgency in modern marketing.',
    image: 'https://ik.imagekit.io/ecellgcoea/ecell-website/ecellgcoea/blogs/the-jar-that-was-almost-empty.jpeg',
    url: 'https://medium.com/@ecell_gcoea',
  },
]

export const pressKitItems = [
  { title: 'E-Cell GCOEA Logo (SVG)', description: 'Official vector logo for print and digital use', type: 'vector' },
  { title: 'Team NEXORA Logo Pack', description: 'Full logo suite with dark/light variants', type: 'vector' },
  { title: 'E-Sammelan Banner Templates', description: 'Social media and print banner templates', type: 'template' },
  { title: 'Brand Guidelines PDF', description: 'Typography, colors, and usage guidelines', type: 'document' },
  { title: 'Media Kit (Press Release)', description: 'Official press release and fact sheet', type: 'document' },
]

export const eventFilters = ['All', 'E-Sammelan', "Pitcher's Game", 'NEC 25', 'Speakers']
export const yearFilters = ['All', '2026', '2025']
