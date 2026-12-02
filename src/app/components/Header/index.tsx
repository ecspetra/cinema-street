import { useEffect, useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/router'
import classNames from 'classnames'
import { faRightFromBracket } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { useAuth } from '@/context/AuthProvider'
import { useModal } from '@/context/ModalProvider'
import Button from '@/app/components/UI/Button'
import Breadcrumbs from '@/app/components/Breadcrumbs'
import Logo from '@/app/components/Logo'
import NavLink from '@/app/components/Header/NavLink'
import ProfileIconSmall from '@/components/Profile/ProfileInfo/ProfileIcon/ProfileIconSmall'
import { AUTH_PAGE, COLLECTION_PAGE, PROFILE_PAGE } from '@/constants/paths'
import { createRoutes } from '@/constants/routes'
import { signOutUser } from '@/firebase/handlers/authHandlers/signOutUser'
import { showErrorNotification } from '@/handlers/handleModals'

const Header = () => {
	const { userId, photoURL, isLoggedIn, isAuthReady } = useAuth()
	const { showModal } = useModal()
	const router = useRouter()
	const pathname = router.pathname
	const [libraryRoute, ...mainRoutes] = createRoutes(userId)
	// The account area waits for the session so it does not flash "Sign In"
	const isShowAccount = isAuthReady && pathname !== AUTH_PAGE
	// Transparent over the film screen at the very top of the page, solid as
	// soon as the page is scrolled at all
	const [isScrolled, setIsScrolled] = useState<boolean>(false)

	useEffect(() => {
		const handleScroll = () => setIsScrolled(window.scrollY > 0)

		handleScroll()
		window.addEventListener('scroll', handleScroll, { passive: true })

		return () => window.removeEventListener('scroll', handleScroll)
	}, [])

	const handleSignOutUser = async () => {
		const asPath = router.asPath

		try {
			await signOutUser()
		} catch {
			showErrorNotification(showModal)
			return
		}

		// Pages that only make sense for the signed-in user
		if (asPath.startsWith(COLLECTION_PAGE)) {
			await router.push(COLLECTION_PAGE)
		} else if (asPath === PROFILE_PAGE.replace('{userId}', userId)) {
			await router.push(AUTH_PAGE)
		} else {
			// Server-rendered data may depend on the signed-in user
			await router.replace(asPath)
		}
	}

	if (pathname === '/404') return null

	return (
		<header
			className={classNames(
				'min-h-[var(--header-height)] fixed top-0 left-0 w-full z-20 flex items-center',
				isScrolled
					? 'bg-black/95'
					: 'bg-gradient-to-b from-black/70 to-transparent'
			)}
		>
			<div className='w-full py-3 px-[var(--gutter)]'>
				<div className='site-nav'>
					<nav aria-label='Main' className='site-nav__links'>
						{mainRoutes.map(route => (
							<NavLink
								key={route.href}
								href={route.href}
								pathname={router.asPath}
							>
								{route.name}
							</NavLink>
						))}
					</nav>
					<span className='site-nav__logo'>
						<Logo />
					</span>
					<div className='site-nav__side'>
						<NavLink href={libraryRoute.href} pathname={router.asPath}>
							{libraryRoute.name}
						</NavLink>
						{isShowAccount && isLoggedIn && (
							<span className='site-nav__account'>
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
									className='min-h-[36px]'
								>
									<span className='site-nav__signout-label'>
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
							<Link href={AUTH_PAGE} className='site-nav__signin'>
								Sign In
							</Link>
						)}
					</div>
				</div>
				<Breadcrumbs />
			</div>
		</header>
	)
}

export default Header
