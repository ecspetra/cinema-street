import { FC, useEffect, useRef, useState } from 'react'
import NextImage from 'next/image'
import classNames from 'classnames'
import Loader from '@/components/Loader'
import { isOptimizableImage } from '@/constants/images'
import { IDefaultImage } from '../../../../interfaces'

type PropsType = {
	src: string
	defaultImage: IDefaultImage
	alt?: string
	className?: string
	sizes?: string
}

const Image: FC<PropsType> = ({
	src,
	defaultImage,
	alt = '',
	className,
	sizes = '(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw',
}) => {
	const [failedSrc, setFailedSrc] = useState<string | null>(null)
	const [loadedSrc, setLoadedSrc] = useState<string | null>(null)
	const imageSrc = src && failedSrc !== src ? src : defaultImage.src
	const imageRef = useRef<HTMLImageElement | null>(null)

	useEffect(() => {
		if (imageRef.current?.complete) setLoadedSrc(imageSrc)
	}, [imageSrc])

	return (
		<span
			className={classNames(
				'relative block aspect-[2/3] w-full overflow-hidden rounded',
				className
			)}
		>
			<NextImage
				ref={imageRef}
				src={imageSrc}
				alt={alt}
				fill
				sizes={sizes}
				unoptimized={!isOptimizableImage(imageSrc)}
				onLoad={() => setLoadedSrc(imageSrc)}
				onError={() => setFailedSrc(src)}
				className='object-cover'
			/>
			{loadedSrc !== imageSrc && <Loader />}
		</span>
	)
}

export default Image
