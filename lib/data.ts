export interface Artwork {
  id: string
  title: string
  artist: string
  category: "Paintings" | "Sculptures" | "Digital Art"
  price: number
  image: string
  description: string
  culturalHistory: string
  year: number
  medium: string
  dimensions: string
  views: number
  likes: number
  status: "available" | "sold" | "pending"
}

export interface User {
  id: string
  name: string
  email: string
  role: "visitor" | "artist" | "admin" | "curator"
  avatar: string
  joinDate: string
  status: "active" | "disabled"
}

export interface Exhibition {
  id: string
  title: string
  description: string
  curator: string
  artworks: string[]
  startDate: string
  endDate: string
  status: "draft" | "published" | "ended"
}

export interface Sale {
  id: string
  artworkTitle: string
  buyer: string
  artist: string
  price: number
  date: string
  status: "completed" | "pending" | "refunded"
}

export const artworks: Artwork[] = [
  {
    id: "1",
    title: "Golden Horizon",
    artist: "Elena Vasquez",
    category: "Paintings",
    price: 2400,
    image: "/images/art1.jpg",
    description:
      "A breathtaking impressionist landscape capturing the fleeting beauty of a sunset over tranquil waters. The warm golden tones blend seamlessly with cool mountain shadows.",
    culturalHistory:
      "Inspired by the Impressionist movement of 19th-century France, this work echoes the plein-air techniques of Monet and Renoir. The artist spent three months at Lake Como to capture this moment.",
    year: 2024,
    medium: "Oil on Canvas",
    dimensions: '36" x 48"',
    views: 1240,
    likes: 89,
    status: "available",
  },
  {
    id: "2",
    title: "Geometric Resonance",
    artist: "Marcus Chen",
    category: "Paintings",
    price: 3800,
    image: "/images/art2.jpg",
    description:
      "A bold abstract composition exploring the tension between order and chaos through geometric forms. Deep blues contrast with vibrant golds and reds.",
    culturalHistory:
      "Drawing from the De Stijl movement and Bauhaus traditions, this piece represents the intersection of mathematical precision and emotional expression in modern art.",
    year: 2025,
    medium: "Acrylic on Canvas",
    dimensions: '48" x 60"',
    views: 980,
    likes: 67,
    status: "available",
  },
  {
    id: "3",
    title: "The Countess",
    artist: "Sofia Andersson",
    category: "Paintings",
    price: 5200,
    image: "/images/art3.jpg",
    description:
      "A masterful portrait study inspired by the Dutch Golden Age, featuring dramatic chiaroscuro lighting and meticulous detail in fabric and expression.",
    culturalHistory:
      "This work pays homage to the portraiture traditions of Rembrandt and Vermeer, using classical oil techniques that have been refined over centuries of European art history.",
    year: 2023,
    medium: "Oil on Linen",
    dimensions: '30" x 40"',
    views: 2100,
    likes: 156,
    status: "sold",
  },
  {
    id: "4",
    title: "Neon Dreams",
    artist: "Kai Tanaka",
    category: "Digital Art",
    price: 1800,
    image: "/images/art4.jpg",
    description:
      "A stunning digital artwork depicting a futuristic cityscape bathed in neon light, where technology and humanity merge in a vibrant cyberpunk vision.",
    culturalHistory:
      "Rooted in the cyberpunk aesthetic pioneered by Blade Runner and Ghost in the Shell, this piece explores themes of urbanization and technological advancement in Asian megacities.",
    year: 2025,
    medium: "Digital Print on Metal",
    dimensions: '40" x 24"',
    views: 3400,
    likes: 234,
    status: "available",
  },
  {
    id: "5",
    title: "Eternal Grace",
    artist: "Alessandro Rossi",
    category: "Sculptures",
    price: 8500,
    image: "/images/art5.jpg",
    description:
      "A neoclassical marble sculpture capturing a moment of divine beauty and human vulnerability. Carved from a single block of Carrara marble.",
    culturalHistory:
      "Following the tradition of Michelangelo and Bernini, this sculpture embodies the ideals of classical beauty. The Carrara marble has been sourced from the same quarries used since Roman times.",
    year: 2024,
    medium: "Carrara Marble",
    dimensions: '72" x 24" x 24"',
    views: 1800,
    likes: 198,
    status: "available",
  },
  {
    id: "6",
    title: "Sakura Whisper",
    artist: "Yuki Mori",
    category: "Paintings",
    price: 1600,
    image: "/images/art6.jpg",
    description:
      "A delicate ink wash painting that captures the ephemeral beauty of cherry blossoms against a misty mountain backdrop, embodying the Japanese concept of mono no aware.",
    culturalHistory:
      "This piece is deeply rooted in the Sumi-e (ink wash painting) tradition that originated in China and was refined in Japan during the Muromachi period. The cherry blossom symbolizes the transient nature of life.",
    year: 2024,
    medium: "Ink on Rice Paper",
    dimensions: '24" x 36"',
    views: 1560,
    likes: 142,
    status: "available",
  },
  {
    id: "7",
    title: "Pop Culture Remix",
    artist: "Jordan Blake",
    category: "Digital Art",
    price: 2200,
    image: "/images/art7.jpg",
    description:
      "A vibrant pop art explosion that remixes contemporary culture through bold colors and comic book aesthetics, challenging the boundaries between high and low art.",
    culturalHistory:
      "Inspired by the Pop Art movement of the 1960s, particularly the works of Andy Warhol and Roy Lichtenstein, this piece comments on mass media and consumer culture in the digital age.",
    year: 2025,
    medium: "Digital Print on Canvas",
    dimensions: '36" x 36"',
    views: 2800,
    likes: 201,
    status: "available",
  },
  {
    id: "8",
    title: "Melting Reality",
    artist: "Isabelle Fontaine",
    category: "Paintings",
    price: 4100,
    image: "/images/art8.jpg",
    description:
      "A surrealist masterpiece that bends the laws of physics and perception, featuring dreamlike imagery that invites the viewer into a world where the impossible becomes tangible.",
    culturalHistory:
      "Drawing from the Surrealist tradition of Salvador Dali and Rene Magritte, this painting explores the subconscious mind and the blurred line between dreams and reality.",
    year: 2024,
    medium: "Oil on Canvas",
    dimensions: '40" x 50"',
    views: 1920,
    likes: 175,
    status: "pending",
  },
]

export const users: User[] = [
  { id: "1", name: "Elena Vasquez", email: "elena@artivista.com", role: "artist", avatar: "EV", joinDate: "2024-01-15", status: "active" },
  { id: "2", name: "Marcus Chen", email: "marcus@artivista.com", role: "artist", avatar: "MC", joinDate: "2024-02-20", status: "active" },
  { id: "3", name: "Sarah Wilson", email: "sarah@email.com", role: "visitor", avatar: "SW", joinDate: "2024-03-10", status: "active" },
  { id: "4", name: "James Miller", email: "james@email.com", role: "visitor", avatar: "JM", joinDate: "2024-04-05", status: "active" },
  { id: "5", name: "Admin User", email: "admin@artivista.com", role: "admin", avatar: "AU", joinDate: "2023-12-01", status: "active" },
  { id: "6", name: "David Park", email: "david@artivista.com", role: "curator", avatar: "DP", joinDate: "2024-01-20", status: "active" },
  { id: "7", name: "Lisa Brown", email: "lisa@email.com", role: "visitor", avatar: "LB", joinDate: "2024-05-15", status: "disabled" },
  { id: "8", name: "Kai Tanaka", email: "kai@artivista.com", role: "artist", avatar: "KT", joinDate: "2024-02-28", status: "active" },
]

export const exhibitions: Exhibition[] = [
  {
    id: "1",
    title: "Echoes of the Past",
    description: "A curated collection exploring how contemporary artists reinterpret classical themes and techniques for the modern era.",
    curator: "David Park",
    artworks: ["1", "3", "6"],
    startDate: "2025-03-01",
    endDate: "2025-06-30",
    status: "published",
  },
  {
    id: "2",
    title: "Digital Frontiers",
    description: "Exploring the cutting edge of digital art and its impact on traditional artistic boundaries.",
    curator: "David Park",
    artworks: ["4", "7"],
    startDate: "2025-04-15",
    endDate: "2025-08-15",
    status: "published",
  },
  {
    id: "3",
    title: "Abstract Emotions",
    description: "A journey through abstract expressionism and its power to convey raw human emotion.",
    curator: "David Park",
    artworks: ["2", "8"],
    startDate: "2025-07-01",
    endDate: "2025-10-31",
    status: "draft",
  },
]

export const sales: Sale[] = [
  { id: "1", artworkTitle: "The Countess", buyer: "Sarah Wilson", artist: "Sofia Andersson", price: 5200, date: "2025-01-20", status: "completed" },
  { id: "2", artworkTitle: "Winter Solstice", buyer: "James Miller", artist: "Elena Vasquez", price: 1800, date: "2025-01-25", status: "completed" },
  { id: "3", artworkTitle: "Urban Pulse", buyer: "Lisa Brown", artist: "Marcus Chen", price: 3200, date: "2025-02-01", status: "completed" },
  { id: "4", artworkTitle: "Melting Reality", buyer: "Sarah Wilson", artist: "Isabelle Fontaine", price: 4100, date: "2025-02-10", status: "pending" },
  { id: "5", artworkTitle: "Ocean Depths", buyer: "James Miller", artist: "Yuki Mori", price: 2100, date: "2025-02-15", status: "completed" },
  { id: "6", artworkTitle: "Neon Dreams", buyer: "Lisa Brown", artist: "Kai Tanaka", price: 1800, date: "2025-02-18", status: "refunded" },
]

export const testimonials = [
  {
    name: "Sarah Wilson",
    role: "Art Collector",
    text: "Artivista has completely transformed how I discover and purchase art. The virtual tour experience is unmatched.",
    rating: 5,
  },
  {
    name: "Marcus Chen",
    role: "Featured Artist",
    text: "As an artist, this platform has given me global visibility. My sales have tripled since joining Artivista.",
    rating: 5,
  },
  {
    name: "David Park",
    role: "Curator",
    text: "The tools for creating and managing exhibitions are intuitive and powerful. A game-changer for curators.",
    rating: 5,
  },
]

export const categories = [
  { name: "Paintings", count: 156, icon: "Palette" },
  { name: "Sculptures", count: 48, icon: "Box" },
  { name: "Digital Art", count: 92, icon: "Monitor" },
]

export const monthlyRevenue = [
  { month: "Sep", revenue: 12400 },
  { month: "Oct", revenue: 18200 },
  { month: "Nov", revenue: 15800 },
  { month: "Dec", revenue: 22100 },
  { month: "Jan", revenue: 19600 },
  { month: "Feb", revenue: 24800 },
]
