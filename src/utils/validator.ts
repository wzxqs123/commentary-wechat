// 判断手机是否正确
export const isMobile = (phone: string) => {
  return /^1[3-9]\d{9}$/.test(phone)
}
