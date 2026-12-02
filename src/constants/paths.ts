export const AUTH_PAGE = '/auth'
export const COLLECTION_PAGE = '/collection'
export const NOT_FOUND_PAGE = '/404'

export const getProfileLink = (userId: string) => `/profile/${userId}`

export const getCollectionLink = (userId?: string) =>
	userId ? `${COLLECTION_PAGE}?uid=${userId}` : COLLECTION_PAGE

export const getSpecificCollectionLink = (type: string, userId: string) =>
	`${COLLECTION_PAGE}/${type}?uid=${userId}`

export const getItemLink = (type: string, id: number | string) =>
	`/${type}/${id}`
