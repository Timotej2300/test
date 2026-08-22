import { getSidebarStructure, getSettings } from '@/lib/data'
import { SiteShell } from '@/components/site-shell'

export default async function PublicLayout({ children }: { children: React.ReactNode }) {
  const [categories, settings] = await Promise.all([getSidebarStructure(), getSettings()])
  return (
    <SiteShell categories={categories} settings={settings}>
      {children}
    </SiteShell>
  )
}
