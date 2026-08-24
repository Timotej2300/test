import { createClient } from '@supabase/supabase-js'
import { readFileSync, existsSync } from 'fs'

function loadEnvLocal() {
  if (!existsSync('.env.local')) return
  const content = readFileSync('.env.local', 'utf8')
  for (const line of content.split('\n')) {
    const trimmed = line.trim()
    if (!trimmed || trimmed.startsWith('#')) continue
    const eq = trimmed.indexOf('=')
    if (eq === -1) continue
    const key = trimmed.slice(0, eq).trim()
    const value = trimmed.slice(eq + 1).trim()
    if (!process.env[key]) process.env[key] = value
  }
}

loadEnvLocal()

const url = process.env.NEXT_PUBLIC_SUPABASE_URL
const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY
const email = process.env.ADMIN_EMAIL
const password = process.env.ADMIN_PASSWORD

const missing = []
if (!url) missing.push('NEXT_PUBLIC_SUPABASE_URL')
if (!serviceKey) missing.push('SUPABASE_SERVICE_ROLE_KEY')
if (!email) missing.push('ADMIN_EMAIL')
if (!password) missing.push('ADMIN_PASSWORD')

if (missing.length > 0) {
  console.error('Chybí následující proměnné v .env.local: ' + missing.join(', '))
  process.exit(1)
}

const supabase = createClient(url, serviceKey, {
  auth: { autoRefreshToken: false, persistSession: false }
})

async function run() {
  const { data: existingList, error: listError } = await supabase.auth.admin.listUsers()
  if (listError) {
    console.error('Nepodařilo se načíst seznam uživatelů: ' + listError.message)
    process.exit(1)
  }

  const existing = existingList.users.find((u) => u.email === email)

  if (existing) {
    const { error: updateError } = await supabase.auth.admin.updateUserById(existing.id, {
      password,
      email_confirm: true
    })
    if (updateError) {
      console.error('Nepodařilo se aktualizovat heslo: ' + updateError.message)
      process.exit(1)
    }
    await supabase.from('profiles').upsert({ id: existing.id, email, role: 'admin' })
    console.log('Existující administrátor ' + email + ' byl aktualizován (heslo nastaveno, email potvrzen).')
    return
  }

  const { data, error } = await supabase.auth.admin.createUser({
    email,
    password,
    email_confirm: true
  })

  if (error) {
    console.error('Nepodařilo se vytvořit administrátora: ' + error.message)
    process.exit(1)
  }

  await supabase.from('profiles').upsert({ id: data.user.id, email, role: 'admin' })
  console.log('Administrátor ' + email + ' byl úspěšně vytvořen a potvrzen.')
  console.log('Nyní se můžeš přihlásit na /admin/login.')
}

run()
