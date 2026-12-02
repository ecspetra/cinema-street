import { FC, useRef } from 'react'
import { useInfiniteScroll } from '@/hooks/useInfiniteScroll'
import Loader from '@/components/Loader'
import SearchItemBasic from '@/app/components/UI/Search/SearchList/SearchItemBasic'
import SearchItemLink from '@/app/components/UI/Search/SearchList/SearchItemLink'
import { IItemCard, ITag } from '../../../../../../interfaces'
import { UserCollections } from '@/constants/enum'

type PropsType = {
	itemsList: IItemCard[]
	isMoreDataAvailable: boolean
	isSearching: boolean
	urlToFetch: string
	onSelectItem: (item: ITag) => void
	onClose: () => void
	collectionType:
		| UserCollections.movie
		| UserCollections.tv
		| UserCollections.person
		| UserCollections.basic
}

const SearchList: FC<PropsType> = ({
	itemsList,
	isMoreDataAvailable,
	isSearching,
	urlToFetch,
	onSelectItem,
	onClose,
	collectionType,
}) => {
	const containerRef = useRef<HTMLDivElement | null>(null)
	const { isLoading, items } = useInfiniteScroll(
		containerRef,
		itemsList,
		isMoreDataAvailable,
		urlToFetch
	)

	return (
		<div
			ref={containerRef}
			className='popup top-full left-0 mt-1 w-full max-h-[min(20rem,60vh)]'
		>
			{isSearching && !items.length ? (
				<Loader type='static' className='popup__message' />
			) : (
				<>
					{!items.length && (
						<span className='popup__message'>No results found</span>
					)}
					{items.map(item =>
						collectionType === UserCollections.basic ? (
							<SearchItemBasic
								key={item.id}
								item={item}
								onSelect={onSelectItem}
							/>
						) : (
							<SearchItemLink
								key={item.id}
								item={item}
								collectionType={collectionType}
								onClick={onClose}
							/>
						)
					)}
					{isLoading && <Loader type='static' className='popup__message' />}
				</>
			)}
		</div>
	)
}

export default SearchList
