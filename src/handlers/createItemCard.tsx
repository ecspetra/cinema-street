import { IItemCard, ITag } from '../../interfaces'
import { getAllGenres } from '@/handlers/getAllGenres'

// Fields copied from TMDB results onto a card. Missing fields are left out
// rather than set to undefined, which Next.js cannot serialise in page props.
const CARD_FIELDS = [
	'media_type',
	'gender',
	'poster_path',
	'backdrop_path',
	'profile_path',
	'release_date',
	'first_air_date',
	'title',
	'name',
	'known_for_department',
	'character',
	'job',
] as const

const getGenres = (
	item: IItemCard,
	genresById: Map<number | undefined, ITag>
): ITag[] | undefined => {
	const itemGenres = item.genre_ids ?? item.genres?.map(genre => genre.id)

	return itemGenres
		?.map(genreId => genresById.get(genreId))
		.filter((genre): genre is ITag => genre !== undefined)
}

export const createItemCard = async (
	items: IItemCard[]
): Promise<IItemCard[]> => {
	const allGenres = await getAllGenres('all')
	const genresById = new Map(allGenres.map(genre => [genre.id, genre]))

	return items.map(item => {
		const card: IItemCard = { id: item.id }

		CARD_FIELDS.forEach(field => {
			if (item[field] !== undefined) {
				;(card as unknown as Record<string, unknown>)[field] = item[field]
			}
		})

		const genres = getGenres(item, genresById)
		if (genres) card.genres = genres

		return card
	})
}
