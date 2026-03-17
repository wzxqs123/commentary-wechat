import { defineStore } from 'pinia'
import { ref } from 'vue'
import { useSearchStore } from '@/store'
import { GetInCountryList } from '@/service/platform-city'
export const useSysStore = defineStore(
  'sys',
  () => {
    // 获取到的定位信息 默认北京
    const isShowTabbar = ref<boolean>(true) // 是否显示tabbar

    const getFuzzyLocation = () => {
      uni.getFuzzyLocation({
        type: 'wgs84',
        success: (res) => {
          const amapKey = '8954b00d470c027251aeb0d7c58db47a' // 替换为你的高德地图API Key
          const url = `https://restapi.amap.com/v3/geocode/regeo?key=${amapKey}&location=${res.longitude},${res.latitude}`
          // 高德逆地理编码无法获取国外坐标
          // const url = `https://restapi.amap.com/v3/geocode/regeo?key=${amapKey}&location=100.008522,16.524158`
          uni.request({
            url,
            success: async (response: any) => {
              if (response.data && response.data.regeocode) {
                const addressComponent = response.data.regeocode.addressComponent
                // 只有国内需要定位，国外不需要
                if (addressComponent.country === '中国') {
                  const city = addressComponent.city
                  const address = city
                    ? `${addressComponent.city},${addressComponent.township}`
                    : addressComponent.country

                  const { rows = [] } = await GetInCountryList({
                    adCode: addressComponent.adcode,
                    platformCode: 'LVJIGUIDE',
                    countryId: '0',
                  })

                  const item = {
                    cityId: rows?.[0]?.list?.[0]?.cityId || '',
                    cityName:
                      response.data.regeocode.addressComponent?.city ??
                      response.data.regeocode.addressComponent?.country,
                    countryId: '0',
                    address,
                  }
                  useSearchStore().cityInfo = item
                  useSearchStore().updateHistory(item)
                } else {
                  useSearchStore().historyCity = [useSearchStore().cityInfo]
                }
              }
            },
            fail: (error) => {
              console.error('获取城市信息失败：', error)
              uni.showToast({
                icon: 'none',
                title: `获取城市信息失败`,
              })
            },
          })
        },
        fail: (err) => {
          console.error('获取位置失败：', err)
          uni.showToast({
            icon: 'none',
            title: `获取定位失败,请打开手机定位权限`,
          })
        },
      })
    }

    const fetchUserLocation = () => {
      // 检查授权状态
      uni.getSetting({
        success: (res) => {
          if (!res.authSetting['scope.userFuzzyLocation']) {
            // 未授权，请求授权
            uni.authorize({
              scope: 'scope.userFuzzyLocation',
              success: () => {
                // 授权成功，获取位置
                getFuzzyLocation()
              },
              fail: () => {
                // console.error('授权失败：', err)
                useSearchStore().resetCityInfo()
                uni.showToast({
                  icon: 'none',
                  title: `授权失败,请点击右上角胶囊自行授权`,
                })
              },
            })
          } else {
            // 已授权，直接获取位置
            getFuzzyLocation()
          }
        },
      })
    }

    return {
      isShowTabbar,
      fetchUserLocation,
    }
  },
  {
    persist: false,
  },
)
