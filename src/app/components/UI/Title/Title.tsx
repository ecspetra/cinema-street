import { FC, ReactNode } from 'react'
import classNames from 'classnames'

type PropsType = {
	children: ReactNode
	variant?: 'h1' | 'h2' | 'h3'
	className?: string
}

const VARIANT_CLASS_NAMES = {
	h1: 'text-2xl md:text-3xl font-light leading-tight mb-5',
	h2: 'text-xl md:text-2xl font-light leading-snug mb-3',
	h3: 'text-lg font-medium leading-snug mb-2',
}

const Title: FC<PropsType> = ({ variant = 'h1', children, className }) => {
	const Heading = variant

	return (
		<Heading
			className={classNames(
				'break-words relative',
				VARIANT_CLASS_NAMES[variant],
				className
			)}
		>
			{children}
		</Heading>
	)
}

export default Title
