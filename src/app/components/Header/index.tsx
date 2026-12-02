import { useEffect, useState } from 'react'
import { useRouter } from 'next/router'
import classNames from 'classnames'
import { faRightFromBracket } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { useAuth } from '@/context/AuthProvider'
import { useModal } from '@/context/ModalProvider'
import Button from '@/app/components/UI/Button'
import ButtonLink from '@/app/components/UI/Button/ButtonLink'
import Breadcrumbs from '@/app/components/Breadcrumbs'
import Logo from '@/app/components/Logo'
import NavLink from '@/app/components/Header/NavLink'
import ProfileIconSmall from '@/components/Profile/ProfileInfo/ProfileIcon/ProfileIconSmall'
import {
	AUTH_PAGE,
	COLLECTION_PAGE,
	getProfileLink,
	NOT_FOUND_PAGE,
} from '@/constants/paths'
import { createRoutes } from '@/constants/routes'
import { signOutUser } from '@/firebase/handlers/authHandlers/signOutUser'
import { showErrorNotification } from '@/handlers/handleModals'

const useIsScrolled = () => {
	const [isScrolled, setIsScrolled] = useState<boolean>(false)

	useEffect(() => {
		const handleScroll = () => setIsScrolled(window.scrollY > 0)

		handleScroll()
		window.addEventListener('scroll', handleScroll, { passive: true })

		return () => window.removeEventListener('scroll', handleScroll)
	}, [])

	return isScrolled
}

const Header = () => {
	const { userId, photoURL, isLoggedIn, isAuthReady } = useAuth()
	const { showModal } = useModal()
	const router = useRouter()
	const { pathname, asPath } = router
	const isScrolled = useIsScrolled()
	const [libraryRoute, ...mainRoutes] = createRoutes(userId)
	const isShowAccount = isAuthReady && pathname !== AUTH_PAGE

	const handleSignOutUser = async () => {
		try {
			await signOutUser()
		} catch {
			showErrorNotification(showModal)
			return
		}

		if (asPath.startsWith(COLLECTION_PAGE)) {
			await router.push(COLLECTION_PAGE)
		} else if (asPath === getProfileLink(userId)) {
			await router.push(AUTH_PAGE)
		} else {
			await router.replace(asPath)
		}
	}

	if (pathname === NOT_FOUND_PAGE) return null

	return (
		<header
			className={classNames(
				'min-h-header fixed top-0 left-0 w-full z-40 flex items-center',
				isScrolled
					? 'bg-black/95'
					: 'bg-gradient-to-b from-black/70 to-transparent'
			)}
		>
			<div className='w-full py-3 px-gutter'>
				<div className='grid grid-cols-[1fr_auto] md:grid-cols-nav items-center gap-x-4 gap-y-2'>
					<nav
						aria-label='Main'
						className='row-start-2 col-span-full md:row-start-1 md:col-span-1 md:col-start-1 flex items-center gap-5 md:gap-7 min-w-0 overflow-x-auto [scrollbar-width:none] text-sm md:text-[15px]'
					>
						{mainRoutes.map(route => (
							<NavLink
								key={route.href}
								href={route.href}
								pathname={asPath}
							>
								{route.name}
							</NavLink>
						))}
					</nav>
					<Logo className='row-start-1 col-start-1 md:col-start-2 justify-self-start md:justify-self-center' />
					<div className='row-start-1 col-start-2 md:col-start-3 flex justify-end items-center gap-4 md:gap-7 min-w-0 text-sm md:text-[15px]'>
						<NavLink href={libraryRoute.href} pathname={asPath}>
							{libraryRoute.name}
						</NavLink>
						{isShowAccount && isLoggedIn && (
							<span className='flex items-center gap-3.5'>
								<ProfileIconSmall
									isLinkToProfile
									photoURL={photoURL}
									userId={userId}
									className='!mr-0'
								/>
								<Button
									context='text'
									onClick={handleSignOutUser}
									ariaLabel='Sign out'
								>
									<span className='hidden md:inline text-sm text-white'>
										Sign Out
									</span>
									<FontAwesomeIcon
										icon={faRightFromBracket}
										className='ml-1.5'
									/>
								</Button>
							</span>
						)}
						{isShowAccount && !isLoggedIn && (
							<ButtonLink href={AUTH_PAGE} context='pill'>
								Sign In
							</ButtonLink>
						)}
					</div>
				</div>
				<Breadcrumbs />
			</div>
		</header>
	)
}

export default Header
