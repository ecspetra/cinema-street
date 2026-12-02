import { useEffect, useState } from 'react'
import { getUserProfileInfo } from '@/firebase/handlers/profileHandlers/getUserProfileInfo'
import { IReviewAuthorInfo, IUserRecord } from '../../../../interfaces'

const authorRequests = new Map<string, Promise<IUserRecord | null>>()

const getAuthor = (authorId: string) => {
	let request = authorRequests.get(authorId)

	if (!request) {
		request = getUserProfileInfo(authorId).catch(() => null)
		authorRequests.set(authorId, request)
	}

	return request
}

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
