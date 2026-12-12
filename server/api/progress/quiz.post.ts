import { itemIds, XP } from '#shared/course/catalog'
import { QUIZ_PASS_SCORE, scoreQuiz } from '#shared/quiz/buildQuiz'
import { award } from '../../utils/achievements'
import { readTopicClaim } from '../../utils/claims'
import { listField } from '../../utils/payload'

const QUESTION_COUNT = 5

export default defineEventHandler(async (event) => {
  const { user, body, track, seed } = await readTopicClaim(event)
  const answers = listField(body, 'answers', QUESTION_COUNT).map(Number)
  const score = scoreQuiz(track.topic, seed, answers)
  const gained = score >= QUIZ_PASS_SCORE ? await award(user.id, itemIds.quiz(track.topic), XP.quiz) : 0
  return { score, gained }
})
