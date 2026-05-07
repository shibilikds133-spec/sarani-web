import type { Metadata } from 'next'
import { Noto_Sans_Malayalam } from 'next/font/google'
<<<<<<< HEAD
import localFont from 'next/font/local'
import './globals.css'
import { Providers } from './providers'
=======
import './globals.css'
>>>>>>> c0850740193028891a21bcd41de25e2609bda39d
const notoSansMalayalam = Noto_Sans_Malayalam({
  subsets: ['malayalam', 'latin'],
  weight: ['400', '500', '600', '700', '800', '900'],
  variable: '--font-noto-malayalam',
<<<<<<< HEAD
  display: 'swap',
  preload: true,
})

const mvmSuparna = localFont({
  src: '../public/fonts/MVM-Suparna-Regular.woff2',
  variable: '--font-suparna',
  display: 'swap',
  weight: '400',
  style: 'normal',
  preload: true,
})

const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://sarani-web-master.vercel.app'
=======
})

const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://sarani.in'
>>>>>>> c0850740193028891a21bcd41de25e2609bda39d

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
<<<<<<< HEAD
    <html lang="ml" suppressHydrationWarning>
      <body className={`${notoSansMalayalam.variable} ${mvmSuparna.variable} font-sans`} suppressHydrationWarning>
          <Providers>{children}</Providers>
        </body>
=======
    <html lang="ml">
      <body className={`${notoSansMalayalam.variable} font-sans`}>{children}</body>
>>>>>>> c0850740193028891a21bcd41de25e2609bda39d
    </html>
  )
}

