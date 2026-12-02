import { FilterFormData } from '@/hooks/useFilterReducer'

// Turns the filter form into TMDB discover parameters, e.g. "&with_genres=28,12"
export const getFilterQuery = (state: FilterFormData) =>
	Object.entries(state)
		.map(([field, value]) => {
			const fieldValue = Array.isArray(value)
				? value.map(tag => tag.id).join(',')
				: value

			return `&${field}=${encodeURIComponent(fieldValue ?? '').replace(
				/%2C/g,
				','
			)}`
		})
		.join('')
