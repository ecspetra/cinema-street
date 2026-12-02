import { FC, useEffect, useState, ReactNode } from 'react'
import { useRouter } from 'next/router'
import Loader from '@/components/Loader'

type PropsType = {
	children: ReactNode
}

// Shows a spinner while the next page's data is loading
const PageLoader: FC<PropsType> = ({ children }) => {
	const router = useRouter()
	const [isLoading, setIsLoading] = useState<boolean>(false)

	useEffect(() => {
		const start = () => setIsLoading(true)
		const stop = () => setIsLoading(false)

		router.events.on('routeChangeStart', start)
		router.events.on('routeChangeComplete', stop)
		router.events.on('routeChangeError', stop)

		return () => {
			router.events.off('routeChangeStart', start)
			router.events.off('routeChangeComplete', stop)
			router.events.off('routeChangeError', stop)
		}
	}, [router.events])

	return (
		<>
			{isLoading && (
				<div className='fixed inset-0 z-50 flex justify-center items-center pointer-events-none'>
					<Loader
						type='static'
						className='!w-12 !h-12 rounded-full text-rose-600 bg-white'
						isPageLoader
					/>
				</div>
			)}
			{children}
		</>
	)
}

export default PageLoader
