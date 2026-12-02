import { FilterFormData } from '@/hooks/useFilterReducer'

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
