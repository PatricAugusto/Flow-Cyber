import { useEffect, useState } from 'react'
import {
  addResearchComment,
  deleteResearchAttachment,
  deleteResearchComment,
  getResearchActivity,
  uploadResearchAttachment,
} from '../services/researchActivityApi'

export function useResearchActivity(researchId) {
  const [comments, setComments] = useState([])
  const [attachments, setAttachments] = useState([])
  const [loading, setLoading] = useState(Boolean(researchId))
  const [error, setError] = useState(null)

  useEffect(() => {
    if (!researchId) {
      setComments([])
      setAttachments([])
      setLoading(false)
      return
    }

    setLoading(true)
    getResearchActivity(researchId)
      .then((activity) => {
        setComments(activity.comments)
        setAttachments(activity.attachments)
      })
      .catch((requestError) => setError(requestError.message))
      .finally(() => setLoading(false))
  }, [researchId])

  async function addComment(content) {
    const comment = await addResearchComment(researchId, content)
    setComments((current) => [comment, ...current])
  }

  async function removeComment(commentId) {
    await deleteResearchComment(commentId)
    setComments((current) => current.filter((comment) => comment.id !== commentId))
  }

  async function uploadAttachment(file) {
    const attachment = await uploadResearchAttachment(researchId, file)
    setAttachments((current) => [attachment, ...current])
  }

  async function removeAttachment(attachmentId) {
    await deleteResearchAttachment(attachmentId)
    setAttachments((current) => current.filter((attachment) => attachment.id !== attachmentId))
  }

  return {
    comments,
    attachments,
    loading,
    error,
    addComment,
    removeComment,
    uploadAttachment,
    removeAttachment,
  }
}
