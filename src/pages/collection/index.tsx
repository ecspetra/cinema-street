import { GetServerSidePropsContext } from 'next'
import Button from '@/app/components/UI/Button'
import ErrorScreen from '@/app/components/UI/Error/ErrorScreen'
import PageHero from '@/components/PageHero'
import Loader from '@/components/Loader'
import GeneralUserCollection from '@/components/Collection'
import { useAuth } from '@/context/AuthProvider'
import { useModal } from '@/context/ModalProvider'
import { openLoginModal } from '@/handlers/handleModals'
import { getGeneralCollectionPage } from '@/handlers/getGeneralCollectionPage'
import { getUserIdFromRequest } from '@/handlers/getUserIdFromRequest'
import {
	COLLECTION_PAGE_SIGNED_OUT_BANNER_IMAGE,
	COLLECTION_PAGE_TOP_BANNER_IMAGE,
} from '@/constants/images'
import { IGeneralCollection } from '../../../interfaces'

type PropsType = {
	collection: IGeneralCollection | null
	isFailed: boolean
}

const GeneralCollectionPage = ({ collection, isFailed }: PropsType) => {
	const { showModal } = useModal()
	const { userId, isAuthReady } = useAuth()

	if (!isAuthReady) return <Loader className='bg-transparent' />

	if (!userId) {
		return (
			<PageHero
				imagePath={COLLECTION_PAGE_SIGNED_OUT_BANNER_IMAGE}
				title='Your favorite movies, TV shows and persons will be displayed here'
				text='Please login or register to be able to create your own collection'
				className='min-h-[70vh] flex flex-col justify-end'
			>
				<Button
					className='md:!w-auto md:px-10'
					onClick={() => openLoginModal(showModal)}
				>
					Sign In
				</Button>
			</PageHero>
		)
	}

	if (isFailed) return <ErrorScreen />

	return (
		<>
			<PageHero
				imagePath={COLLECTION_PAGE_TOP_BANNER_IMAGE}
				title='My collection'
			/>
			<GeneralUserCollection collection={collection} ownerId={userId} />
		</>
	)
}

export const getServerSideProps = async (ctx: GetServerSidePropsContext) => {
	let redirectUrl: string | null = null

	try {
		const collection = await getGeneralCollectionPage(
			ctx.query.uid as string | undefined,
			getUserIdFromRequest(ctx),
			url => {
				redirectUrl = url
			}
		)

		if (redirectUrl) {
			return { redirect: { destination: redirectUrl, permanent: false } }
		}

		return { props: { collection, isFailed: false } }
	} catch {
		return { props: { collection: null, isFailed: true } }
	}
}

export default GeneralCollectionPage
