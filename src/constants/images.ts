export const COLLECTION_PAGE_TOP_BANNER_IMAGE =
	'/b1Y8SUb12gPHCSSSNlbX4nB3IKy.jpg'
export const COLLECTION_PAGE_SIGNED_OUT_BANNER_IMAGE =
	'/35z8hWuzfFUZQaYog8E9LsXW3iI.jpg'
export const PROFILE_PAGE_TOP_BANNER_IMAGE = '/vXpeJJs1z8OKC88CNJX9O9QOhtr.jpg'
export const MOVIE_LIST_TOP_BANNER_IMAGE = '/8GnWDLn2AhnmkQ7hlQ9NJUYobSS.jpg'
export const TV_LIST_TOP_BANNER_IMAGE = '/SqAZjEqqBAYvyu3KSrWq1d0QLB.jpg'
export const PERSON_LIST_TOP_BANNER_IMAGE = '/l8v3gJDlASN0lNn51gR8zQJsu5O.jpg'

const TMDB_IMAGE_SIZES = {
	original: 'original',
	card: 'w440_and_h660_face',
	slider: 'w500',
}

const TMDB_IMAGE_URL = 'https://image.tmdb.org/t/p/'

export type TmdbImageSize = keyof typeof TMDB_IMAGE_SIZES

export const getTmdbImageUrl = (
	path: string | null | undefined,
	size: TmdbImageSize
) => (path ? `${TMDB_IMAGE_URL}${TMDB_IMAGE_SIZES[size]}${path}` : '')

export const isOptimizableImage = (src: string) =>
	src.startsWith('/') || src.startsWith(TMDB_IMAGE_URL)
