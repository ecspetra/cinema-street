import { FC } from 'react'
import { faCheck, faXmark } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import classNames from 'classnames'
import { ITag } from '../../../interfaces'

type PropsType = {
	tag: ITag
	// Without onClick the tag is plain text
	onClick?: (tag: ITag) => void
	isSelected?: boolean
	isRemovable?: boolean
}

const tagClassNames =
	'bg-gray-800 border border-white/10 rounded flex items-center text-xs leading-none px-2.5 py-1.5 mr-1.5 mb-1.5 last:mr-0'

const Tag: FC<PropsType> = ({
	tag,
	onClick,
	isSelected = false,
	isRemovable = false,
}) => {
	if (!onClick) {
		return <span className={tagClassNames}>{tag.name}</span>
	}

	return (
		<button
			type='button'
			aria-pressed={isRemovable ? undefined : isSelected}
			onClick={() => onClick(tag)}
			className={classNames(
				tagClassNames,
				'duration-300 hover:bg-rose-900/30 min-h-[32px]',
				isSelected && '!bg-rose-900/30 text-rose-500'
			)}
		>
			{isSelected && (
				<FontAwesomeIcon icon={faCheck} className='w-3 h-3 mr-1' />
			)}
			{tag.name}
			{isRemovable && (
				<FontAwesomeIcon
					icon={faXmark}
					className='w-3 h-3 ml-2'
					aria-label='Remove'
				/>
			)}
		</button>
	)
}

export default Tag
