import { FC } from 'react'
import Link from 'next/link'
import classNames from 'classnames'

type PropsType = {
	href: string
	pathname: string
	children: string
}

const NavLink: FC<PropsType> = ({ href, pathname, children }) => {
	const isActive = pathname.startsWith(href.split('?')[0])

	return (
		<Link
			href={href}
			aria-current={isActive ? 'page' : undefined}
			className={classNames(
				'site-nav__link',
				isActive ? 'site-nav__link--active' : 'site-nav__link--idle'
			)}
		>
			{children}
		</Link>
	)
}

export default NavLink
