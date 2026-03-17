import { http } from '@/utils/http'
import {
  PosCityListQuery,
  PosCityList,
  CountryQuery,
  CountryRes,
  OuterCountryListRes,
} from './index.d'

// 热门城市
export const GetCityPosList = (params: PosCityListQuery) => {
  return http.get<PageResult<PosCityList>>(
    `/query/bikecat/travel/city/list?sourcePlatformCode=${params.sourcePlatformCode}&type=${params.type}`,
  )
}

// 国内/外平台城市列表
export const GetInCountryList = (params: CountryQuery) => {
  return http.post<PageResult<CountryRes>>(
    `/query/bikecat/platformCity/city/in/country/list`,
    params,
  )
}

// 国外国家列表
export const GetOuterCountryList = () => {
  return http.post<PageResult<OuterCountryListRes>>(`/query/bikecat/platformCountry/country/list`, {
    platformCode: 'LVJIGUIDE',
  })
}

// 国外平台城市列表(废弃)
export const GetOuterCountryCityList = (params: CountryQuery) => {
  return http.post<PageResult<CountryRes>>(
    `/query/bikecat/platformCity/city/outer/country/list`,
    params,
  )
}
