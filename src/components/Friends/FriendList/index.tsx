import { FC } from 'react'
import Button from '@/app/components/UI/Button'
import Title from '@/app/components/UI/Title/Title'
import EmptyList from '@/components/List/EmptyList'
import ProfileIconSmall from '@/components/Profile/ProfileInfo/ProfileIcon/ProfileIconSmall'
import { useModal } from '@/context/ModalProvider'
import { openFriendsModal } from '@/handlers/handleModals'
import { IUser, IUserRecord } from '../../../../interfaces'

// Friends shown before "Show all"
const PREVIEW_LENGTH = 5

type PropsType = {
	friends: IUserRecord[]
	// Only the owner of the profile can remove friends
	onRemove?: (profileInfo: IUser, modalId?: string) => void
}

const FriendList: FC<PropsType> = ({ friends, onRemove }) => {
	const { showModal } = useModal()

	if (!friends.length) return <EmptyList title='Friends' text='No friends yet' />

	return (
		<section className='section'>
			<Title>Friends</Title>
			<div className='flex flex-wrap items-center gap-y-3'>
				{friends.slice(0, PREVIEW_LENGTH).map(({ info }) => (
					<ProfileIconSmall
						key={info.id}
						userId={info.id}
						photoURL={info.photoURL}
						alt={info.displayName}
						isLinkToProfile
					/>
				))}
				{friends.length > PREVIEW_LENGTH && (
					<Button
						context='text'
						className='min-h-[40px]'
						onClick={() => openFriendsModal(showModal, friends, onRemove)}
					>
						Show all
					</Button>
				)}
			</div>
		</section>
	)
}

export default FriendList
