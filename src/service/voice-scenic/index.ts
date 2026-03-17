import { http } from '@/utils/http'
import {
  VoiceScenicInfoRes,
  IRangeValid,
  SubScenicItem,
  ScenicRouteRes,
  PoiRes,
  ScenicDetailQuery,
  ScenicDetailRes,
  SubDetailRes,
} from './index.d'
export type { VoiceScenicInfoRes, SubScenicItem }

// 语音景点 当前位置校验
export const ValidRange = (params: IRangeValid) => {
  return http.post<Result<boolean>>('/query/bikecat/travel/voice/scenic/range/valid', params)
}

// 语音景点详情(特殊)
export const getScenicDetail = (params: ScenicDetailQuery) => {
  return http.post<Result<ScenicDetailRes>>(`/query/bikecat/travel/voice/scenic/talk/info`, params)
}

// 语音子景点详情(特殊)
export const getSubScenicDetail = (params: { id: string }) => {
  return http.post<Result<SubDetailRes>>(`/query/bikecat/travel/voice/sub/scenic/talk/info`, params)
}

// 语音景点-语音线路列表
export const getRoute = (id: string) => {
  return http.get<PageResult<ScenicRouteRes>>(`/query/bikecat/travel/voice/scenic/route/${id}/list`)
}

// 语音景点-语音兴趣列表
export const getPoi = (id: string) => {
  return http.get<PageResult<PoiRes>>(`/query/bikecat/travel/voice/scenic/poi/${id}/list`)
}
