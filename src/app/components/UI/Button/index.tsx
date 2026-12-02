import { FC, MouseEventHandler, ReactNode } from 'react'
import Loader from '@/components/Loader'
import {
	ButtonContext,
	getButtonClassName,
} from '@/app/components/UI/Button/buttonClassNames'

type PropsType = {
	onClick?: MouseEventHandler<HTMLButtonElement>
	children?: ReactNode
	context?: ButtonContext
	className?: string
	type?: 'submit' | 'reset' | 'button'
	disabled?: boolean
	isLoading?: boolean
	ariaLabel?: string
	ariaPressed?: boolean
	ariaExpanded?: boolean
}

const Button: FC<PropsType> = ({
	onClick,
	children,
	context = 'filled',
	className,
	type = 'button',
	disabled,
	isLoading = false,
	ariaLabel,
	ariaPressed,
	ariaExpanded,
}) => (
	<button
		type={type}
		className={getButtonClassName(context, className)}
		onClick={onClick}
		disabled={disabled || isLoading}
		aria-busy={isLoading || undefined}
		aria-label={ariaLabel}
		aria-pressed={ariaPressed}
		aria-expanded={ariaExpanded}
	>
		{isLoading ? <Loader type='static' /> : children}
	</button>
)

export default Button
