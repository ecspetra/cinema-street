import { GetServerSidePropsContext } from 'next'
import { parse } from 'cookie'

export const getUserIdFromRequest = (ctx: GetServerSidePropsContext) =>
	parse(ctx.req.headers.cookie ?? '').uid as string | undefined
