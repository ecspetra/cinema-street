import { GetServerSidePropsContext } from 'next'
import MovieOrTVShowPage from '@/components/Movie/MovieOrTVShowPage'
import { UserCollections } from '@/constants/enum'
import {
	getMovieOrTVShowPageProps,
	MovieOrTVShowPageProps,
} from '@/handlers/getMovieOrTVShowPageProps'

const TVShowPage = ({ data }: MovieOrTVShowPageProps) => (
	<MovieOrTVShowPage data={data} collectionType={UserCollections.tv} />
)

export const getServerSideProps = (ctx: GetServerSidePropsContext) =>
	getMovieOrTVShowPageProps(ctx, UserCollections.tv)

export default TVShowPage
