<!--
 * @Author: Czy
 * @Date: 2024-10-10 15:45:52
 * @FilePath: /museum-wechat/src/components/music-bar/music-bar.vue
 *  
-->
<template>
  <div class="bar-container ml-10">
    <div class="bar" :class="{ paused: pause }"></div>
    <div class="bar" :class="{ paused: pause }"></div>
    <div class="bar" :class="{ paused: pause }"></div>
  </div>
</template>

<script lang="ts" setup>
//
const props = defineProps<{
  pause: boolean
}>()
</script>

<style lang="scss" scoped>
//
/* 定义波浪动画 */
@keyframes wave-animation {
  0%,
  100% {
    transform: scaleY(1);
  }
  50% {
    transform: scaleY(0.5);
  }
}
/* 条形容器 */
.bar-container {
  display: flex;
  align-items: center;
  justify-content: space-around;
  width: 38rpx;
  height: 52px; /* 根据需要调整高度 */
}
/* 单个条形 */
.bar {
  width: 8rpx; /* 条形宽度 */
  height: 52rpx; /* 条形高度 */
  background-color: #5bb4e8; /* 条形颜色 */
  border-radius: 10rpx;
  animation: wave-animation 2s ease-in-out infinite; /* 应用动画 */
}
/* 为每个条形设置不同的动画延迟，以实现错落有致的波动效果 */
.bar:nth-child(1) {
  animation-delay: 0s;
}

.bar:nth-child(2) {
  animation-delay: 0.2s;
}

.bar:nth-child(3) {
  animation-delay: 0.4s;
}
/* 当条形被暂停时，移除动画 */
.paused {
  animation: none;
}
</style>
