import { GetServerSidePropsContext } from 'next'
import { parse } from 'cookie'

// The auth listener stores the signed-in user's id in a cookie for the server
export const getUserIdFromRequest = (ctx: GetServerSidePropsContext) =>
	parse(ctx.req.headers.cookie ?? '').uid as string | undefined
