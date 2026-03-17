<route lang="json5" type="page">
{
  layout: 'default',
  style: {
    navigationBarTitleText: '会员中心',
  },
}
</route>

<template>
  <view class="min-h-[100vh] bg-[#fff]">
    <view class="box-border h-[360rpx] pt-[150rpx] px-[40rpx] bg-[#1f222a]">
      <view
        class="relative h-[210rpx] box-border px-[40rpx] pt-[40rpx] bg-[#faf4d1] rounded-[30rpx]"
      >
        <view class="flex">
          <image
            :src="
              query.profilePhoto ||
              'https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/museum-wechat/avatar.png'
            "
            class="w-[100rpx] h-[100rpx] border-rd-[50%] mr-[15px]"
          ></image>
          <view class="flex flex-col">
            <view class="p-t-[5rpx] m-b-[10rpx] font-bold text-[34rpx] text-[#372305]">
              {{ query.nickname || '-' }}
            </view>
            <view class="text-[#593b07] text-[26rpx]">
              {{
                `会员到期：${membersInfo.userMembers?.expirationTime ? dayjs(membersInfo.userMembers?.expirationTime).format('YYYY-MM-DD') : '-'}`
              }}
            </view>
          </view>
        </view>
        <!-- 已开通标签 -->
        <view
          class="absolute top-0 right-0 h-[54rpx] lh-[54rpx] px-[20rpx] text-[24rpx] text-[#fff] bg-[#443520] rounded-tr-[20rpx] rounded-bl-[20rpx]"
        >
          已开通
        </view>
      </view>
    </view>
    <view class="relative z-2 pt-[50rpx] px-[40rpx] m-t-[-30rpx] bg-[#fff] rounded-t-[30rpx]">
      <view class="mb-[30rpx] font-bold text-[36rpx]">当前会员套餐</view>
      <view
        class="flex flex-col justify-center items-center box-border w-[260rpx] h-[260rpx] mb-[40rpx] border border-solid border-[#d7d7d7] rounded-[20rpx] bg-[#f7f9fc]"
      >
        <view class="text-[32rpx] text-[#333333] font-bold">{{ membersInfo.members?.name }}</view>
        <view class="flex items-baseline">
          <view class="text-[26rpx] text-[#d6a259]">￥</view>
          <view class="mt-[10rpx] text-[46rpx] font-bold text-[#d6a259]">
            {{ membersInfo.members?.rmbPrice.toFixed(2) }}
          </view>
        </view>
        <view
          v-if="membersInfo.members?.perRmbPrice"
          class="mt-[40rpx] text-[#7f7f7f] text-[24rpx]"
        >
          {{ `每天仅需${membersInfo.members?.perRmbPrice.toFixed(2)}元` }}
        </view>
      </view>
      <view class="mb-[30rpx] font-bold text-[36rpx]">会员特权</view>
      <view class="flex flex-wrap justify-between pb-[env(safe-area-inset-bottom)]">
        <view
          v-for="(benefitsItem, benefitsIndex) in membersInfo.members?.benefits"
          :key="'benefits' + benefitsIndex"
          class="flex flex-col items-center box-border w-[320rpx] h-[310rpx] px-[20rpx] pt-[28rpx] mb-[30rpx] rounded-[20rpx] border border-solid border-[#d7d7d7]"
        >
          <image :src="benefitsItem.image" class="w-[80rpx] h-[80rpx] mb-[10px]"></image>
          <view class="mb-[20rpx] text-[26rpx] text-[rgb(85,85,85)] font-bold text-ellipsis">
            {{ benefitsItem.name }}
          </view>
          <view class="lh-[36rpx] text-[24rpx] text-[rgb(127,127,127)] text-center ellipsis-3">
            {{ benefitsItem.content }}
          </view>
        </view>
      </view>
    </view>
  </view>
</template>

<script lang="ts" setup>
import { membersUserInfo } from '@/service/members/members'
import { UserAndMembersDTO } from '@/service/members/members.d'
import dayjs from 'dayjs'

const membersInfo = ref<Partial<UserAndMembersDTO>>({})

// 获取会员信息
const getMembersInfo = () => {
  membersUserInfo().then((res) => {
    membersInfo.value = res.data
  })
}

onShow(() => {
  getMembersInfo()
})
const query = defineProps<{
  profilePhoto: string
  nickname: string
}>()
</script>

<style lang="scss" scoped>
//
</style>
