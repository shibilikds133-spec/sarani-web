'use client'

import React, { useRef, useState } from 'react'
import Image from 'next/image'
import { ImagePlus, AlertTriangle } from 'lucide-react'

type DeviceType = 'mobile' | 'tablet' | 'desktop'

interface UploaderProps {
  device: DeviceType
  currentUrl: string
  label: string
  recommendedSize: string
  recommendedRatio: string
}

export function ResponsiveHeroUploader({
  mobileUrl,
  tabletUrl,
  desktopUrl,
}: {
  mobileUrl: string
  tabletUrl: string
  desktopUrl: string
}) {
  return (
    <div className="flex flex-col gap-8 md:col-span-2">
      <DeviceUploader
        device="mobile"
        label="Mobile Hero Image"
        currentUrl={mobileUrl}
        recommendedSize="1080 × 1350"
        recommendedRatio="4:5 or 9:16 (Portrait)"
      />
      <DeviceUploader
        device="tablet"
        label="Tablet Hero Image"
        currentUrl={tabletUrl}
        recommendedSize="1600 × 1000"
        recommendedRatio="16:10 or 4:3 (Landscape)"
      />
      <DeviceUploader
        device="desktop"
        label="Desktop Hero Image"
        currentUrl={desktopUrl}
        recommendedSize="1920 × 760"
        recommendedRatio="2.53:1 (Ultrawide)"
      />
    </div>
  )
}

function DeviceUploader({ device, currentUrl, label, recommendedSize, recommendedRatio }: UploaderProps) {
  const [previewUrl, setPreviewUrl] = useState<string>(currentUrl)
  const [warning, setWarning] = useState<string | null>(null)
  const [isProcessing, setIsProcessing] = useState(false)
  const hiddenInputRef = useRef<HTMLInputElement>(null)

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) {
      setPreviewUrl(currentUrl)
      setWarning(null)
      if (hiddenInputRef.current) hiddenInputRef.current.value = ''
      return
    }

    if (!file.type.startsWith('image/')) {
      setWarning('Please select a valid image file.')
      return
    }

    setIsProcessing(true)
    setWarning(null)

    try {
      const bmp = await createImageBitmap(file)
      const width = bmp.width
      const height = bmp.height
      const ratio = width / height

      // Soft warnings based on device
      let warnMsg = null
      if (device === 'mobile' && ratio > 1) {
        warnMsg = 'Warning: Image is landscape, but a portrait image is recommended for mobile.'
      } else if (device === 'tablet' && ratio < 1) {
        warnMsg = 'Warning: Image is portrait, but landscape is recommended for tablet.'
      } else if (device === 'desktop' && ratio < 2) {
        warnMsg = 'Warning: Image might be too tall for desktop hero. Recommended is an ultrawide image (e.g. 1920x760).'
      }
      setWarning(warnMsg)

      // Convert to webp via canvas
      const canvas = document.createElement('canvas')
      canvas.width = width
      canvas.height = height
      const ctx = canvas.getContext('2d')
      if (ctx) {
        ctx.drawImage(bmp, 0, 0)
        canvas.toBlob(
          (blob) => {
            if (blob) {
              const preview = URL.createObjectURL(blob)
              setPreviewUrl(preview)

              // Update the hidden input that actually submits the file
              if (hiddenInputRef.current) {
                const dataTransfer = new DataTransfer()
                const convertedFile = new File([blob], `home-${device}.webp`, { type: 'image/webp' })
                dataTransfer.items.add(convertedFile)
                hiddenInputRef.current.files = dataTransfer.files
              }
            }
            setIsProcessing(false)
          },
          'image/webp',
          0.9
        )
      } else {
        setIsProcessing(false)
      }
    } catch (err) {
      console.error('Error processing image:', err)
      setIsProcessing(false)
      setWarning('Failed to process image preview.')
    }
  }

  return (
    <div className="rounded-md border border-slate-200 bg-slate-50 p-4">
      <h3 className="font-semibold text-slate-800 mb-2">{label}</h3>
      <div className="grid gap-4 md:grid-cols-[220px_minmax(0,1fr)]">
        <div className="aspect-[1.6/1] overflow-hidden rounded-md border border-slate-200 bg-white relative">
          {previewUrl ? (
            <Image src={previewUrl} alt={`${device} preview`} fill className="object-cover" unoptimized />
          ) : (
            <div className="flex h-full items-center justify-center text-slate-400">
              <ImagePlus size={34} />
            </div>
          )}
          {isProcessing && (
            <div className="absolute inset-0 bg-white/60 flex items-center justify-center">
              <span className="text-sm font-semibold text-slate-700">Processing...</span>
            </div>
          )}
        </div>
        
        <div className="flex flex-col justify-center space-y-3">
          <input
            accept="image/*"
            className="block w-full text-sm text-slate-500 file:mr-4 file:rounded-md file:border-0 file:bg-slate-100 file:px-4 file:py-2 file:text-sm file:font-semibold file:text-slate-700 hover:file:bg-slate-200"
            type="file"
            onChange={handleFileChange}
          />
          {/* This hidden input carries the actual webp converted file to the server action */}
          <input type="file" name={`hero_image_${device}_file`} ref={hiddenInputRef} className="hidden" />
          <input type="hidden" name={`hero_image_${device}`} value={currentUrl} />

          <div className="text-xs leading-relaxed text-slate-500 space-y-1">
            <p><strong className="text-slate-700">Recommended Size:</strong> {recommendedSize}</p>
            <p><strong className="text-slate-700">Recommended Ratio:</strong> {recommendedRatio}</p>
            <p>Image will be automatically converted to optimized WebP format.</p>
          </div>

          {warning && (
            <div className="flex items-start gap-2 text-yellow-700 bg-yellow-50 p-2 rounded border border-yellow-200 text-xs">
              <AlertTriangle size={14} className="mt-0.5 shrink-0" />
              <p>{warning}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
