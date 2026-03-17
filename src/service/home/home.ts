import { http } from '@/utils/http'
import { ScenicVoicePageQuery, ScenicVoicePageRes } from './home.d'

// 查询语音景点列分页(特殊)
export const GetScenicVoicePage = (params: ScenicVoicePageQuery) => {
  return http.post<PageResult<ScenicVoicePageRes>>(
    '/query/bikecat/travel/voice/scenic/talk/page',
    params,
  )
}
