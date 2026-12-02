import { FC } from 'react'
import Button from '@/app/components/UI/Button'
import EmptyList from '@/components/List/EmptyList'
import Section from '@/components/Section'
import ProfileIconSmall from '@/components/Profile/ProfileInfo/ProfileIcon/ProfileIconSmall'
import { useModal } from '@/context/ModalProvider'
import { openFriendsModal } from '@/handlers/handleModals'
import { IUser, IUserRecord } from '../../../../interfaces'

const PREVIEW_LENGTH = 5

type PropsType = {
	friends: IUserRecord[]
	onRemove?: (profileInfo: IUser, modalId?: string) => void
}

const FriendList: FC<PropsType> = ({ friends, onRemove }) => {
	const { showModal } = useModal()

	if (!friends.length)
		return <EmptyList title='Friends' text='No friends yet' />

	return (
		<Section title='Friends'>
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
						onClick={() =>
							openFriendsModal(showModal, friends, onRemove)
						}
					>
						Show all
					</Button>
				)}
			</div>
		</Section>
	)
}

export default FriendList
