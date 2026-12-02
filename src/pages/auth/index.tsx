import { useEffect } from 'react'
import { useRouter } from 'next/router'
import { useAuth } from '@/context/AuthProvider'
import Loader from '@/components/Loader'
import AuthForm from '@/app/components/Auth/AuthForm'
import PageHero from '@/components/PageHero'
import { MOVIE_LIST_TOP_BANNER_IMAGE } from '@/constants/images'

const AuthPage = () => {
	const router = useRouter()
	const { isLoggedIn, isAuthReady } = useAuth()

	// Signed-in visitors have nothing to do here
	useEffect(() => {
		if (isLoggedIn) router.replace('/')
	}, [isLoggedIn, router])

	if (!isAuthReady || isLoggedIn) return <Loader className='bg-transparent' />

	return (
		<PageHero
			imagePath={MOVIE_LIST_TOP_BANNER_IMAGE}
			className='min-h-screen !pb-16 flex flex-col justify-center'
		>
			<div className='max-w-md mx-auto bg-black/70 border border-white/15 rounded-lg px-5 py-8 sm:px-6 sm:py-10 md:px-10'>
				<AuthForm />
			</div>
		</PageHero>
	)
}

export default AuthPage
