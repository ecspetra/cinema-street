import { FC, useEffect, useRef, useState } from 'react'
import classNames from 'classnames'
import Loader from '@/components/Loader'
import { IDefaultImage } from '../../../../interfaces'

type PropsType = {
	src: string
	defaultImage: IDefaultImage
	alt?: string
	className?: string
}

const Image: FC<PropsType> = ({ src, defaultImage, alt = '', className }) => {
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
			<img
				ref={imageRef}
				src={imageSrc}
				alt={alt}
				loading='lazy'
				onLoad={() => setLoadedSrc(imageSrc)}
				onError={() => setFailedSrc(src)}
				className='block object-cover w-full h-full'
			/>
			{loadedSrc !== imageSrc && <Loader />}
		</span>
	)
}

export default Image
