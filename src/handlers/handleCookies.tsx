interface CookieOptions {
	expires?: Date
	path?: string
}

export const setCookie = (
	name: string,
	value: string,
	{ expires, path }: CookieOptions = {}
) => {
	document.cookie = [
		`${name}=${encodeURIComponent(value)}`,
		expires && `expires=${expires.toUTCString()}`,
		path && `path=${path}`,
		'SameSite=Lax',
	]
		.filter(Boolean)
		.join('; ')
}

export const removeCookie = (
	name: string,
	{ path = '/' }: CookieOptions = {}
) => setCookie(name, '', { expires: new Date(0), path })
