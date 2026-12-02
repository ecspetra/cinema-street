import { FC } from 'react'
import ProfileIconSmall from '@/components/Profile/ProfileInfo/ProfileIcon/ProfileIconSmall'
import { formatDate } from '@/handlers/formatters'

type PropsType = {
	name: string
	photoURL: string
	createdAt: string
	userId?: string
}

const CardAuthor: FC<PropsType> = ({ name, photoURL, createdAt, userId }) => (
	<span className='flex items-center gap-3 min-w-0'>
		<ProfileIconSmall
			size='sm'
			className='!mr-0'
			userId={userId}
			photoURL={photoURL}
			alt={name}
			isLinkToProfile={!!userId}
		/>
		<span className='text-sm font-semibold truncate'>{name}</span>
		<time
			dateTime={createdAt}
			className="flex-none -ml-1 text-[13px] text-gray-400 before:content-['·'] before:mr-1.5"
		>
			{formatDate(createdAt, 'MMM Do YYYY')}
		</time>
	</span>
)

export default CardAuthor
