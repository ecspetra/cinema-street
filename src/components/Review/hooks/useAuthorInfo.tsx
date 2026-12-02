import { useEffect, useState } from 'react'
import { getUserProfileInfo } from '@/firebase/handlers/profileHandlers/getUserProfileInfo'
import { IReviewAuthorInfo, IUserRecord } from '../../../../interfaces'

// Several reviews and replies on a page often share an author
const authorRequests = new Map<string, Promise<IUserRecord | null>>()

const getAuthor = (authorId: string) => {
	let request = authorRequests.get(authorId)

	if (!request) {
		request = getUserProfileInfo(authorId).catch(() => null)
		authorRequests.set(authorId, request)
	}

	return request
}

// Name and photo of a review or reply author from the site. TMDB reviews have
// no author id; isReady is then true right away.
const useAuthorInfo = (authorId?: string) => {
	const [authorInfo, setAuthorInfo] = useState<IReviewAuthorInfo | null>(null)
	const [isReady, setIsReady] = useState<boolean>(!authorId)

	useEffect(() => {
		if (!authorId) {
			setIsReady(true)
			return
		}

		let isCurrent = true

		getAuthor(authorId).then(author => {
			if (!isCurrent) return

			// The author may have deleted their account
			setAuthorInfo(
				author?.info
					? {
							userId: author.info.id,
							photoURL: author.info.photoURL,
							displayName: author.info.displayName,
					  }
					: null
			)
			setIsReady(true)
		})

		return () => {
			isCurrent = false
		}
	}, [authorId])

	return { authorInfo, isReady }
}

export default useAuthorInfo
