<!--
 * @Author: Czy
 * @Date: 2024-10-10 14:53:03
 * @FilePath: /museum-wechat/src/pages-sub/map/components/brief.vue
 *  
-->
<template>
  <view
    class="brief-main flex flex-col items-center justify-center w-[88rpx] h-[88rpx] bg-white rounded-[12rpx]"
    @click="openPopup"
  >
    <image
      src="https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/museum-wechat/brief.png"
      class="w-[31rpx] h-[37rpx]"
      mode="aspectFit"
    ></image>
    <view class="h-[30rpx] lh-[30rpx] text-[#666] text-[20rpx]">简介</view>
  </view>

  <wd-popup v-model="show" custom-style="padding: 16rpx;border-radius:20rpx" @close="handleClose">
    <view class="w-[628rpx] pb-[60rpx] roun">
      <image
        :src="props.scenicDetails?.thumbnail"
        class="w-[600rpx] h-[400rpx] mb-[24rpx] mx-auto"
        mode="aspectFill"
      ></image>
      <view class="h-[34rpx] mb-[10rpx] lh-[34rpx] text-[#999] text-[24rpx] text-center">
        {{ `开放时间：${props.scenicDetails?.openTimeDesc}` }}
      </view>
      <view class="lh-[34rpx] text-[#999] text-[24rpx] text-center">
        {{ `景区地址：${props.scenicDetails?.address}` }}
      </view>
    </view>
  </wd-popup>
</template>

<script lang="ts" setup>
import { VoiceScenicInfoRes } from '@/service/voice-scenic/index.d'

const props = defineProps<{
  scenicDetails: Partial<VoiceScenicInfoRes>
}>()
const show = ref(false)

const openPopup = () => {
  show.value = true
}
const handleClose = () => {
  show.value = false
}
</script>

<style lang="scss" scoped>
.brief-main {
  position: absolute;
  top: 184rpx;
  right: 32rpx;
}
</style>
