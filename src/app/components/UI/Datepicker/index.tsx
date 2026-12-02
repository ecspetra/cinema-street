import { FC } from 'react'
import Datepicker, { DateValueType } from 'react-tailwindcss-datepicker'
import moment from 'moment'
import classNames from 'classnames'
import {
	FIELD_FLOATING_LABEL_CLASS_NAME,
	FIELD_FRAME_CLASS_NAME,
	getFieldLabel,
} from '@/app/components/UI/Input/fieldClassNames'

const DATE_FORMAT = 'YYYY-MM-DD'

type PropsType = {
	value: string
	label: string
	onChange: (value: string) => void
	required?: boolean
}

const CustomDatepicker: FC<PropsType> = ({
	value,
	label,
	onChange,
	required,
}) => {
	const date = value ? moment(value, DATE_FORMAT).toDate() : null

	const handleValueChange = (newValue: DateValueType) => {
		const startDate = newValue?.startDate
		onChange(startDate ? moment(startDate).format(DATE_FORMAT) : '')
	}

	return (
		<div
			className={classNames(
				'relative w-full text-white',
				FIELD_FRAME_CLASS_NAME
			)}
		>
			<span className={FIELD_FLOATING_LABEL_CLASS_NAME}>
				{getFieldLabel(label, required)}
			</span>
			<Datepicker
				readOnly
				primaryColor='rose'
				toggleClassName={defaultClassName => `${defaultClassName} pt-4`}
				inputClassName={defaultClassName =>
					`${defaultClassName} w-full !bg-transparent !rounded-none focus:!ring-0 focus:!border-0 focus-visible:!outline-0 !border-0 !font-light !text-[16px] md:!text-base !text-white pl-3 pt-7 pb-2 pr-3`
				}
				useRange={false}
				asSingle
				value={{ startDate: date, endDate: date }}
				onChange={handleValueChange}
				minDate={new Date('1940-01-01')}
				maxDate={new Date()}
			/>
		</div>
	)
}

export default CustomDatepicker
