<template>
  <view class="bg-[#f7f7f7] px-[32rpx] pt-[24rpx] pb-[16rpx] text-[24rpx] text-[#666666]]">
    当前位置
  </view>
  <view
    class="h-[132rpx] bg-[#ffffff] pr-[48rpx] pl-[32rpx] py-[16rpx] flex items-center justify-between"
  >
    <view class="flex-[1]">
      <view class="flex items-center gap-x-[8rpx]" v-if="!selfLocation.longAddress">
        <image
          class="w-[24rpx] h-[26rpx]"
          src="https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/museum-wechat/location-in.svg"
          mode="scaleToFill"
        />
        <view class="text-[28rpx] text-[#5BB4E8]">正在定位中...</view>
      </view>
      <view class="mt-[6rpx] color-[#666666] text-[24rpx] pl-[32rpx]" @click="handleClick">
        {{ selfLocation.longAddress }}
      </view>
    </view>
    <image
      class="w-[36rpx] h-[36rpx] ml-[32rpx]"
      src="https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/museum-wechat/radar.svg"
      mode="scaleToFill"
      @click="fetchUserLocation"
    />
  </view>
</template>

<script lang="ts" setup>
import { GetInCountryList, GetOuterCountryList } from '@/service/platform-city'
import { useSearchStore } from '@/store'

const handleClick = () => {
  const item = {
    cityId: selfLocation.value.cityId,
    cityName: selfLocation.value.cityName,
    address: selfLocation.value.cityName,
    countryId: selfLocation.value.countryId,
  }
  useSearchStore().cityInfo = item
  useSearchStore().updateHistory(item)
  uni.navigateBack()
}

let selfLocation = ref({
  address: '',
  longAddress: '',
  cityName: '',
  cityId: null,
  countryId: '',
})

const getFuzzyLocation = () => {
  uni.getFuzzyLocation({
    type: 'wgs84', // 返回可以用于uni.openLocation的经纬度，默认为wgs84的gps坐标
    success: (res) => {
      const amapKey = '8954b00d470c027251aeb0d7c58db47a' // 替换为你的高德地图API Key
      const url = `https://restapi.amap.com/v3/geocode/regeo?key=${amapKey}&location=${res.longitude},${res.latitude}`

      uni.request({
        url,
        success: async (response: any) => {
          if (response.data && response.data.regeocode) {
            const addressComponent = response.data.regeocode.addressComponent
            const city = addressComponent.city
            const address = city
              ? `${addressComponent.city},${addressComponent.township}`
              : addressComponent.country

            const { rows = [] } = await GetInCountryList({
              adCode: addressComponent.adcode,
              platformCode: 'LVJIGUIDE',
              countryId: '0',
            })

            selfLocation.value = {
              address: address,
              longAddress: response.data.regeocode.formatted_address,
              cityId: rows?.[0]?.list?.[0]?.cityId || '',
              cityName:
                response.data.regeocode.addressComponent?.city ??
                response.data.regeocode.addressComponent?.country,
              countryId: '0',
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
        title: '获取定位失败,请打开手机定位权限',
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
          fail: (err) => {
            console.error('授权失败：', err)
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
onMounted(() => {
  fetchUserLocation()
})
</script>

<style lang="scss" scoped></style>
