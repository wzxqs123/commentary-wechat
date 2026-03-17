<template>
  <view
    class="popup-main relative"
    :style="isOpen ? { height: `${maxHeight}px` } : { height: '500rpx' }"
  >
    <image
      src="https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/museum-wechat/open-icon.png"
      mode="aspectFit"
      class="w-[106rpx] h-[80rpx] absolute top-[-40rpx]"
      @click="openPopop"
      :style="{ transform: isOpen ? 'rotate(180deg)' : '', right: 'calc(50vw - 53rpx)' }"
    />
    <view class="flex flex-col px-[32rpx] py-[32rpx]">
      <view class="flex justify-between items-center my-[24rpx]">
        <view
          class="rounded-full w-[142rpx] h-[60rpx] px-[20rpx] flex py-[8rpx] justify-center flex items-center"
          style="box-shadow: 0rpx 6rpx 20rpx 2rpx rgba(0, 0, 0, 0.1)"
        >
          <view class="bg-[#5BB4E8] w-[10rpx] h-[10rpx] rounded-full"></view>
          <text class="text-[24rpx] mx-10rpx">全部</text>
          <text class="text-[22rpx]">{{ filterVoiceSubList.length ?? '0' }}</text>
        </view>
        <!-- 连续播放 -->
        <view
          class="flex items-center justify-center py-[10rpx] px-[20rpx] bg-white rounded-[40rpx]"
        >
          <wd-switch v-model="useAudioStore().isContinuityPlay" size="32rpx" />
          <text class="ml-[20rpx] text-[24rpx] color-[#666666]">连续播放</text>
        </view>
      </view>

      <view class="w-full my-[12rpx] mt-[-14rpx] ml-[-28rpx]">
        <wd-search
          v-model="searchKeywordModel"
          placeholder="请输入您想收听的讲解点名称关键词"
          custom-class="w-full"
          cancel-txt="搜索"
          @clear="handleSearch"
          @search="handleSearch"
        >
          <template #suffix>
            <view class="pl-[20rpx] pr-[30rpx] font-bold text-sm" @click="handleSearch">搜索</view>
          </template>
        </wd-search>
      </view>

      <view
        class="h-[240rpx] overflow-scroll"
        :style="isOpen ? { height: `${maxHeight - 150}px` } : ''"
      >
        <view
          class="my-[20rpx] mx-1 px-[20rpx] h-[160rpx] box-border py-[20rpx] bg-white flex items-center rounded-[20rpx]"
          v-for="(subItem, idx) in filterVoiceSubList"
          :key="idx"
          :style="{
            boxShadow: '0rpx 0rpx 12rpx 2rpx rgba(0, 0, 0, 0.1)',
            ...(useAudioStore().nowPlayId === subItem?.id ? { border: '1rpx solid #5bb4e8' } : {}),
          }"
        >
          <view @click="handlePlay(subItem)" class="flex-auto flex items-center">
            <view
              class="w-[120rpx] h-[120rpx] rounded-[20rpx] mr-[24rpx] bg-no-repeat bg-cover bg-center pos-relative"
              :style="{ backgroundImage: `url(${subItem?.thumbnail})` }"
            ></view>
            <view class="flex flex-1 flex-col justify-between items-stretch h-[120rpx]">
              <view class="text-[26rpx]">
                {{ subItem?.name }}
              </view>
              <view class="text-[#999999] text-[20rpx] flex items-center">
                <!-- <view
                  class="rounded-[8rpx] mr-[12rpx] w-[64rpx] h-[34rpx] flex items-center justify-center bg-[rgba(255,127,54,0.1)] text-[#FF7F36] text-[20rpx]"
                  v-if="subItem?.canTryListen"
                >
                  试听
                </view> -->
                <wd-icon name="time-filled" size="28rpx" custom-class="mr-[4rpx]"></wd-icon>
                {{ getFormateTime(subItem?.voiceSeconds) }}
              </view>
            </view>
          </view>
          <view class="w-[1/5] flex items-center">
            <view @click="handlePlay(subItem)">
              <music-bar
                v-if="useAudioStore().nowPlayId === subItem?.id"
                :pause="!useAudioStore().isPlaying"
              />
            </view>
            <image
              src="https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/museum-wechat/right.png"
              mode="aspectFit"
              class="w-[32rpx] h-[32rpx] ml-2"
              @click="handleGoVoice(subItem)"
            />
          </view>
        </view>
      </view>
    </view>
  </view>
</template>

<script lang="ts" setup>
import dayjs from 'dayjs'
import duration from 'dayjs/plugin/duration'
import { SubScenicItem, getSubScenicDetail } from '@/service/voice-scenic/index'
import { SubDetailRes } from '@/service/voice-scenic/index.d'
import { useAudioStore } from '@/store'

declare let webUni: any

dayjs.extend(duration)

const emit = defineEmits(['changeVoiceSrc', 'goVoice'])

const handleGoVoice = (subItem: Partial<SubDetailRes>) => {
  const { id } = subItem
  if (subItem.isParent) {
    emit('goVoice', subItem)
  } else {
    getSubScenicDetail({ id }).then((res) => {
      emit('goVoice', res.data)
    })
  }
}

const isOpen = ref(false)
const maxHeight = ref(0)
const autoChecked = ref(false)

onMounted(() => {
  const windowHeight = uni.getSystemInfoSync().windowHeight
  maxHeight.value = Math.round(0.8 * windowHeight)
})
const openPopop = () => {
  isOpen.value = !isOpen.value
}

const searchKeywordModel = ref('') // 搜索框v-model
const searchKeyword = ref('') // 搜索关键词
const filterVoiceSubList = computed(() => {
  const dataList = useAudioStore().isNowPlayingScenic
    ? useAudioStore().voiceSubList
    : useAudioStore().currentVoiceSubList

  if (!searchKeyword.value) {
    return dataList
  }
  return dataList.filter((item) => {
    return item.name.includes(searchKeyword.value)
  })
})
// 秒转换为00:00
const getFormateTime = (time) => {
  const ms = time * 1000 // 1485000毫秒
  // 使用 dayjs 创建一个时间对象
  const duration = dayjs.duration(ms, 'milliseconds')
  const formatTime = duration.format('mm:ss')
  return formatTime
}

// 点击播放
const handlePlay = (voiceItem: SubScenicItem) => {
  const { id } = voiceItem
  if (voiceItem.isParent) {
    emit('changeVoiceSrc', voiceItem)
  } else {
    getSubScenicDetail({ id }).then((res) => {
      emit('changeVoiceSrc', res.data)
    })
  }
}

const handleSearch = () => {
  searchKeyword.value = searchKeywordModel.value
}

defineExpose({
  openPopop,
  handlePlay,
})
</script>
<style lang="scss" scoped>
#container {
  width: 100%;
  height: 100vh;
  padding: 0px;
  margin: 0px;
}
#info {
  position: absolute;
  top: 20px;
  left: 20px;
  width: 270px;
  padding: 10px;
  font-size: 14px;
  background: #fff;
  border-radius: 3px;
}

.jh-main {
  position: absolute;
  top: 20px;
  left: 40px;
  width: 560rpx;
  height: 82rpx;
  font-size: 26rpx;
  color: #5bb4e8;
  background: #eff9ff;
  border-radius: 16rpx;
  .jh-btn {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 136rpx;
    height: 50rpx;
    margin-left: 20rpx;
    color: #fff;
    background: linear-gradient(129deg, #a3f4fe 0%, #5bb4e8 100%);
    border-radius: 26rpx 26rpx 26rpx 26rpx;
  }
}

.buy-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 136rpx;
  height: 50rpx;
  font-size: 24rpx;
  color: #ffb657;
  background: #4c3918;
  border-radius: 26rpx 26rpx 26rpx 26rpx;
}
.popup-main {
  position: fixed;
  bottom: 0rpx;
  left: 0;
  width: 100vw;
  height: 0;
  background: #fff;
  border-radius: 40rpx 40rpx 0rpx 0rpx;
}
.marker {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  .marker-icon {
    width: 28rpx !important;
    height: 34rpx !important;
  }
  .marker-box {
    padding: 4rpx 8rpx;
    background-color: red;
    border: 2rpx solid black;
  }
}
</style>
