<template>
  <view class="audio_container">
    <view class="flex items-center">
      <image
        @tap="handleFastRewind"
        src="https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/museum-wechat/get-back.svg"
        class="w-[40rpx] h-[40rpx]"
      ></image>
      <view class="flex-[1] flex-shrink-0 pos-relative">
        <slider
          backgroundColor="#7C7C7C"
          activeColor="#FFFFFF"
          @change="handleSliderChange"
          :value="useAudioStore().sliderIndex"
          :max="maxSliderIndex"
          block-color="#FFFFFF"
          :block-size="16"
        />
        <view
          class="color-[rgba(255,255,255,0.9)] text-[20rpx] flex justify-between items-center px-[32rpx] pos-absolute bottom-[-7rpx] left-0 right-0"
        >
          <text>
            {{ useAudioStore().currentTimeText }}
          </text>
          <text>
            {{ totalTimeText }}
          </text>
        </view>
      </view>
      <image
        @tap="handleFastForward"
        src="https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/museum-wechat/fast-forward.svg"
        class="w-[40rpx] h-[40rpx]"
      ></image>
    </view>

    <view class="flex items-center justify-between mt-[40rpx] px-[24rpx]">
      <image
        @tap="handleChangeSpeed"
        src="https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/museum-wechat/triple-speed.svg"
        class="pos-relative"
        style="width: 56rpx; height: 48rpx"
      >
        <text class="speed-text">{{ playSpeed.toFixed(1) }}</text>
      </image>
      <image
        src="https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/museum-wechat/previous.svg"
        style="width: 48rpx; height: 48rpx"
        @click="handleChangePreviousOrNext('previous')"
      ></image>
      <image
        @tap="handleChangeAudioState"
        v-show="!useAudioStore().isPlaying"
        src="https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/museum-wechat/play-audio.svg"
        style="width: 100rpx; height: 100rpx"
      ></image>
      <image
        @tap="handleChangeAudioState"
        v-show="useAudioStore().isPlaying"
        src="https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/museum-wechat/audio-pause.svg"
        style="width: 100rpx; height: 100rpx"
      ></image>
      <image
        src="https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/museum-wechat/next.svg"
        style="width: 48rpx; height: 48rpx"
        @click="handleChangePreviousOrNext('next')"
      ></image>

      <image
        src="https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/museum-wechat/play-list.svg"
        style="width: 48rpx; height: 48rpx"
        @click="handleOpenAudioPopup"
      ></image>
    </view>
  </view>

  <AudioListPopup ref="audioPopup" @changeVoiceSrc="changeVoiceSrc"></AudioListPopup>
</template>

<script setup lang="ts">
import dayjs from 'dayjs'
import duration from 'dayjs/plugin/duration'
import { ScenicDetailRes } from '@/service/voice-scenic/index.d'
import AudioListPopup from '@/components/audio-list-popup/audio-list-popup.vue'
import { useAudioStore } from '@/store'
dayjs.extend(duration)

const audioPopup = ref()
const totalTimeText = ref('00:00') // 视频总长度文字
const maxSliderIndex = ref(100) // 滑块最大值
const speedValue = ref([0.5, 0.75, 1, 1.25, 1.5, 2])
const speedValueIndex = ref(2) // 倍速播放速度
const playSpeed = computed(() => {
  return useAudioStore().speed
})

// 音频播放事件处理函数 (持续触发) - 获取当前播放时长
const onTimeUpdate = (currentTime) => {
  useAudioStore().currentTimeText = getFormateTime(currentTime)
  useAudioStore().sliderIndex = Number(parseFloat(currentTime).toFixed(2))

  // 如果已经播放到结尾,回到音频开始
  if (useAudioStore().sliderIndex >= maxSliderIndex.value) {
    useAudioStore().sliderIndex = 0
    changePlayProgress(0)
    useAudioStore().bgAudioManager.pause()
    if (useAudioStore().isContinuityPlay) {
      // 当前播放的音频在音频列表的下标
      const index = useAudioStore().voiceSubList.findIndex(
        (item) => item.id === useAudioStore().nowPlayId,
      )
      // 判断是否为最后一条音频
      if (index < useAudioStore().voiceSubList.length - 1) {
        // 继续播放下一条音频
        handleChangePreviousOrNext('next')
      }
    }
  }
}

// 点击变更播放状态
const handleChangeAudioState = () => {
  if (useAudioStore().isPlaying) {
    useAudioStore().bgAudioManager.pause()
  } else {
    useAudioStore().bgAudioManager.play()
  }
}

// 变更滑块位置
const handleSliderChange = (e) => {
  changePlayProgress(e.detail ? e.detail.value : e)
}
// 更改播放倍速
const handleChangeSpeed = () => {
  // 获取播放倍速列表长度
  const speedCount = speedValue.value.length
  // 如果当前是最大倍速，从-1开始
  if (speedValueIndex.value === speedCount - 1) {
    speedValueIndex.value = -1
  }
  // 最新倍速序号
  speedValueIndex.value += 1
  // 变更播放倍速
  useAudioStore().changeSpeed(speedValue.value[speedValueIndex.value])
}

// 快退15秒
const handleFastRewind = () => {
  if (useAudioStore().IsReadyPlay) {
    const value = parseInt(String(useAudioStore().sliderIndex)) - 15
    changePlayProgress(value >= 0 ? value : 0)
  }
}
// 快进15秒
const handleFastForward = () => {
  if (useAudioStore().IsReadyPlay) {
    const value = parseInt(String(useAudioStore().sliderIndex)) + 15
    changePlayProgress(value <= maxSliderIndex.value ? value : maxSliderIndex.value)
  }
}

// 更改播放进度
const changePlayProgress = (value) => {
  useAudioStore().bgAudioManager.seek(value)
  useAudioStore().sliderIndex = value
  useAudioStore().currentTimeText = getFormateTime(value)
}
// 秒转换为00:00:00
const getFormateTime = (time) => {
  const ms = time * 1000 // 1485000毫秒
  // 使用 dayjs 创建一个时间对象
  const duration = dayjs.duration(ms, 'milliseconds')
  const formatTime = duration.format('mm:ss')
  return formatTime
}

onShow(() => {
  speedValueIndex.value = speedValue.value.findIndex((item) => item === useAudioStore().speed)
  totalTimeText.value = getFormateTime(useAudioStore().nowPlayObj.voiceSeconds)
  maxSliderIndex.value = Number(
    parseFloat(String(useAudioStore().nowPlayObj.voiceSeconds)).toFixed(2),
  )

  useAudioStore().bgAudioManager.onTimeUpdate((e) => {
    onTimeUpdate(e)
  })
})

// 打开音频弹窗
const handleOpenAudioPopup = () => {
  audioPopup.value.openPopop()
}

// 子列表切换音频
const changeVoiceSrc = (voiceItem: Partial<ScenicDetailRes>) => {
  useAudioStore().bgAudioManager.pause()
  // 播放时长和最大进度条
  totalTimeText.value = getFormateTime(voiceItem.voiceSeconds)
  maxSliderIndex.value = Number(parseFloat(String(voiceItem.voiceSeconds)).toFixed(2))
  changePlayProgress(0)

  useAudioStore().nowPlayObj = voiceItem
  useAudioStore().createAudioManager()
}

// 上一首或者下一首
const handleChangePreviousOrNext = (type) => {
  const previous = type === 'previous'
  const next = type === 'next'
  // 过滤锁定的列表
  const index = useAudioStore().voiceSubList.findIndex(
    (item) => item.id === useAudioStore().nowPlayId,
  )

  if (index === 0 && previous) {
    uni.showToast({
      icon: 'none',
      title: '已经是第一个',
    })
    return
  }
  if (index === useAudioStore().voiceSubList.length - 1 && next) {
    uni.showToast({
      icon: 'none',
      title: '已经是最后一个',
    })
    return
  }

  const switchIndex = next ? index + 1 : index - 1
  audioPopup.value.handlePlay(useAudioStore().voiceSubList[switchIndex])
}
</script>

<style lang="scss" scoped>
.audio_container {
  padding: 32rpx 32rpx 0;
  padding-bottom: 90rpx;
}
.speed-text {
  position: absolute;
  top: -4rpx;
  right: 0;
  left: 33rpx;
  font-size: 16rpx;
  font-weight: 600;
  color: #ffffff;
}
</style>
