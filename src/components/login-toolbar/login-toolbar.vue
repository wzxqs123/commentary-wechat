<!--
 * @Author: Czy
 * @Date: 2024-09-04 16:56:27
 * @FilePath: /crowdsource-wechat/src/components/login-toolbar/login-toolbar.vue
 *  
-->
<template>
  <view
    class="fixed w-full px-[25rpx] box-border"
    v-if="!isLogined"
    :style="{ bottom: `calc(env(safe-area-inset-bottom) + 50px)` }"
  >
    <view
      class="px-[25rpx] bg-black bg-opacity-40 w-full box-border h-[100rpx] flex justify-between items-center rounded-[10rpx]"
    >
      <text class="color-[#fff] font-size-[30rpx]">登录后解锁优质的深度讲解内容</text>
      <view class="w-[140rpx]">
        <wd-button size="small" @click="goLogin" custom-class="!bg-[#5BB4E8]">立即登录</wd-button>
      </view>
    </view>
  </view>
</template>

<script lang="ts" setup>
const props = defineProps({
  isLogined: {
    type: Boolean,
    default: false,
  },
})

const goLogin = () => {
  uni.navigateTo({ url: '/pages/login/index' })
}
</script>

<style lang="scss" scoped></style>
