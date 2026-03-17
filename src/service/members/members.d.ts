/**
 * PopUpMembersDTO
 */
export interface PopUpMembersDTO {
  membersDTO: MembersDTO
  /**
   * 是否弹窗
   */
  popUpFlag: boolean
}

/**
 * MembersDTO
 */
export interface MembersDTO {
  /**
   * 会员权益,name content image
   */
  benefits: BenefitsDTO[]
  /**
   * 会员编码
   */
  code: string
  /**
   * 创建者
   */
  createBy: string
  /**
   * 创建时间
   */
  createTime: string
  /**
   * 主键
   */
  id: string
  /**
   * 会员名称
   */
  name: string
  /**
   * 每天仅需价格 元
   */
  perRmbPrice: number
  /**
   * 价格 分
   */
  price: number
  /**
   * 价格 元
   */
  rmbPrice: number
  /**
   * 更新者
   */
  updateBy: string
  /**
   * 更新时间
   */
  updateTime: string
  /**
   * 有效期类型 day/month/year
   */
  validityType: string
  /**
   * 有效期数值，例如有效期为30天，则这里存储30
   */
  validityValue: number
}

/**
 * BenefitsDTO
 */
export interface BenefitsDTO {
  content: string
  image: string
  name: string
}
/**
 * UserMembersDTO
 */
export interface UserMembersDTO {
  /**
   * 创建者
   */
  createBy: string
  /**
   * 创建时间
   */
  createTime: string
  /**
   * 生效时间
   */
  effectiveTime: string
  /**
   * 失效时间
   */
  expirationTime: string
  /**
   * 主键
   */
  id: string
  /**
   * 会员ID
   */
  memberId: string
  /**
   * 状态: INACTIVE/ACTIVE/EXPIRED
   */
  status: string
  /**
   * 旅行猫ID
   */
  travelCatId: string
  /**
   * 更新者
   */
  updateBy: string
  /**
   * 更新时间
   */
  updateTime: string
  /**
   * 用户ID
   */
  userId: string
}
/**
 * UserAndMembersDTO
 */
export interface UserAndMembersDTO {
  members?: MembersDTO
  userMembers?: UserMembersDTO
}
