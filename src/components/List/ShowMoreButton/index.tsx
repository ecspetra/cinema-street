import { FC } from 'react'
import classNames from 'classnames'
import Button from '@/app/components/UI/Button'

type PropsType = {
	onClick: () => void
	children?: string
	className?: string
}

const ShowMoreButton: FC<PropsType> = ({
	onClick,
	children = 'Show more',
	className,
}) => (
	<Button
		className={classNames('mx-auto', className)}
		context='empty'
		onClick={onClick}
	>
		{children}
	</Button>
)

export default ShowMoreButton
