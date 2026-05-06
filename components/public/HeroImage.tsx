import Image from 'next/image'

type HeroImageProps = {
  imageUrl: string
  altText?: string
}

export function HeroImage({ imageUrl, altText = 'Sarani Magazine Cover' }: HeroImageProps) {
  return (
    <div className="relative w-full flex justify-center md:justify-end items-center">
      <div className="relative w-full max-w-[300px] md:max-w-[400px] lg:max-w-[500px] aspect-[3/4] shadow-2xl rounded-xl overflow-hidden md:-rotate-3 transition-transform hover:rotate-0 duration-500">
        <Image
          src={imageUrl}
          alt={altText}
          fill
          priority
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 500px"
          className="object-cover"
        />
      </div>
    </div>
  )
}
