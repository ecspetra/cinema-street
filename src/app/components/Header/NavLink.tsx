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
				'flex-none font-medium py-1 border-b-2 transition-colors duration-300 hover:text-white',
				isActive
					? 'text-white border-coral'
					: 'text-white/80 border-transparent'
			)}
		>
			{children}
		</Link>
	)
}

export default NavLink
