import { ImageResponse } from 'next/og'
import { NextRequest } from 'next/server'

export const runtime = 'edge'

// Fetch the font from a reliable source
const fetchFont = async () => {
  const response = await fetch(
    'https://github.com/google/fonts/raw/main/ofl/notosansmalayalam/NotoSansMalayalam-Bold.ttf'
  )
  return await response.arrayBuffer()
}

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url)

    const title = searchParams.get('title') || 'സരണി മാഗസിൻ'
    const type = searchParams.get('type') || 'Digital Magazine'
    const image = searchParams.get('image')

    const fontData = await fetchFont()

    return new ImageResponse(
      (
        <div
          style={{
            height: '100%',
            width: '100%',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'flex-start',
            justifyContent: 'flex-end',
            backgroundColor: '#fdf6e3', // Warm cream background
            backgroundImage: image ? `url(${image})` : undefined,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            position: 'relative',
          }}
        >
          {/* Overlay for better text readability */}
          {image && (
            <div
              style={{
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                backgroundColor: 'rgba(44, 36, 27, 0.7)', // Dark brown overlay
              }}
            />
          )}

          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              padding: '80px',
              width: '100%',
              position: 'relative',
              zIndex: 10,
              backgroundColor: image ? 'transparent' : '#fdf6e3',
            }}
          >
            <div
              style={{
                fontSize: 32,
                fontWeight: 'bold',
                color: '#e6c27a', // Gold accent
                textTransform: 'uppercase',
                letterSpacing: 2,
                marginBottom: 24,
                fontFamily: '"Noto Sans Malayalam"',
              }}
            >
              {type}
            </div>

            <div
              style={{
                fontSize: 64,
                fontWeight: 'bold',
                color: image ? '#ffffff' : '#2c241b',
                lineHeight: 1.2,
                fontFamily: '"Noto Sans Malayalam"',
                marginBottom: 32,
                maxHeight: '300px',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
              }}
            >
              {title}
            </div>

            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                width: '100%',
                borderTop: `2px solid ${image ? 'rgba(230, 194, 122, 0.3)' : '#e8e4d9'}`,
                paddingTop: 32,
              }}
            >
              <div
                style={{
                  fontSize: 40,
                  color: image ? '#ffffff' : '#2c241b',
                  fontWeight: 'bold',
                }}
              >
                kcWn
              </div>
              <div
                style={{
                  fontSize: 24,
                  color: image ? '#e8e4d9' : '#4a3d2f',
                  fontFamily: '"Noto Sans Malayalam"',
                }}
              >
<<<<<<< HEAD
                {new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://sarani-web-master.vercel.app').hostname}
=======
                sarani.in
>>>>>>> c0850740193028891a21bcd41de25e2609bda39d
              </div>
            </div>
          </div>
        </div>
      ),
      {
        width: 1200,
        height: 630,
        fonts: [
          {
            name: 'Noto Sans Malayalam',
            data: fontData,
            style: 'normal',
            weight: 700,
          },
        ],
      }
    )
  } catch (e: any) {
    console.error('Failed to generate OG image:', e)
    return new Response(`Failed to generate image`, {
      status: 500,
    })
  }
}
