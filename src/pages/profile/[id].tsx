import { useEffect, useState } from 'react'
import { GetServerSidePropsContext } from 'next'
import {
	faBarsStaggered,
	faKey,
	faPenToSquare,
} from '@fortawesome/free-solid-svg-icons'
import ErrorScreen from '@/app/components/UI/Error/ErrorScreen'
import Dropdown from '@/app/components/UI/Dropdown'
import DropdownItem from '@/app/components/UI/Dropdown/DropdownItem'
import CollectionButton from '@/app/components/UI/Button/CollectionButton'
import PageHero from '@/components/PageHero'
import ProfileInfo from '@/components/Profile/ProfileInfo'
import ProfileIcon from '@/components/Profile/ProfileInfo/ProfileIcon'
import EditProfileForm from '@/components/Profile/Form/EditProfileForm'
import EditCredentialForm from '@/components/Profile/Form/EditCredentialForm'
import TagList from '@/components/Tag/TagList'
import FriendList from '@/components/Friends/FriendList'
import GeneralUserCollection from '@/components/Collection'
import { useAuth } from '@/context/AuthProvider'
import { useFriendsCollection } from '@/hooks/useFriendsCollection'
import {
	getUserProfilePageData,
	UserNotFoundError,
} from '@/handlers/getUserProfilePageData'
import { userFriendsListener } from '@/firebase/handlers/friendHandlers/userFriendsListener'
import { userProfileInfoListener } from '@/firebase/handlers/profileHandlers/userProfileInfoListener'
import { PROFILE_PAGE_TOP_BANNER_IMAGE } from '@/constants/images'
import { IFullUserInfo, IUser, IUserRecord } from '../../../interfaces'

type EditMode = 'info' | 'genres' | 'credentials' | null

type PropsType = { data: IFullUserInfo | null }

const UserProfilePage = ({ data }: PropsType) => {
	const { userId, email } = useAuth()
	const [profile, setProfile] = useState<IUser | null>(data?.info ?? null)
	const [friends, setFriends] = useState<IUserRecord[]>(data?.friends ?? [])
	const [editMode, setEditMode] = useState<EditMode>(null)
	const profileId = data?.info.id
	const isCurrentUserProfile = !!userId && userId === profileId
	const {
		isLoadingFriends,
		isFriend,
		handleSetNewFriend,
		openConfirmationPopup,
	} = useFriendsCollection(profileId)

	useEffect(() => {
		setProfile(data?.info ?? null)
		setFriends(data?.friends ?? [])
		setEditMode(null)
	}, [data])

	useEffect(() => {
		if (!isCurrentUserProfile || !profileId) return

		return userProfileInfoListener(profileId, setProfile)
	}, [isCurrentUserProfile, profileId])

	useEffect(() => {
		if (!profileId) return

		return userFriendsListener(profileId, setFriends)
	}, [profileId])

	if (!data || !profile) return <ErrorScreen />

	const closeForm = () => setEditMode(null)

	return (
		<>
			<PageHero
				imagePath={PROFILE_PAGE_TOP_BANNER_IMAGE}
				className='!pt-[calc(var(--header-height)+48px)] md:!pt-[calc(var(--header-height)+clamp(80px,14vh,180px))]'
			>
				<div className='flex flex-col md:flex-row items-center md:items-start gap-8 lg:gap-14'>
					<div className='relative flex-none flex flex-col items-center gap-3'>
						<ProfileIcon
							photoURL={profile.photoURL}
							isCurrentUserProfile={isCurrentUserProfile}
							alt={profile.displayName}
						/>
						{!isCurrentUserProfile && (
							<CollectionButton
								className='md:!w-full'
								isLoadingCollection={isLoadingFriends}
								isCollectionItem={isFriend}
								onClick={
									isFriend
										? () => openConfirmationPopup(profile)
										: handleSetNewFriend
								}
								collectionType='friends'
							/>
						)}
						{isCurrentUserProfile && (
							<Dropdown
								icon='settings'
								label='Edit profile'
								className='!top-0 !right-0'
							>
								<DropdownItem
									label='Edit info'
									icon={faPenToSquare}
									onClick={() => setEditMode('info')}
								/>
								<DropdownItem
									label='Edit genres'
									icon={faBarsStaggered}
									onClick={() => setEditMode('genres')}
								/>
								<DropdownItem
									label='Edit email/password'
									icon={faKey}
									onClick={() => setEditMode('credentials')}
								/>
							</Dropdown>
						)}
					</div>
					<div className='w-full min-w-0'>
						{editMode === 'info' ? (
							<EditProfileForm
								profileInfo={profile}
								onFormClose={closeForm}
							/>
						) : editMode === 'credentials' ? (
							<EditCredentialForm
								currentEmail={email}
								onFormClose={closeForm}
							/>
						) : (
							<ProfileInfo
								userInfo={profile}
								email={isCurrentUserProfile ? email : undefined}
							/>
						)}
						<TagList
							tags={profile.favoriteGenres ?? []}
							title='Favorite genres'
							className='mb-8'
							isEditTags={editMode === 'genres'}
							onFormClose={closeForm}
						/>
						<FriendList
							friends={friends}
							onRemove={
								isCurrentUserProfile
									? openConfirmationPopup
									: undefined
							}
						/>
					</div>
				</div>
			</PageHero>
			{!isCurrentUserProfile && (
				<GeneralUserCollection
					collection={data.collection}
					ownerId={profile.id}
					isCurrentUserCollection={false}
				/>
			)}
		</>
	)
}

export const getServerSideProps = async (ctx: GetServerSidePropsContext) => {
	try {
		return {
			props: { data: await getUserProfilePageData(String(ctx.query.id)) },
		}
	} catch (error) {
		if (error instanceof UserNotFoundError)
			return { notFound: true as const }
		return { props: { data: null } }
	}
}

export default UserProfilePage
