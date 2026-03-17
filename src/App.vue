<!--
 * @Author: Czy
 * @Date: 2024-09-18 13:44:22
 * @FilePath: /museum-wechat/src/App.vue
 *  
-->
<script setup lang="ts">
import { onLaunch, onShow, onHide } from '@dcloudio/uni-app'
import { useAudioStore } from '@/store'

onLaunch(() => {
  console.log('App Launch')
})
onShow(() => {
  console.log('App Show')

  if (!uni.getBackgroundAudioManager().playbackRate) {
    uni.getBackgroundAudioManager().stop()
  } else {
    useAudioStore().changeSpeed(uni.getBackgroundAudioManager().playbackRate)
  }
})
onHide(() => {
  console.log('App Hide')
})
</script>

<style lang="scss">
/* stylelint-disable selector-type-no-unknown */
button::after {
  border: none;
}
page {
  font-family: 'Source Han Sans SC-Medium', sans-serif;
  font-size: 30rpx;
  color: #333333; /* 直接设置字体颜色 */
  background-color: #f7f7f7;
}

swiper,
scroll-view {
  flex: 1;
  height: 100%;
  overflow: hidden;
}

image {
  width: 100%;
  height: 100%;
  vertical-align: middle;
}

// 单行省略，优先使用 unocss: text-ellipsis
.ellipsis {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

// 两行省略
.ellipsis-2 {
  display: -webkit-box;
  overflow: hidden;
  text-overflow: ellipsis;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
}

// 三行省略
.ellipsis-3 {
  display: -webkit-box;
  overflow: hidden;
  text-overflow: ellipsis;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
}

.ellipsis-4 {
  display: -webkit-box !important;
  overflow: hidden !important;
  text-overflow: ellipsis !important;
  -webkit-line-clamp: 4 !important;
  -webkit-box-orient: vertical !important;
}

.no-scrollbar::-webkit-scrollbar {
  display: none; /* 对于Chrome, Safari和Opera */
}

.no-scrollbar {
  -ms-overflow-style: none; /* 对于IE和Edge */
  scrollbar-width: none; /* 对于Firefox */
}
</style>
