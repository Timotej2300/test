export type Role = 'admin'

export interface Category {
  id: string
  name: string
  slug: string
  description: string | null
  icon: string | null
  image: string | null
  sort_order: number
  visible: boolean
  created_at: string
  updated_at: string
}

export interface Article {
  id: string
  category_id: string
  title: string
  slug: string
  description: string | null
  content: string
  icon: string | null
  image: string | null
  author_id: string | null
  published: boolean
  sort_order: number
  helpful_yes: number
  helpful_no: number
  created_at: string
  updated_at: string
}

export interface Tag {
  id: string
  name: string
  slug: string
  created_at: string
}

export interface ArticleRevision {
  id: string
  article_id: string
  title: string
  description: string | null
  content: string
  edited_by: string | null
  created_at: string
  profiles?: { email: string } | null
}

export interface ArticleWithCategory extends Article {
  categories: Pick<Category, 'id' | 'name' | 'slug'> | null
}

export interface Profile {
  id: string
  email: string
  role: Role
  created_at: string
  updated_at: string
}

export interface SiteSettings {
  id: string
  site_name: string
  description: string | null
  server_ip: string | null
  discord_url: string | null
  website_url: string | null
  logo_url: string | null
  favicon_url: string | null
  seo_title: string | null
  seo_description: string | null
  maintenance_mode: boolean
  default_theme: 'light' | 'dark' | 'system'
}

export interface AuditLog {
  id: string
  admin_id: string | null
  action: string
  entity_type: string
  entity_id: string | null
  created_at: string
  admin_email?: string | null
}

export interface CategoryWithArticles extends Category {
  articles: Article[]
}
