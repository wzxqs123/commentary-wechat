/*
 * @Author: Czy
 * @Date: 2024-08-22 10:23:17
 * @FilePath: /museum-wechat/src/service/user/user.d.ts
 *
 */
// 自动派单设置
export enum DispatchSettings {
  DISABLE = 'DISABLE',
  ENABLE = 'ENABLE',
}
// 关注公众号
export enum OfficialAccounts {
  FOLLOW = 'FOLLOW',
  UNFOLLOW = 'UNFOLLOW',
}
// 人工辅助通道
export enum ManualAssistedChannel {
  DISABLE = 'DISABLE',
  ENABLE = 'ENABLE',
}
// 接受垫付费用订单
export enum PrepaidOrdersAccepted {
  DISALLOW = 'DISALLOW',
  ALLOW = 'ALLOW',
}
// 任务类型开启情况
export enum TaskTypeInfoStatus {
  DISABLE = 'DISABLE',
  ENABLE = 'ENABLE',
}
// 账号状态
export enum AccountStatus {
  NORMAL = 'normal',
  ABNORMAL = 'abnormal',
}
// 性别
export enum GenderType {
  UNKNOWN = '0',
  MAN = '1',
  WOMAN = '2',
}

// 授权状态
export enum ChannelAuthStatus {
  WAIT = 0, // 等待
  SUCCESS = 1, // 成功
  TIME_OUT = 2, // 超时
}

export interface BaseInfoRes {
  /**
   * 平台业务账号编码
   */
  bizAccountCode: string
  /**
   * ID 编号
   */
  id: string
  /**
   * 是否同意门票代订服务协议
   */
  ticketReservation: TicketReservation
  userId: string
  [property: string]: any
}
export interface TaskTypeInfo {
  taskTypeCode: string // 任务类型编码
  /**
   * DISABLE ENABLE
   */
  status: TaskTypeInfoStatus // 状态
}

export interface TicketAdvanceType {
  amount?: string
  prepaidOrdersAccepted: PrepaidOrdersAccepted
}

export interface TicketAdvanceRes {
  appId: string // appId
  timeStamp: string // 时间戳
  nonceStr: string // 随机字符串
  dataPackage: string // 订单详情扩展字符串
  signType: string // 签名方式
  paySign: string // 签名
  orderId: string // 订单Id
}

export interface AuthStatus {
  userId: string // 用户ID
  teamCode: string // string
  wechatHeaderUrl: string // 微信头像
  wechatNickname: string // 微信名称
  state: ChannelAuthStatus // 授权是否成功 false 成功
  message: string // 授权信息
}

export interface UserInfoType {
  id: string
  email: string
  gender: GenderType
  name: string
  nickname: string
  phone: string
  profilePhoto: string
  username: string
}

export interface UserInfoUpdateType {
  nickName?: string
  gender?: GenderType
  avatar?: GenderType
}

export interface TravelCatDiscountDTO {
  /**
   * 描述
   */
  description?: string
  /**
   * 折扣规则
   */
  discountRule?: DiscountRule
  /**
   * 有效期规则
   */
  expirationRule?: ExpirationRule
  /**
   * 实际有效期结束时间
   */
  expirationTime?: string
  /**
   * 主键
   */
  id?: string
  /**
   * 折扣券名称
   */
  name?: string
  /**
   * 规则说明
   */
  rulesExplanation?: string
  /**
   * 实际有效期开始时间
   */
  startingTime?: string
  /**
   * 状态 生效中EFFECTIVE、已使用USED、已失效EXPIRE
   */
  status?: Status
  /**
   * 旅行猫id
   */
  travelCatId?: string
  /**
   * 用户id
   */
  userId?: string
  [property: string]: any
}

/**
 * 折扣规则
 *
 * DiscountRule
 */
export interface DiscountRule {
  /**
   * 折扣值
   */
  discountValue?: number
  /**
   * 折扣类型
   */
  type?: Type
  [property: string]: any
}

/**
 * 折扣类型
 */
export enum Type {
  Discount = 'DISCOUNT',
  Fixed = 'FIXED',
  FullFixed = 'FULL_FIXED',
}

/**
 * 有效期规则
 *
 * ExpirationRule
 */
export interface ExpirationRule {
  /**
   * 固定结束时间
   */
  endTime?: string
  /**
   * 固定开始时间
   */
  startTime?: string
  /**
   * 时间类型
   */
  timeType?: TimeType
  /**
   * 时间数值
   */
  timeValue?: number
  [property: string]: any
}

/**
 * 时间类型
 */
export enum TimeType {
  Day = 'DAY',
  Month = 'MONTH',
  Year = 'YEAR',
}

/**
 * 状态 生效中EFFECTIVE、已使用USED、已失效EXPIRE
 */
export enum Status {
  Effective = 'EFFECTIVE',
  Expire = 'EXPIRE',
  Used = 'USED',
}
