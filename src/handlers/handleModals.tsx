import { uuidv4 } from '@firebase/util'
import AuthForm from '@/app/components/Auth/AuthForm'
import Button from '@/app/components/UI/Button'
import ProfileIconSmall from '@/components/Profile/ProfileInfo/ProfileIcon/ProfileIconSmall'
import { IModalContent, IUser, IUserRecord } from '../../interfaces'

type ShowModalFunction = (options: IModalContent) => void
type CloseModalFunction = (modalId: string) => void

const ERROR_TEXT = 'An error has occurred'

export const openLoginModal = (showModal: ShowModalFunction) => {
	showModal({ id: uuidv4(), modalContent: <AuthForm /> })
}

export const openFriendsModal = (
	showModal: ShowModalFunction,
	friends: IUserRecord[],
	onRemove?: (info: IUser, modalId: string) => void
) => {
	const modalId = uuidv4()

	showModal({
		id: modalId,
		modalTitle: 'Friends',
		modalContent: (
			<ul className='flex flex-col gap-4'>
				{friends.map(({ info }) => (
					<li
						key={info.id}
						className='flex justify-between items-center gap-4'
					>
						<span className='flex items-center min-w-0'>
							<ProfileIconSmall
								userId={info.id}
								photoURL={info.photoURL}
								isLinkToProfile
							/>
							<span className='font-semibold truncate'>
								{info.displayName}
							</span>
						</span>
						{onRemove && (
							<Button
								context='icon-text'
								onClick={() => onRemove(info, modalId)}
							>
								Remove
							</Button>
						)}
					</li>
				))}
			</ul>
		),
	})
}

export const openConfirmationModal = (
	showModal: ShowModalFunction,
	onClose: CloseModalFunction,
	onConfirm: (modalId: string) => void,
	question: string
) => {
	const modalId = uuidv4()

	showModal({
		id: modalId,
		modalTitle: question,
		modalContent: (
			<div className='flex flex-col sm:flex-row gap-3'>
				<Button onClick={() => onConfirm(modalId)}>Confirm</Button>
				<Button context='filledDark' onClick={() => onClose(modalId)}>
					Cancel
				</Button>
			</div>
		),
	})
}

export const showSuccessNotification = (
	showModal: ShowModalFunction,
	text: string
) => {
	showModal({
		id: uuidv4(),
		modalText: text,
		alertInfo: { isAlert: true, type: 'success' },
	})
}

export const showErrorNotification = (
	showModal: ShowModalFunction,
	text: string = ERROR_TEXT
) => {
	showModal({
		id: uuidv4(),
		modalText: text,
		alertInfo: { isAlert: true, type: 'error' },
	})
}
