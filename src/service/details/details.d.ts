export interface VoiceProductList {
  /**
   * 产品id
   */
  id: string
  /**
   * 产品价格(原价)
   */
  originPrice: number
  /**
   * 产品图片
   */
  picture: string
  /**
   * 产品价格
   */
  price: number
  /**
   * skuId
   */
  skuId: string
  /**
   * 子景点数
   */
  subScenicNum: number
  /**
   * 产品标签
   */
  tags: string[]
  /**
   * 类型名称，LECTURER,TICKET,VOICE
   */
  type: string
  /**
   * 浏览量
   */
  viewNum: number
  [property: string]: any
}

export enum productType {
  LECTURER = '人工精讲团',
  VOICE = '手机智能讲解',
}
