import { FC } from 'react'
import Datepicker, { DateValueType } from 'react-tailwindcss-datepicker'
import moment from 'moment'

const DATE_FORMAT = 'YYYY-MM-DD'

type PropsType = {
	value: string
	label: string
	// Receives the date as YYYY-MM-DD, or an empty string when cleared
	onChange: (value: string) => void
	required?: boolean
}

const CustomDatepicker: FC<PropsType> = ({ value, label, onChange, required }) => {
	const date = value ? moment(value, DATE_FORMAT).toDate() : null

	const handleValueChange = (newValue: DateValueType) => {
		const startDate = newValue?.startDate
		onChange(startDate ? moment(startDate).format(DATE_FORMAT) : '')
	}

	return (
		<div className='relative w-full bg-transparent rounded border border-white/20 hover:border-white focus-within:border-white duration-300 text-white'>
			<span className='text-xs text-gray-500 font-semibold absolute top-2 left-3 pointer-events-none'>
				{`${label}${required ? ' *' : ''}`}
			</span>
			<Datepicker
				readOnly
				primaryColor='rose'
				toggleClassName={defaultClassName => `${defaultClassName} pt-4`}
				inputClassName={defaultClassName =>
					`${defaultClassName} w-full !bg-transparent !rounded-none focus:!ring-0 focus:!border-0 focus-visible:!outline-0 !border-0 !font-light !text-base !text-white pl-3 pt-7 pb-2 pr-3`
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
