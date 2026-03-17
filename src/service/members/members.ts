import { http } from '@/utils/http'
import { PopUpMembersDTO, UserAndMembersDTO } from './members.d'

// 弹出框会员信息
export const membersOpenInfo = () => {
  return http.get<Result<PopUpMembersDTO>>('/members/open/info')
}

// 领取会员
export const membersReceive = () => {
  return http.post<Result<boolean>>('/members/receive', {})
}

// 用户的会员信息
export const membersUserInfo = () => {
  return http.get<Result<UserAndMembersDTO>>('/members/user/info')
}
