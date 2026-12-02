import { FC } from 'react'
import { uuidv4 } from '@firebase/util'
import Image from '@/components/Images/Image'
import ImagesSlider from '@/components/Images/ImagesSlider'
import EmptyList from '@/components/List/EmptyList'
import ShowAllButton from '@/components/List/ShowAllButton'
import Title from '@/app/components/UI/Title/Title'
import defaultMovieImage from '@/app/assets/images/default-movie-image.svg'
import { useModal } from '@/context/ModalProvider'
import useItemsToShow from '@/hooks/useItemsToShow'
import { SLIDER_IMAGE_SRC } from '@/constants/images'
import { IBackdrop } from '../../../../interfaces'

type PropsType = {
	images: IBackdrop[]
	isPersonImages?: boolean
}

const ImagesList: FC<PropsType> = ({ images, isPersonImages = false }) => {
	const { showModal } = useModal()
	const { itemsToShow, toggleItemsToShow, isShowMoreButton, buttonText, listRef } =
		useItemsToShow(images, 12)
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
		<section ref={listRef} className='section'>
			<Title>Images</Title>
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
							src={SLIDER_IMAGE_SRC.replace('{imageSrc}', item.file_path)}
							defaultImage={defaultMovieImage}
						/>
					</button>
				))}
			</div>
			{isShowMoreButton && (
				<ShowAllButton onClick={toggleItemsToShow}>{buttonText}</ShowAllButton>
			)}
		</section>
	)
}

export default ImagesList
