import type { Metadata } from 'next'
import { Noto_Sans_Malayalam } from 'next/font/google'
import './globals.css'
import { Providers } from './providers'
const notoSansMalayalam = Noto_Sans_Malayalam({
  subsets: ['malayalam', 'latin'],
  weight: ['400', '500', '600', '700', '800', '900'],
  variable: '--font-noto-malayalam',
})

const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://sarani-web-master.vercel.app'

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),
  title: {
    default: 'സരണി | Sarani Malayalam Digital Magazine',
    template: '%s | സരണി',
  },
  description: 'ചിന്തകൾക്ക് ചിറക് നൽകുന്ന വിദ്യാർത്ഥികളുടെ സ്വന്തം വേദി. മലയാളം ഡിജിറ്റൽ മാഗസിൻ സരണി.',
  keywords: ['Malayalam Magazine', 'Digital Magazine', 'Sarani', 'Malayalam Literature', 'Articles', 'Stories'],
  authors: [{ name: 'Sarani Editorial Team' }],
  creator: 'Sarani',
  publisher: 'Sarani',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    type: 'website',
    locale: 'ml_IN',
    url: baseUrl,
    siteName: 'സരണി',
    title: 'സരണി | Sarani Malayalam Digital Magazine',
    description: 'ചിന്തകൾക്ക് ചിറക് നൽകുന്ന വിദ്യാർത്ഥികളുടെ സ്വന്തം വേദി.',
    images: [
      {
        url: '/sarani/hero-scene.png',
        width: 1200,
        height: 630,
        alt: 'സരണി ഡിജിറ്റൽ മാഗസിൻ',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'സരണി | Sarani Malayalam Digital Magazine',
    description: 'ചിന്തകൾക്ക് ചിറക് നൽകുന്ന വിദ്യാർത്ഥികളുടെ സ്വന്തം വേദി.',
    images: ['/sarani/hero-scene.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
}


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="ml">
      <body className={`${notoSansMalayalam.variable} font-sans`}>
          <Providers>{children}</Providers>
        </body>
    </html>
  )
}

