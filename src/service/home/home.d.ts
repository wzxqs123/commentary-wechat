export interface ScenicVoicePageQuery {
  sourcePlatformCode: string
  name?: string
  cityId?: string
  countryId?: string
  pageNum: number
  pageSize: number
}

export interface ScenicVoicePageRes {
  id: string
  sourcePlatformCode: string
  cityId: string
  cityName: string
  adCode: string
  name: string
  /**
   * 景点类型描述
   * 标签
   */
  scenicTypeDesc: string
  /**
   * 缩略图
   */
  thumbnail: string
  address: string
  /**
   * 纬度
   */
  latitude: number
  /**
   * 经度
   */
  longitude: number
  /**
   * 语音讲解标记（1：有，0：无）
   */
  voiceFlag: number
  /**
   * 导览文本
   */
  introVoiceText: string
  /**
   * 开放时间
   */
  openTimeDesc: string
  /**
   * 景点星级(-1，未知，0:无，1，2，3，4，5)
   */
  grade: number
  /**
   * 地图图片 URL
   */
  mapImgUrl: string
  /**
   * 地图图片左下角纬度
   */
  mapLeftBottomLat: number
  /**
   * 地图图片左下角经度
   */
  mapLeftBottomLng: number
  /**
   * 地图图片右上角纬度
   */
  mapRightTopLat: number
  /**
   * 地图图片右上角经度
   */
  mapRightTopLng: number
  /**
   * 地图缩放标记，默认可缩放（1：有，0：无）
   */
  mapScaleStatus: number
  /**
   * 景点电话
   */
  scenicTel: string
  createTime: string
  /**
   * 语音文本 URL
   */
  voiceFileUrl: string
  /**
   * 语音秒数
   */
  voiceSeconds: number
}
