import Link from 'next/link'
import { useRouter } from 'next/router'
import { useAuth } from '@/context/AuthProvider'
import { createRoutes } from '@/constants/routes'
import Logo from '@/app/components/Logo'
import { NOT_FOUND_PAGE } from '@/constants/paths'

const Footer = () => {
	const { userId } = useAuth()
	const { pathname } = useRouter()

	if (pathname === NOT_FOUND_PAGE) return null

	return (
		<footer className='w-full bg-black border-t border-white/15 py-5 pb-[max(1.25rem,env(safe-area-inset-bottom))]'>
			<div className='px-gutter py-2 flex flex-col md:flex-row justify-between items-center gap-5'>
				<Logo />
				<nav
					aria-label='Footer'
					className='order-first md:order-none flex flex-wrap justify-center items-center gap-x-5 gap-y-2 md:gap-8'
				>
					{createRoutes(userId).map(route => (
						<Link
							key={route.href}
							className='text-sm md:text-[0.9375rem] text-gray-400 hover:text-white duration-300 py-1'
							href={route.href}
						>
							{route.name}
						</Link>
					))}
				</nav>
				<span className='text-xs text-gray-500'>
					Developed by Yuliia Tkachenko
				</span>
			</div>
		</footer>
	)
}

export default Footer
