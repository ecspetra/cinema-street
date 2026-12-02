import { FC } from 'react'
import { uuidv4 } from '@firebase/util'
import Image from '@/components/Images/Image'
import ImagesSlider from '@/components/Images/ImagesSlider'
import Section from '@/components/Section'
import EmptyList from '@/components/List/EmptyList'
import ShowMoreButton from '@/components/List/ShowMoreButton'
import defaultMovieImage from '@/app/assets/images/default-movie-image.svg'
import { useModal } from '@/context/ModalProvider'
import useItemsToShow from '@/hooks/useItemsToShow'
import { getTmdbImageUrl } from '@/constants/images'
import { IBackdrop } from '../../../../interfaces'

type PropsType = {
	images: IBackdrop[]
	isPersonImages?: boolean
}

const ImagesList: FC<PropsType> = ({ images, isPersonImages = false }) => {
	const { showModal } = useModal()
	const {
		itemsToShow,
		toggleItemsToShow,
		isShowMoreButton,
		buttonText,
		listRef,
	} = useItemsToShow(images, 12)
	const aspectClassName = isPersonImages ? 'aspect-[2/3]' : 'aspect-video'

	const openSlider = (idx: number) => {
		showModal({
			id: uuidv4(),
			modalClassName: isPersonImages
				? '!p-0 !pt-0 !max-w-md'
				: '!p-0 !pt-0 !max-w-7xl',
			modalContent: (
				<ImagesSlider
					images={images}
					initialSliderImageIdx={idx}
					aspectClassName={aspectClassName}
				/>
			),
		})
	}

	if (!images.length) return <EmptyList title='Images' />

	return (
		<Section ref={listRef} title='Images'>
			<div className='grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2'>
				{itemsToShow.map((item, idx) => (
					<button
						key={item.file_path}
						type='button'
						onClick={() => openSlider(idx)}
						aria-label={`Open image ${idx + 1} of ${images.length}`}
						className='block rounded'
					>
						<Image
							alt=''
							className={aspectClassName}
							src={getTmdbImageUrl(item.file_path, 'slider')}
							defaultImage={defaultMovieImage}
						/>
					</button>
				))}
			</div>
			{isShowMoreButton && (
				<ShowMoreButton className='mt-8' onClick={toggleItemsToShow}>
					{buttonText}
				</ShowMoreButton>
			)}
		</Section>
	)
}

export default ImagesList
