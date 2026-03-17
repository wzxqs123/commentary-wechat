<route lang="json5" type="page">
{
  layout: 'default',
  style: {
    navigationStyle: 'custom',
    navigationBarTitleText: '正在播放',
  },
}
</route>

<template>
  <view class="w-full h-[100vh] bg-[#59493A] flex flex-col justify-between">
    <view>
      <fly-navbar noFixed title="正在播放" textColor="#fff" />
      <view
        class="flex justify-center items-center gap-x-[68rpx] color-[rgba(255,255,255,0.9)] text-[30rpx] mt-[56rpx] mb-[84rpx]"
      >
        <view :class="tabType === 'audio' ? 'tab-active' : ''" @click="onChangeTabs('audio')">
          讲解音频
        </view>
        <view :class="tabType === 'words' ? 'tab-active' : ''" @click="onChangeTabs('words')">
          讲解词
        </view>
      </view>

      <view v-if="tabType === 'audio'">
        <view class="pos-relative mb-[155rpx]">
          <view
            class="w-[422rpx] h-[422rpx] bg-[#ffffff] opacity-[0.4] rounded-[20rpx] mx-auto"
          ></view>
          <view
            class="w-[454rpx] h-[454rpx] bg-[#ffffff] opacity-[0.4] rounded-[20rpx] sencond-card"
          ></view>
          <view
            class="w-[502rpx] h-[502rpx] bg-[#f7f7f7] rounded-[20rpx] three-card overflow-hidden"
          >
            <image :src="useAudioStore().nowPlayObj?.thumbnail" mode="scaleToFill" />
          </view>
        </view>

        <view class="mb-[20rpx] text-center" @tap="resMapPage">
          <text class="font-bold text-[30rpx] text-[#ffffff]">
            {{ useAudioStore().nowPlayObj?.name }}
          </text>
          <wd-icon name="arrow-right" color="rgba(255,255,255,0.9)" size="30rpx"></wd-icon>
        </view>
      </view>

      <scroll-view
        :scroll-y="true"
        v-if="tabType === 'words'"
        class="mt-[50rpx] color-[#ffffff] text-[30rpx]"
        :style="{
          height: `calc(100vh - ${safeAreaInsets.top + 44 + 25 + 70 + 200}px)`,
        }"
      >
        <view class="px-[32rpx] box-border whitespace-pre-wrap">
          {{ useAudioStore().nowPlayObj?.introVoiceText }}
        </view>
      </scroll-view>
    </view>

    <BackupBgAudio></BackupBgAudio>
  </view>
</template>

<script lang="ts" setup>
import BackupBgAudio from '@/components/explaining-audio/backup-bg-audio.vue'
import { useAudioStore } from '@/store'

// 获取屏幕边界到安全区域距离
const { safeAreaInsets } = uni.getWindowInfo()
const tabType = ref('audio')

const onChangeTabs = (type: string) => {
  tabType.value = type
}

const resMapPage = () => {
  uni.navigateBack()
}

const query = defineProps<{
  name?: string
}>()

onLoad(() => {
  if (query.name === 'words') {
    tabType.value = 'words'
  }
})
</script>

<style lang="scss" scoped>
.tab-active {
  position: relative;
  font-size: 34rpx;
  font-weight: 800;
  color: #ffffff;
  &::after {
    position: absolute;
    bottom: -16rpx;
    left: calc(50% - 19rpx);
    width: 38rpx;
    height: 8rpx;
    content: '';
    background-color: #ffffff;
    border-radius: 4rpx;
  }
}
.sencond-card {
  position: absolute;
  top: 16rpx;
  left: calc(50% - 227rpx);
}
.three-card {
  position: absolute;
  top: 34rpx;
  left: calc(50% - 251rpx);
}
</style>
