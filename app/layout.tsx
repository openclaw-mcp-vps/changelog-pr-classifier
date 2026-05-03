import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Changelog PR Classifier — Auto-categorize PRs for changelog generation',
  description: 'Uses AI to classify pull requests as features, fixes, or breaking changes. Built for open source maintainers and engineering managers.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="c8d05448-476d-43b7-aaca-04aba6e9eff5"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen">{children}</body>
    </html>
  )
}
