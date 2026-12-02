import { FC, useRef } from 'react'
import classNames from 'classnames'
import Loader from '@/components/Loader'
import SearchItemBasic from '@/app/components/UI/Search/SearchList/SearchItemBasic'
import SearchItemLink from '@/app/components/UI/Search/SearchList/SearchItemLink'
import {
	POPUP_CLASS_NAME,
	POPUP_MESSAGE_CLASS_NAME,
} from '@/app/components/UI/Popup/popupClassNames'
import { useInfiniteScroll } from '@/hooks/useInfiniteScroll'
import { SearchCollectionType, UserCollections } from '@/constants/enum'
import { IItemCard, ITag } from '../../../../../../interfaces'

type PropsType = {
	itemsList: IItemCard[]
	isMoreDataAvailable: boolean
	isSearching: boolean
	urlToFetch: string
	onSelectItem: (item: ITag) => void
	onClose: () => void
	collectionType: SearchCollectionType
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
	const loader = <Loader type='static' className={POPUP_MESSAGE_CLASS_NAME} />

	return (
		<div
			ref={containerRef}
			className={classNames(
				POPUP_CLASS_NAME,
				'top-full left-0 mt-1 w-full max-h-[min(20rem,60vh)]'
			)}
		>
			{isSearching && !items.length ? (
				loader
			) : (
				<>
					{!items.length && (
						<span className={POPUP_MESSAGE_CLASS_NAME}>
							No results found
						</span>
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
					{isLoading && loader}
				</>
			)}
		</div>
	)
}

export default SearchList
