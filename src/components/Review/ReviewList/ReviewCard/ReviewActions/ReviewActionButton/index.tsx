import { FC } from 'react'
import classNames from 'classnames'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faReply, faThumbsUp } from '@fortawesome/free-solid-svg-icons'
import Button from '@/app/components/UI/Button'

type PropsType = {
	title: string
	action: 'like' | 'dislike' | 'reply'
	onClick: () => void
	counter?: number
	isCurrentUserReaction?: boolean
}

const ReviewActionButton: FC<PropsType> = ({
	title,
	action,
	onClick,
	counter,
	isCurrentUserReaction,
}) => (
	<Button
		className={classNames(
			isCurrentUserReaction && 'text-rose-500 !bg-rose-900/30'
		)}
		context='icon-text'
		onClick={onClick}
		ariaPressed={action === 'reply' ? undefined : !!isCurrentUserReaction}
	>
		<FontAwesomeIcon
			icon={action === 'reply' ? faReply : faThumbsUp}
			className={classNames('mr-1', action === 'dislike' && 'rotate-180')}
		/>
		{title}
		{counter !== undefined && <span className='ml-1'>{counter}</span>}
	</Button>
)

export default ReviewActionButton
