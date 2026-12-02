import { Fragment, useEffect, useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/router'
import { AUTH_PAGE } from '@/constants/paths'
import { getBreadcrumbsList, IBreadcrumb } from '@/handlers/getBreadcrumbsList'

const Breadcrumbs = () => {
	const { asPath, pathname } = useRouter()
	const [breadcrumbs, setBreadcrumbs] = useState<IBreadcrumb[]>([])

	useEffect(() => {
		// Ignore the result if the visitor has already moved on
		let isCurrent = true

		getBreadcrumbsList(asPath).then(list => {
			if (isCurrent) setBreadcrumbs(list)
		})

		return () => {
			isCurrent = false
		}
	}, [asPath])

	if (breadcrumbs.length < 2 || pathname === AUTH_PAGE) return null

	return (
		<nav aria-label='Breadcrumbs' className='mt-2 text-xs md:text-sm'>
			<ol className='flex flex-wrap items-center gap-x-1.5'>
				{breadcrumbs.map((item, idx) => {
					const isLast = idx === breadcrumbs.length - 1

					return (
						<Fragment key={item.href}>
							<li className='min-w-0 max-w-[60vw] truncate'>
								{isLast ? (
									<span aria-current='page' className='text-coral'>
										{item.label}
									</span>
								) : (
									<Link
										href={item.href}
										className='text-gray-300 hover:text-white'
									>
										{item.label}
									</Link>
								)}
							</li>
							{!isLast && (
								<li aria-hidden='true' className='text-gray-500'>
									/
								</li>
							)}
						</Fragment>
					)
				})}
			</ol>
		</nav>
	)
}

export default Breadcrumbs
