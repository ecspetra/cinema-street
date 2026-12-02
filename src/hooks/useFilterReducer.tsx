import { useReducer } from 'react'
import { ITag } from '../../interfaces'

export type FilterSelectField =
	| 'primary_release_year'
	| 'first_air_date_year'
	| 'vote_average.lte'
	| 'with_origin_country'

export type FilterTagField =
	| 'with_people'
	| 'with_companies'
	| 'with_keywords'
	| 'with_genres'

export type FilterField = FilterSelectField | FilterTagField

export type FilterFormData = Partial<
	Record<FilterSelectField, string> & Record<FilterTagField, ITag[]>
>

type Action =
	| { type: 'RESET' }
	| { type: 'SET_VALUE'; field: FilterSelectField; value: string }
	| { type: 'ADD_TAG'; field: FilterTagField; tag: ITag }
	| { type: 'REMOVE_TAG'; field: FilterField; tag?: ITag }

export const isTagField = (field: FilterField): field is FilterTagField =>
	field === 'with_people' ||
	field === 'with_companies' ||
	field === 'with_keywords' ||
	field === 'with_genres'

const withoutField = (state: FilterFormData, field: FilterField) => {
	const { [field]: _removed, ...rest } = state
	return rest
}

const reducer = (state: FilterFormData, action: Action): FilterFormData => {
	switch (action.type) {
		case 'RESET':
			return {}
		case 'SET_VALUE':
			return { ...state, [action.field]: action.value }
		case 'ADD_TAG': {
			const tags = state[action.field] ?? []

			if (tags.some(tag => tag.id === action.tag.id)) return state

			return { ...state, [action.field]: [...tags, action.tag] }
		}
		case 'REMOVE_TAG': {
			const { field, tag } = action

			if (!isTagField(field) || !tag) return withoutField(state, field)

			const tags = (state[field] ?? []).filter(item => item.id !== tag.id)

			return tags.length
				? { ...state, [field]: tags }
				: withoutField(state, field)
		}
	}
}

const useFilterReducer = () => useReducer(reducer, {})

export default useFilterReducer
