import type { Metadata } from 'next'
import { Sora, JetBrains_Mono } from 'next/font/google'
import './globals.css'
import { ThemeProvider } from '@/components/theme-provider'
import { getSettings } from '@/lib/data'

const sora = Sora({ subsets: ['latin', 'latin-ext'], variable: '--font-sans', display: 'swap' })
const mono = JetBrains_Mono({ subsets: ['latin'], variable: '--font-mono', display: 'swap' })

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSettings()
  return {
    title: {
      default: settings.seo_title || settings.site_name,
      template: `%s | ${settings.site_name}`
    },
    description: settings.seo_description || settings.description || undefined,
    metadataBase: settings.website_url ? new URL(settings.website_url) : undefined,
    icons: settings.favicon_url ? [{ url: settings.favicon_url }] : undefined,
    openGraph: {
      title: settings.seo_title || settings.site_name,
      description: settings.seo_description || settings.description || undefined,
      siteName: settings.site_name,
      type: 'website'
    }
  }
}

const antiFlashScript = `
(function() {
  try {
    var stored = localStorage.getItem('nc-theme');
    var theme = stored || '__DEFAULT_THEME__';
    var systemDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    var resolved = theme === 'system' ? (systemDark ? 'dark' : 'light') : theme;
    if (resolved === 'dark') document.documentElement.classList.add('dark');
  } catch (e) {}
})();
`

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const settings = await getSettings()
  const script = antiFlashScript.replace('__DEFAULT_THEME__', settings.default_theme)

  return (
    <html lang="cs" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: script }} />
      </head>
      <body className={`${sora.variable} ${mono.variable} font-sans`}>
        <ThemeProvider defaultTheme={settings.default_theme}>{children}</ThemeProvider>
      </body>
    </html>
  )
}
