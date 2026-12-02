import { FC } from 'react'
import Select from '@/app/components/UI/Input/Select'
import { MediaCollectionType, SORT_OPTIONS } from '@/constants/enum'

type PropsType = {
	type: MediaCollectionType
	value: string
	onChange: (value: string) => void
}

const ItemsListSort: FC<PropsType> = ({ type, value, onChange }) => (
	<Select
		id={`${type}-sort`}
		label='Sort by'
		options={SORT_OPTIONS[type]}
		value={value}
		onChange={onChange}
		className='sm:!w-64'
	/>
)

export default ItemsListSort
