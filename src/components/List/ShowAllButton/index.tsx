import { FC } from 'react'
import Button from '@/app/components/UI/Button'

type PropsType = {
	onClick: () => void
	children: string
}

const ShowAllButton: FC<PropsType> = ({ onClick, children }) => (
	<Button className='mx-auto mt-8' context='empty' onClick={onClick}>
		{children}
	</Button>
)

export default ShowAllButton
