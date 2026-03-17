import { defineStore } from 'pinia'
import { ref, Ref } from 'vue'

interface CityInfo {
  cityId: string
  cityName: string
  address?: string
  countryId?: string
}

export const useSearchStore = defineStore(
  'search',
  () => {
    const searchKeyword = ref('')
    // 定位信息
    const cityInfo = ref<CityInfo>({
      cityId: '52',
      countryId: '0',
      cityName: '北京',
      address: '北京',
    })
    const historyCity = ref<Partial<CityInfo[]>>([])

    const updateHistory = (item: CityInfo) => {
      updateHistoryCity(item, historyCity)
    }

    const updateHistoryCity = (infoItem: CityInfo, data: Ref<Partial<CityInfo[]>>) => {
      const currentIndex = data.value.findIndex((item) => item.cityId === infoItem.cityId)
      if (currentIndex === -1) {
        data.value.unshift(infoItem)

        if (data.value.length > 4) {
          data.value.pop()
        }
      } else {
        // 已存在的换位置
        data.value.splice(currentIndex, 1)
        data.value.unshift(infoItem)
      }
    }
    const resetCityInfo = () => {
      cityInfo.value = {
        cityId: '52',
        cityName: '北京',
        address: '北京',
      }
    }

    return {
      cityInfo,
      historyCity,
      searchKeyword,
      updateHistory,
      resetCityInfo,
    }
  },
  {
    persist: false,
  },
)
