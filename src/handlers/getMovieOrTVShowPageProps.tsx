import { GetServerSidePropsContext } from 'next'
import { UserCollections } from '@/constants/enum'
import { getMovieOrTvShowPageData } from '@/handlers/getMovieOrTvShowPageData'
import { IMovieOrTVShowData } from '../../interfaces'

export type MovieOrTVShowPageProps = { data: IMovieOrTVShowData | null }

export const getMovieOrTVShowPageProps = async (
	ctx: GetServerSidePropsContext,
	collectionType: UserCollections.movie | UserCollections.tv
) => {
	const itemId = String(ctx.query.id)

	if (!/^\d+$/.test(itemId)) return { notFound: true as const }

	try {
		const data = await getMovieOrTvShowPageData(itemId, collectionType)
		return { props: { data } }
	} catch {
		return { props: { data: null } }
	}
}
