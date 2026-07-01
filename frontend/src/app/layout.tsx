import './globals.css'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Skin Disease Identification System',
  description: 'AI-based web application for identifying skin diseases from uploaded images.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="min-h-screen antialiased bg-gray-50 dark:bg-slate-900 text-gray-900 dark:text-gray-100 flex flex-col">
        {/* Navigation Bar placeholder */}
        <nav className="w-full h-16 bg-white dark:bg-slate-800 shadow flex items-center justify-between px-6 z-10 sticky top-0">
          <div className="font-bold text-xl text-primary-600 dark:text-primary-500">Skin AI</div>
          <div className="flex gap-4">
            <a href="/login" className="px-4 py-2 text-sm font-medium hover:text-primary-500 transition-colors">Login</a>
            <a href="/register" className="px-4 py-2 text-sm font-medium bg-primary-600 text-white rounded-md hover:bg-primary-700 transition-colors">Register</a>
          </div>
        </nav>
        
        <main className="flex-1 flex flex-col w-full">
          {children}
        </main>
        
        <footer className="w-full py-6 text-center text-sm text-gray-500 dark:text-gray-400 bg-white dark:bg-slate-800">
          &copy; {new Date().getFullYear()} Skin AI Healthcare. All rights reserved.
        </footer>
      </body>
    </html>
  )
}
