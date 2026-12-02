import { FC } from 'react'
import Section from '@/components/Section'

type PropsType = {
	title?: string
	text?: string
	variant?: 'h1' | 'h3'
	className?: string
}

const EmptyList: FC<PropsType> = ({
	title,
	text = 'No items yet',
	variant = 'h1',
	className,
}) => (
	<Section title={title} titleVariant={variant} className={className}>
		<p>{text}</p>
	</Section>
)

export default EmptyList
