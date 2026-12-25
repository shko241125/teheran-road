import { pronunciation, poseAt } from './diction.js'
import { replyAt, hangUpAt } from './echo.js'

export const exchange = {
  dual: [
    ['윤별', '언니, 전광판에 버스가 한 대만 떠. 저거 진짜지?'],
    ['윤해솔', '응, 우리 차야. 이번엔 나도 같이 타고 갈게.'],
  ],
  station: [
    ['박기수', '승강기 문이 열렸어요. 마지막 분까지 제가 기다릴게요.'],
    ['윤해솔', '고마워요, 기사님. 저도 막차가 올 때까지 여기 있을게요.'],
  ],
  shuttle: [
    ['윤별', '우리 막차 왔어! 이제 승강기만 남았지?'],
    ['윤해솔', '응. 조금만 더 기다려. 내가 그쪽으로 갈게.'],
  ],
}
const replies = Object.fromEntries(
  Object.entries(exchange).map(([key, rows]) => [key, pronunciation(rows[1][1], hangUpAt - replyAt - 0.16)])
)
export const branch = (e) => (e.both ? 'dual' : e.primary)
export function replyPose(e) {
  if (!e.arrival.replied) return null
  const cue = poseAt(replies[branch(e)], e.arrival.elapsed - replyAt)
  return cue.drive ? cue : null
}
