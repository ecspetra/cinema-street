import { FC, ReactNode } from 'react'
import Link from 'next/link'
import {
	ButtonContext,
	getButtonClassName,
} from '@/app/components/UI/Button/buttonClassNames'

type PropsType = {
	href: string
	children: ReactNode
	context?: ButtonContext
	className?: string
}

const ButtonLink: FC<PropsType> = ({
	href,
	children,
	context = 'empty',
	className,
}) => (
	<Link href={href} className={getButtonClassName(context, className)}>
		{children}
	</Link>
)

export default ButtonLink
