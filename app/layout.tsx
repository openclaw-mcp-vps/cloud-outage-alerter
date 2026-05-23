import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Cloud Outage Alerter — Multi-cloud outage detection and notification system',
  description: 'Real-time monitoring of major cloud providers with instant alerts when outages affect your services. Built for DevOps teams, SaaS companies, and IT departments.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="ace2bfe2-8c27-41a4-ac6d-67eafd7d452a"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen">
        {children}
      </body>
    </html>
  )
}
