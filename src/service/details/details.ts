import { http } from '@/utils/http'

// 激活码激活
export const ActivateCode = (params: { activationCode: string }) => {
  return http.post<Result<any>>('/command/bikecat/activation/activate', params)
}
