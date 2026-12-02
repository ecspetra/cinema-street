import { FC, TouchEvent, useEffect, useRef, useState } from 'react'
import {
	faChevronLeft,
	faChevronRight,
} from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import Button from '@/app/components/UI/Button'
import Image from '@/components/Images/Image'
import defaultMovieImage from '@/app/assets/images/default-movie-image.svg'
import { ORIGINAL_IMAGE_SRC } from '@/constants/images'
import { IBackdrop } from '../../../../interfaces'

// Horizontal distance a swipe has to cover to change the image
const SWIPE_THRESHOLD = 40

type PropsType = {
	images: IBackdrop[]
	initialSliderImageIdx: number
	aspectClassName: string
}

const ImagesSlider: FC<PropsType> = ({
	images,
	initialSliderImageIdx,
	aspectClassName,
}) => {
	const [currentIdx, setCurrentIdx] = useState<number>(initialSliderImageIdx)
	const touchStartXRef = useRef<number | null>(null)

	const showNextImage = () =>
		setCurrentIdx(idx => (idx + 1) % images.length)
	const showPrevImage = () =>
		setCurrentIdx(idx => (idx - 1 + images.length) % images.length)

	useEffect(() => {
		const handleKeyDown = (event: KeyboardEvent) => {
			if (event.key === 'ArrowRight') showNextImage()
			if (event.key === 'ArrowLeft') showPrevImage()
		}

		document.addEventListener('keydown', handleKeyDown)
		return () => document.removeEventListener('keydown', handleKeyDown)
	})

	const handleTouchEnd = (event: TouchEvent) => {
		if (touchStartXRef.current === null) return

		const distance = event.changedTouches[0].clientX - touchStartXRef.current
		touchStartXRef.current = null

		if (distance <= -SWIPE_THRESHOLD) showNextImage()
		if (distance >= SWIPE_THRESHOLD) showPrevImage()
	}

	return (
		<div
			className='relative'
			onTouchStart={event => {
				touchStartXRef.current = event.touches[0].clientX
			}}
			onTouchEnd={handleTouchEnd}
		>
			<Image
				key={images[currentIdx].file_path}
				className={aspectClassName}
				src={ORIGINAL_IMAGE_SRC.replace(
					'{imageSrc}',
					images[currentIdx].file_path
				)}
				defaultImage={defaultMovieImage}
				alt={`Image ${currentIdx + 1} of ${images.length}`}
			/>
			{images.length > 1 && (
				<>
					<Button
						context='icon'
						className='!absolute top-1/2 -translate-y-1/2 right-2 md:right-4'
						onClick={showNextImage}
						ariaLabel='Next image'
					>
						<FontAwesomeIcon icon={faChevronRight} className='w-5 h-5' />
					</Button>
					<Button
						context='icon'
						className='!absolute top-1/2 -translate-y-1/2 left-2 md:left-4'
						onClick={showPrevImage}
						ariaLabel='Previous image'
					>
						<FontAwesomeIcon icon={faChevronLeft} className='w-5 h-5' />
					</Button>
				</>
			)}
		</div>
	)
}

export default ImagesSlider
