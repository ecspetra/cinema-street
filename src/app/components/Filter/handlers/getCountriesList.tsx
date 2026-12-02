import { URL_TO_FETCH_COUNTRIES } from '@/constants/linksToFetch'
import { IItemCountry } from '../../../../../interfaces'

let countriesRequest: Promise<IItemCountry[]> | null = null

// The country list never changes during a visit, so it is requested once
export const getCountriesList = (): Promise<IItemCountry[]> => {
	if (!countriesRequest) {
		countriesRequest = fetch(URL_TO_FETCH_COUNTRIES)
			.then(response => {
				if (!response.ok) throw new Error('Failed to fetch countries')
				return response.json()
			})
			.then((countries: IItemCountry[]) =>
				[...countries].sort((a, b) =>
					a.english_name.localeCompare(b.english_name)
				)
			)
			.catch(error => {
				// Allow a retry on the next call
				countriesRequest = null
				throw error
			})
	}

	return countriesRequest
}
