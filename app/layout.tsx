import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Churn Intervention Bot — Stop Cancellations Before They Happen',
  description: 'Automatically detect churn risk and trigger personalized retention offers via email/SMS before your subscribers cancel.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="52c18c6b-801b-4687-bfbf-9414411466d9"></script>
      </head>
      <body>{children}</body>
    </html>
  )
}
