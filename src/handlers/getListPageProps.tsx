import { getResultsByPage } from '@/handlers/getResultsByPage'
import { IFetchedResult, IItemCard } from '../../interfaces'

export type ListPageProps = { itemsList: IFetchedResult<IItemCard> | null }

// The page shows an error screen with a retry button when TMDB is unavailable
export const getListPageProps = async (
	url: string
): Promise<{ props: ListPageProps }> => {
	try {
		return { props: { itemsList: await getResultsByPage(url, 1) } }
	} catch {
		return { props: { itemsList: null } }
	}
}
