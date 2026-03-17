// 热门城市
export interface PosCityListQuery {
  sourcePlatformCode: string
  /**
   * 0国内 1国外
   */
  type: number
}
export interface PosCityList {
  /**
   * 城市编码
   */
  cityCode: string
  countryId: string
  /**
   * 城市名
   */
  cityName: string
  /**
   * 城市图片地址
   */
  thumbUrl: string
  sourcePlatformCode: string
  /**
   * 0国内 1国外
   */
  type: string
}

export interface CountryQuery {
  adCode?: string
  platformCode: string
  /**
   * 国内传0，国外传国家id
   */
  countryId: string
  /**
   * 搜索页，点击查询时传入的国家名称
   */
  cityName?: string
}

export interface CountryList {
  id: string
  platformCode: string
  adCode: string
  countryId: string
  countryName: string
  provinceId: string
  cityId: string
  cityName: string
  cityNameEn: string
  cityLevel: string
  parentCityId: string
  ext: string
  status: string
  createTime: string
  updateTime: string
  firstLetter: string
}
export interface CountryRes {
  key: string
  list: CountryList[]
}

// 国外国家列表
export interface CountryListType {
  platformCode: string
  /**
   * 国家Id
   */
  id: string
  countryCode: string
  countryName: string
  countryNameEn: string
  status: number
  firstLetter: string
}
export interface OuterCountryListRes {
  key: string
  list: CountryListType[]
}
