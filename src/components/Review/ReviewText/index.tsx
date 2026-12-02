import { FC, ReactNode, useState } from 'react'
import classNames from 'classnames'
import Button from '@/app/components/UI/Button'

// Texts longer than this are collapsed until the reader opens them
const LONG_TEXT_LENGTH = 400

const FORMATTING_TAG = /<(b|strong|i|em)>([\s\S]*?)<\/\1>/gi
const ANY_TAG = /<[^>]*>/g
const ENTITIES: Record<string, string> = {
	'&amp;': '&',
	'&lt;': '<',
	'&gt;': '>',
	'&quot;': '"',
	'&#39;': "'",
	'&nbsp;': ' ',
}

// Rendered as plain text, so nothing in a review can run as HTML
const toPlainText = (text: string) =>
	text
		.replace(ANY_TAG, '')
		.replace(/&(amp|lt|gt|quot|#39|nbsp);/g, entity => ENTITIES[entity])

// Keeps the bold and italic markup reviews may contain and drops other tags
const formatReviewText = (text: string): ReactNode[] => {
	const nodes: ReactNode[] = []
	let lastIndex = 0

	for (const match of Array.from(text.matchAll(FORMATTING_TAG))) {
		const [fullMatch, tag, content] = match
		const index = match.index ?? 0
		const isBold = tag.toLowerCase() === 'b' || tag.toLowerCase() === 'strong'

		nodes.push(toPlainText(text.slice(lastIndex, index)))
		nodes.push(
			isBold ? (
				<b key={index} className='font-bold'>
					{toPlainText(content)}
				</b>
			) : (
				<i key={index}>{toPlainText(content)}</i>
			)
		)
		lastIndex = index + fullMatch.length
	}

	nodes.push(toPlainText(text.slice(lastIndex)))

	return nodes
}

type PropsType = {
	content: string
	prefix?: ReactNode
	className?: string
}

const ReviewText: FC<PropsType> = ({ content, prefix, className }) => {
	const [isOpen, setIsOpen] = useState<boolean>(false)
	const isLong = content.length > LONG_TEXT_LENGTH

	return (
		<div className={className}>
			<p
				className={classNames(
					'whitespace-pre-line break-words',
					isLong && !isOpen && 'line-clamp-4'
				)}
			>
				{prefix}
				{formatReviewText(content)}
			</p>
			{isLong && (
				<Button
					context='text'
					className='mt-2 min-h-[36px]'
					onClick={() => setIsOpen(!isOpen)}
					ariaExpanded={isOpen}
				>
					{isOpen ? 'Hide' : 'Read the whole review'}
				</Button>
			)}
		</div>
	)
}

export default ReviewText
