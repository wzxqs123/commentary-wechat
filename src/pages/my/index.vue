<!--
 * @Author: Czy
 * @Date: 2024-09-18 13:44:22
 * @FilePath: /commentary-wechat/src/pages/my/index.vue
 *  
-->
<route lang="json5" type="page">
{
  layout: 'tabbar',
  style: {
    navigationStyle: 'custom',
    navigationBarTitleText: '我的',
  },
}
</route>

<template>
  <view class="w-full p-b-[40rpx] bg-custom-gradient">
    <view class="flex pt-[200rpx] items-center" @tap="goLogin">
      <image
        :src="
          profilePhoto ||
          'https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/museum-wechat/avatar.png'
        "
        class="w-[100rpx] h-[100rpx] border-rd-[50%] mx-[15px]"
      ></image>
      <view class="flex justify-between items-center flex-1 pr-[32rpx]">
        <view>
          <view class="flex items-center">
            <view class="font-size-[34rpx] font-bold color-[#1E1E1E]">
              {{ isLogined ? nickname : '点击登录' }}
            </view>
            <view
              v-if="isLogined && membersName"
              class="h-[48rpx] lh-[48rpx] px-[16rpx] ml-[30rpx] bg-[#443520] text-[#fff] text-[22rpx] font-bold rounded-[10rpx]"
            >
              {{ membersName }}
            </view>
          </view>
          <view class="font-size-[22rpx] color-[#666666] mt-[10rpx]" v-if="!isLogined">
            "畅听海量景点讲解~"
          </view>
        </view>

        <wd-icon name="arrow-right" size="22px" v-if="!isLogined"></wd-icon>
      </view>
    </view>
    <view
      v-if="isLogined"
      class="box-border flex justify-between items-center w-[686rpx] h-[120rpx] px-[42rpx] m-t-[60rpx] m-x-[auto] rounded-[20rpx] bg-[#443520]"
      @tap="goMembers"
    >
      <view class="text-[#fff] text-[26rpx]">管界行会员中心</view>
      <view
        class="flex justify-center items-center h-60rpx w-[140rpx] text-[#443520] bg-[#f5dbc1] rounded-[40rpx] text-[24rpx]"
      >
        查看权益
      </view>
    </view>
  </view>

  <view class="px-[32rpx] mt-[20rpx]">
    <view class="flex flex-wrap content-start rounded-[20rpx] bg-white p-[42rpx]">
      <view
        class="flex justify-between items-center w-full h-[100rpx]"
        v-for="(item, index) in commonFunction"
        :key="index"
        @click="handleCommon(item.url)"
      >
        <view class="flex items-center">
          <image :src="item.icon" class="w-[42rpx] h-[42rpx]" mode="aspectFit"></image>
          <text class="font-size-[28rpx] color-[#333333] ml-4">
            {{ item.name }}
          </text>
        </view>
        <wd-icon name="arrow-right" size="20px"></wd-icon>
      </view>
    </view>
  </view>

  <login-toolbar :isLogined="isLogined" />
</template>

<script lang="ts" setup>
// 是否登录
import { GetAppUserInfo } from '@/service/user/user'
import { useUserStore } from '@/store'
import { membersUserInfo } from '@/service/members/members'
import { navigateTo } from '@/utils/navigateTo'
const isLogined = computed(() => useUserStore().isLogined ?? false)
const profilePhoto = ref('') // 头像
const nickname = ref('') // 昵称
const membersName = ref('') // 会员名称

const commonFunction = [
  {
    name: '我的客服',
    icon: 'https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/museum-wechat/service.png',
    url: '/pages-sub/contact-us/index',
  },
  {
    name: '设置',
    icon: 'https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/museum-wechat/set.png',
    url: '/pages/set-up/index',
  },
  {
    name: '关注公众号',
    icon: 'https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/museum-wechat/collect.png',
    url: `/pages/general-web/index?webUrl=${encodeURIComponent('https://mp.weixin.qq.com/s?__biz=MzkyNDcxNTE0Mw==&mid=2247483654&idx=1&sn=edca12b8023d1368efe5b8adf7e836be&chksm=c1d0d0eef6a759f8ab09e57ec2b7648e845e4c4f8ba1a868203ac6438c1d79a0b20482e6c728#rd')}`,
  },
]

const getUserInfoData = () => {
  GetAppUserInfo().then((res) => {
    profilePhoto.value = res.data?.profilePhoto || ''
    nickname.value = res.data?.nickname || ''
    getMembersInfo()
  })
}

const goLogin = () => {
  if (isLogined.value) return uni.navigateTo({ url: '/pages/set-up/index' })
  useUserStore().judgeLogin()
}

const handleCommon = (url: string) => {
  useUserStore().judgeLogin(() => {
    uni.navigateTo({ url })
  })
}
// 获取会员信息
const getMembersInfo = () => {
  membersUserInfo().then((res) => {
    membersName.value = res.data?.members?.name || ''
  })
}
const goMembers = () => {
  navigateTo('/pages-sub/members-center/index', {
    profilePhoto: profilePhoto.value,
    nickname: nickname.value,
  })
}
onShow(() => {
  if (isLogined.value) {
    getUserInfoData()
  }
})
</script>

<style lang="scss" scoped>
.bg-custom-gradient {
  background-image: linear-gradient(180deg, #a8eeff 0%, #d4e4ff 55%, #ffffff 100%);
}
</style>
