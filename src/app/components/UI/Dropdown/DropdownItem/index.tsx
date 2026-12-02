import { FC, useContext } from 'react'
import { IconDefinition } from '@fortawesome/fontawesome-svg-core'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { DropdownContext } from '@/app/components/UI/Dropdown/DropdownContext'
import { getPopupOptionClassName } from '@/app/components/UI/Popup/popupClassNames'

type PropsType = {
	label: string
	icon: IconDefinition
	onClick: () => void
}

const DropdownItem: FC<PropsType> = ({ label, icon, onClick }) => {
	const closeDropdown = useContext(DropdownContext)

	return (
		<button
			type='button'
			role='menuitem'
			className={getPopupOptionClassName()}
			onClick={() => {
				onClick()
				closeDropdown()
			}}
		>
			<FontAwesomeIcon
				icon={icon}
				className='w-4 flex-none text-gray-400'
			/>
			<span>{label}</span>
		</button>
	)
}

export default DropdownItem
