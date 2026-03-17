/*
 * @Author: Czy
 * @Date: 2024-08-19 16:21:39
 * @FilePath: /museum-wechat/src/service/user/user.ts
 *
 */
import { http } from '@/utils/http'
import {
  BaseInfoRes,
  TicketAdvanceType,
  TicketAdvanceRes,
  AuthStatus,
  UserInfoType,
  UserInfoUpdateType,
  TravelCatDiscountDTO,
} from './user.d'

export type { BaseInfoRes, TravelCatDiscountDTO }

// 小程序登录
export const IdaasLogin = (params: { appid: string; platform: string; code: string }) => {
  return http.post<Result<any>>('/idass/command/miniProgram/login', params)
}

// 解密手机号
export const DecryptPhoneNumber = (params: { openId: string; code: string }) => {
  return http.post<Result<any>>('/idass/command/miniProgram/wechat/getPhoneNumber', params)
}

// 通过idaasToken获取内部系统的token
export const GetAccessToken = (accessToken: string) => {
  return http.post<Result<any>>(`/common/uaa/auth/login/mini-app`, {
    scope: 'userinfo',
    accessToken,
    appid: import.meta.env.VITE_WX_APPID,
  })
}
// 退出登录
export const Logout = () => {
  // return http.post<Result<any>>('/idass/query/user/info', params)
  return http.get<Result<any>>('/common/uaa/auth/logout')
}

// 获取用户信息
export const GetAppUserInfo = () => {
  // return http.post<Result<any>>('/idass/query/user/info', params)
  return http.get<Result<any>>('/query/user/info')
}
// 查询授权账号状态信息
export const getAuthStatus = () => {
  return http.get<Result<AuthStatus>>('/query/auxiliary-channel/authorization/callback')
}

// 旅行猫查询或创建
export const CreateTravelCat = () => {
  return http.post<Result<BaseInfoRes>>('/command/bikecat/cat/save')
}

// 我已知晓门票待定服务协议
export const Reservation = (params?: any) => {
  return http.post<Result<any>>('/command/bikecat/cat/agreeReservation', params)
}

// 更新用户信息
export const updateUserInfo = (params: UserInfoUpdateType) => {
  return http.post<Result<boolean>>('/update/user/info', params)
}

// 查询折扣券列表
export const GetTravelCatDiscount = (params: Page) => {
  return http.post<PageResult<TravelCatDiscountDTO>>(
    '/query/bikecat/travelCatDiscount/page',
    params,
  )
}

// 尝试领取一张折扣券, 返回新领取的折扣券信息
export const TryActivateDefault = () => {
  return http.post<Result<any>>('/command/bikecat/travelCatDiscount/tryActivateDefault')
}
