import { FC } from 'react'
import classNames from 'classnames'
import { faHeart } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import Button from '@/app/components/UI/Button'
import Loader from '@/components/Loader'

type PropsType = {
	isLoadingCollection: boolean
	isCollectionItem: boolean
	onClick: () => void
	className?: string
	collectionType?: string
}

const CollectionButton: FC<PropsType> = ({
	isLoadingCollection,
	isCollectionItem,
	onClick,
	className,
	collectionType = 'collection',
}) => {
	const labels = [
		{ isActive: false, text: `Add to ${collectionType}` },
		{ isActive: true, text: `In ${collectionType}` },
	]

	return (
		<Button
			context={isCollectionItem ? 'collection' : 'empty'}
			className={className}
			onClick={onClick}
			disabled={isLoadingCollection}
			ariaPressed={isCollectionItem}
		>
			{/* Both labels share one grid cell, so the button keeps the size of
			    the longer one and nothing around it moves when it changes */}
			<span className='grid'>
				{labels.map(label => (
					<span
						key={label.text}
						className={classNames(
							'col-start-1 row-start-1 flex justify-center items-center',
							(label.isActive !== isCollectionItem ||
								isLoadingCollection) &&
								'invisible'
						)}
					>
						<FontAwesomeIcon icon={faHeart} className='mr-2 text-coral' />
						{label.text}
					</span>
				))}
			</span>
			{isLoadingCollection && (
				<span className='absolute inset-0 flex justify-center items-center'>
					<Loader type='static' />
				</span>
			)}
		</Button>
	)
}

export default CollectionButton
