import { FilterSelectField } from '@/hooks/useFilterReducer'
import { ISelectOption } from '@/app/components/UI/Input/Select'

const FIRST_YEAR = 1930

const toOptions = (values: string[]): ISelectOption[] =>
	values.map(value => ({ value, label: value }))

const getYears = () => {
	const currentYear = new Date().getFullYear()

	return Array.from({ length: currentYear - FIRST_YEAR + 1 }, (_, idx) =>
		String(currentYear - idx)
	)
}

const getRatings = () =>
	Array.from({ length: 10 }, (_, idx) => (idx + 1).toFixed(1))

export const getSelectOptions = (
	field: Exclude<FilterSelectField, 'with_origin_country'>
): ISelectOption[] => {
	switch (field) {
		case 'primary_release_year':
		case 'first_air_date_year':
			return toOptions(getYears())
		case 'vote_average.lte':
			return toOptions(getRatings())
	}
}
