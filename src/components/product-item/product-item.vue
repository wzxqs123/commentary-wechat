<template>
  <view
    class="bg-white w-auto mx-[32rpx] p-[24rpx] mb-[24rpx] rounded-[20rpx] flex"
    @click="goMuseumDetail(productInfo?.id)"
  >
    <view class="w-[196rpx] h-[210rpx] rounded-[20rpx] relative shrink-0">
      <image
        :src="
          productInfo?.thumbnail
            ? productInfo?.thumbnail
            : ` https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/crowdsource-wechat/newLogo.png`
        "
        mode="aspectFill"
        class="w-full h-full rounded-[20rpx]"
      />
      <view
        class="absolute bg-[rgba(0,0,0,0.74)] rounded-full px-[12rpx] py-[10rpx] flex bottom-[14rpx] items-center left-[14rpx] color-white"
      >
        <wd-icon name="location" size="20rpx"></wd-icon>
        <view class="text-[20rpx] ml-[6rpx] ellipsis max-w-[110rpx]">
          {{ productInfo?.cityName || '-' }}
        </view>
      </view>
    </view>

    <view class="flex-auto w-0 flex flex-col justify-between ml-[20rpx]">
      <view class="ellipsis flex items-center text-[32rpx] font-bold w-[440rpx] mb-[16rpx]">
        <view class="ellipsis">
          {{ productInfo?.name || '-' }}
        </view>
        <text
          v-if="productInfo?.grade && productInfo.grade > 0"
          class="bg-[#FFF2EA] inline-block text-[#FF7F36] text-[22rpx] ml-[12rpx] px-[12rpx] py-[4rpx] rounded-[4rpx]"
        >
          {{ productInfo?.grade }}A
        </text>
      </view>
      <view class="font-400 text-[26rpx]">
        {{ productInfo?.address || '-' }}
      </view>
      <view class="flex items-center">
        <view
          class="text-center mr-[12rpx] px-[16rpx] text-[20rpx] py-[10rpx] rounded-[8rpx] bg-[rgba(255,127,54,0.1)] color-[#FF7F36]"
        >
          {{ productInfo.scenicTypeDesc }}
        </view>
      </view>
    </view>
  </view>
</template>
<script lang="ts" setup>
import { ScenicVoicePageRes } from '@/service/home/home.d'
import { useUserStore } from '@/store'
const isLogined = computed(() => useUserStore().isLogined ?? false)

const query = defineProps<{
  productInfo?: ScenicVoicePageRes
}>()

const goMuseumDetail = (id: string) => {
  if (!isLogined.value) {
    uni.navigateTo({ url: '/pages/login/index' })
    return
  }
  uni.navigateTo({
    url: `/pages-sub/map/index?id=${id}`,
  })
}
</script>
<style lang="sass" scoped></style>
