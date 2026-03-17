<template>
  <view class="bg-[#f7f7f7] px-[32rpx] py-[16rpx] text-[24rpx] text-[#666666]">热门城市</view>
  <view class="py-[24rpx] bg-[#ffffff] pr-[58rpx] pl-[32rpx] grid grid-cols-4 gap-[20rpx]">
    <view
      v-for="item in hotCityList"
      :key="item.cityCode"
      :class="['hot-city-item', { selected: getStyle(item.cityCode) }]"
      :style="{ fontSize: formatItemTextStyle(item.cityName) }"
      @click="handleClick(item)"
    >
      {{ item.cityName }}
    </view>
  </view>
</template>

<script lang="ts" setup>
import { GetCityPosList } from '@/service/platform-city'
import { PosCityList } from '@/service/platform-city/index.d'
import { useSearchStore } from '@/store'

const hotCityList = ref<PosCityList[]>([])

const props = defineProps<{
  type: number
}>()

watch(
  () => props.type,
  (value) => {
    // 国内热门
    GetCityPosList({
      sourcePlatformCode: 'LVJIGUIDE',
      type: value,
    }).then((res) => {
      hotCityList.value = (res.rows || []).slice(0, 16)
    })
  },
  {
    immediate: true,
  },
)

const getStyle = (code: string) => {
  return code === useSearchStore().cityInfo.cityId
}

const handleClick = (item: PosCityList) => {
  const newItem = {
    cityId: item.cityCode,
    cityName: item.cityName,
    address: item.cityName,
    countryId: item.countryId,
  }
  useSearchStore().cityInfo = newItem
  useSearchStore().updateHistory(newItem)
  uni.navigateBack()
}

/**
 * 根据字符串长度返回字体大小
 */
function formatItemTextStyle(str = '') {
  const strLength = str?.length ?? 0
  if (strLength > 6) {
    return '18rpx'
  }
  if (strLength > 4) {
    return '24rpx'
  }
  return '28rpx'
}
</script>

<style lang="scss" scoped>
.hot-city-item {
  box-sizing: border-box;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 12rpx 10rpx;
  color: #666666;
  text-align: center;
  border: 2rpx solid #e5e5e5;
  border-radius: 8rpx;
}
.hot-city-item.selected {
  color: #5bb4e8;
  background-color: rgba(91, 180, 232, 0.1);
  border: unset;
}
</style>
