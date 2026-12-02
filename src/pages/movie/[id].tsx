import { GetServerSidePropsContext } from 'next'
import MovieOrTVShowPage from '@/components/Movie/MovieOrTVShowPage'
import { UserCollections } from '@/constants/enum'
import {
	getMovieOrTVShowPageProps,
	MovieOrTVShowPageProps,
} from '@/handlers/getMovieOrTVShowPageProps'

const MoviePage = ({ data }: MovieOrTVShowPageProps) => (
	<MovieOrTVShowPage data={data} collectionType={UserCollections.movie} />
)

export const getServerSideProps = (ctx: GetServerSidePropsContext) =>
	getMovieOrTVShowPageProps(ctx, UserCollections.movie)

export default MoviePage
