import './globals.css'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

export const metadata = {
  title: 'Yaovi Urbain Portfolio',
  description: 'Portfolio développeur web Next.js',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="fr">
      <body className="bg-gray-100 text-gray-800">
        <Navbar />
        <main className="max-w-6xl mx-auto p-6">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  )
}
