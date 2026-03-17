import { http } from '@/utils/http'
import { TicketListRes } from './index.d'
export type { TicketListRes }
// 语音景点- 申请代订 - 门票商品列表
export const GetTicketList = (params: { commodityId: string }) => {
  return http.post<PageResult<TicketListRes>>(
    '/query/bikecat/travel/voice/scenic/ticket/commodity/list',
    params,
  )
}

// 立即预定-点击场次(门票代订)
export const GetTicketSeesionList = (params: { date: string; id: string }) => {
  return http.post<any>('/query/bikecat/travel/product/ticket/seesion/list', params)
}

// 申请代订 - 提交
export const submitProxyBooking = (params: any) => {
  return http.post<any>('/command/bikecat/product/voiceOrder/reservation', params)
}
