import { FC } from 'react'
import { getPopupOptionClassName } from '@/app/components/UI/Popup/popupClassNames'
import { IItemCard, ITag } from '../../../../../../../interfaces'

type PropsType = {
	item: IItemCard
	onSelect: (item: ITag) => void
}

const SearchItemBasic: FC<PropsType> = ({ item, onSelect }) => {
	const name = item.name ?? item.title

	return (
		<button
			type='button'
			onClick={() => onSelect({ id: item.id, name })}
			className={getPopupOptionClassName()}
		>
			{name}
		</button>
	)
}

export default SearchItemBasic
