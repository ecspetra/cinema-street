import { FC, useMemo } from 'react'
import moment from 'moment'
import ProfileIconSmall from '@/components/Profile/ProfileInfo/ProfileIcon/ProfileIconSmall'

type PropsType = {
	name: string
	photoURL: string
	createdAt: string
	userId?: string
}

const CardAuthor: FC<PropsType> = ({ name, photoURL, createdAt, userId }) => {
	const formattedDate = useMemo(
		() => moment(createdAt).format('MMM Do YYYY'),
		[createdAt]
	)

	return (
		<span className='review-card__author'>
			<ProfileIconSmall
				className='review-card__avatar'
				userId={userId}
				photoURL={photoURL}
				alt={name}
				isLinkToProfile={!!userId}
			/>
			<span className='review-card__name'>{name}</span>
			<time dateTime={createdAt} className='review-card__date'>
				{formattedDate}
			</time>
		</span>
	)
}

export default CardAuthor
