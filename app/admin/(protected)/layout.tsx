import { requireAdmin } from '@/lib/auth'
import { AdminShell } from '@/components/admin/admin-shell'

export default async function ProtectedAdminLayout({ children }: { children: React.ReactNode }) {
  const { profile } = await requireAdmin()
  return <AdminShell email={profile.email}>{children}</AdminShell>
}
