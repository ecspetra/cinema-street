import { FC } from 'react'
import classNames from 'classnames'
import Button from '@/app/components/UI/Button'

type PropsType = {
	submitLabel: string
	isLoading?: boolean
	onSubmit?: () => void
	onCancel?: () => void
	cancelLabel?: string
	className?: string
}

const FormActions: FC<PropsType> = ({
	submitLabel,
	isLoading = false,
	onSubmit,
	onCancel,
	cancelLabel = 'Cancel',
	className,
}) => (
	<div
		className={classNames(
			'mt-6 flex flex-col sm:flex-row gap-2',
			className
		)}
	>
		<Button
			type={onSubmit ? 'button' : 'submit'}
			onClick={onSubmit}
			isLoading={isLoading}
		>
			{submitLabel}
		</Button>
		{onCancel && (
			<Button context='filledDark' onClick={onCancel}>
				{cancelLabel}
			</Button>
		)}
	</div>
)

export default FormActions
