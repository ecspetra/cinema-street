import { FC } from 'react'
import { faPenToSquare, faTrash } from '@fortawesome/free-solid-svg-icons'
import Dropdown from '@/app/components/UI/Dropdown'
import DropdownItem from '@/app/components/UI/Dropdown/DropdownItem'

type PropsType = {
	onEdit: () => void
	onDelete: () => void
}

// Edit and delete actions for the author's own review or reply
const CardMenu: FC<PropsType> = ({ onEdit, onDelete }) => (
	<Dropdown label='Review actions'>
		<DropdownItem label='Edit' icon={faPenToSquare} onClick={onEdit} />
		<DropdownItem label='Delete' icon={faTrash} onClick={onDelete} />
	</Dropdown>
)

export default CardMenu
