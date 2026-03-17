<!--
 * @Author: Czy
 * @Date: 2024-11-19 14:05:56
 * @FilePath: /commentary-wechat/src/components/members-popup/index.vue
 *  
-->
<template>
  <view
    v-if="isShow"
    class="fixed z-1 top-0 left-0 flex justify-center items-center w-full h-[100vh] bg-[rgba(0,0,0,0.2)]"
    @tap="claimMembers(0)"
  >
    <view class="relative w-[660rpx] h-[880rpx]">
      <image
        src="https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/museum-wechat/member-welfare.png"
        mode="aspectFit"
        class="w-full h-full block"
      />
      <view class="absolute right-[20rpx] top-[20rpx]" @tap.stop="claimMembers(1)">
        <wd-icon name="close-circle" size="26px" color="rgb(247, 162, 97)"></wd-icon>
      </view>
    </view>
  </view>
</template>

<script lang="ts" setup>
import { useUserStore } from '@/store'
import { membersOpenInfo, membersReceive } from '@/service/members/members'

const isLogined = computed(() => useUserStore().isLogined ?? false)
const isShow = ref(false)
const popupOpenNum = ref(0)
const onQuery = () => {
  if (isLogined.value && popupOpenNum.value === 0) {
    popupOpenNum.value += 1
    membersOpenInfo().then((res) => {
      if (res.data?.popUpFlag) {
        isShow.value = true
      }
    })
  }
}
// 领取会员权益
const claimMembers = (closeType: number) => {
  membersReceive().then(() => {
    uni.showToast({
      icon: 'none',
      title: closeType ? `已为您自动领取年度会员 !` : `年度会员领取成功 !`,
    })
    isShow.value = false
  })
}
onShow(() => {
  onQuery()
})
</script>

<style lang="scss" scoped></style>
