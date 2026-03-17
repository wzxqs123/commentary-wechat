<template>
  <view
    class="bg-[#f7f7f7] pl-[32rpx] pr-[48rpx] py-[16rpx] text-[24rpx] text-[#666666] flex justify-between items-center"
  >
    <text>历史搜索</text>
    <image
      class="w-[32rpx] h-[32rpx]"
      src="https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/museum-wechat/trash-can-sm.svg"
      mode="scaleToFill"
      @click="handleDelete"
    />
  </view>
  <view class="py-[24rpx] bg-[#ffffff] pl-[32rpx] pr-[58rpx] grid grid-cols-4 gap-[20rpx]">
    <view
      v-for="item in useSearchStore().historyCity"
      :key="item.cityId"
      :class="['history-city-item', { selected: getStyle(item.cityId) }]"
      :style="{ fontSize: formatItemTextStyle(item.cityName) }"
      @click="handleClick(item)"
    >
      {{ item.cityName }}
    </view>
  </view>
</template>

<script lang="ts" setup>
import { useSearchStore } from '@/store'

const getStyle = (cityId: string) => {
  return cityId === useSearchStore().cityInfo.cityId
}

const handleDelete = () => {
  useSearchStore().historyCity = []
}

const handleClick = (item) => {
  useSearchStore().cityInfo = item
  useSearchStore().updateHistory(item)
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
.history-city-item {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 12rpx 10rpx;
  color: #666666;
  text-align: center;
  border: 2rpx solid #e5e5e5;
  border-radius: 8rpx;
}
.history-city-item.selected {
  color: #5bb4e8;
  background-color: rgba(91, 180, 232, 0.1);
  border: unset;
}
</style>
