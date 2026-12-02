import { FC } from 'react'
import { IItemCard, ITag } from '../../../../../../../interfaces'

type PropsType = {
	item: IItemCard
	onSelect: (item: ITag) => void
}

const SearchItemBasic: FC<PropsType> = ({ item, onSelect }) => (
	<button
		type='button'
		onClick={() => onSelect({ id: item.id, name: item.name ?? item.title })}
		className='popup__option'
	>
		{item.name ?? item.title}
	</button>
)

export default SearchItemBasic
