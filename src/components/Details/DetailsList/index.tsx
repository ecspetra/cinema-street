import { FC, ReactNode } from 'react'
import classNames from 'classnames'
import moment from 'moment'
import { IconDefinition } from '@fortawesome/fontawesome-svg-core'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'

export interface IDetailsItem {
	icon: IconDefinition
	title: string
	text?: ReactNode
}

const EMPTY_TEXT = 'No info yet'

export const formatDetailsDate = (date?: string | null) =>
	date ? moment(date).format('Do MMM YYYY') : undefined

export const formatDetailsNames = (items?: { name: string }[]) =>
	items?.length ? items.map(item => item.name).join(', ') : undefined

type PropsType = {
	itemsList: IDetailsItem[]
	className?: string
}

const DetailsList: FC<PropsType> = ({ itemsList, className }) => (
	<dl className={classNames('mb-5 flex flex-col gap-1.5 text-sm', className)}>
		{itemsList.map(item => (
			<div key={item.title} className='flex items-baseline flex-wrap gap-x-1.5'>
				<dt className='font-semibold'>
					<FontAwesomeIcon className='mr-1.5' icon={item.icon} />
					{item.title}
				</dt>
				<dd className='break-words min-w-0'>{item.text || EMPTY_TEXT}</dd>
			</div>
		))}
	</dl>
)

export default DetailsList
