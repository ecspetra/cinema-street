import { FC, useCallback, useEffect, useRef, useState } from 'react'
import {
	faChevronLeft,
	faChevronRight,
} from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import Button from '@/app/components/UI/Button'
import Image from '@/components/Images/Image'
import defaultMovieImage from '@/app/assets/images/default-movie-image.svg'
import { getTmdbImageUrl } from '@/constants/images'
import { IBackdrop } from '../../../../interfaces'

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
	const imagesCount = images.length

	const showImage = useCallback(
		(step: 1 | -1) =>
			setCurrentIdx(idx => (idx + step + imagesCount) % imagesCount),
		[imagesCount]
	)

	useEffect(() => {
		const handleKeyDown = (event: KeyboardEvent) => {
			if (event.key === 'ArrowRight') showImage(1)
			if (event.key === 'ArrowLeft') showImage(-1)
		}

		document.addEventListener('keydown', handleKeyDown)
		return () => document.removeEventListener('keydown', handleKeyDown)
	}, [showImage])

	const handleTouchEnd = (clientX: number) => {
		if (touchStartXRef.current === null) return

		const distance = clientX - touchStartXRef.current
		touchStartXRef.current = null

		if (distance <= -SWIPE_THRESHOLD) showImage(1)
		if (distance >= SWIPE_THRESHOLD) showImage(-1)
	}

	return (
		<div
			className='relative'
			onTouchStart={event => {
				touchStartXRef.current = event.touches[0].clientX
			}}
			onTouchEnd={event =>
				handleTouchEnd(event.changedTouches[0].clientX)
			}
		>
			<Image
				key={images[currentIdx].file_path}
				className={aspectClassName}
				src={getTmdbImageUrl(images[currentIdx].file_path, 'original')}
				defaultImage={defaultMovieImage}
				sizes='100vw'
				alt={`Image ${currentIdx + 1} of ${imagesCount}`}
			/>
			{imagesCount > 1 && (
				<>
					<Button
						context='icon'
						className='!absolute top-1/2 -translate-y-1/2 right-2 md:right-4'
						onClick={() => showImage(1)}
						ariaLabel='Next image'
					>
						<FontAwesomeIcon
							icon={faChevronRight}
							className='w-5 h-5'
						/>
					</Button>
					<Button
						context='icon'
						className='!absolute top-1/2 -translate-y-1/2 left-2 md:left-4'
						onClick={() => showImage(-1)}
						ariaLabel='Previous image'
					>
						<FontAwesomeIcon
							icon={faChevronLeft}
							className='w-5 h-5'
						/>
					</Button>
				</>
			)}
		</div>
	)
}

export default ImagesSlider
