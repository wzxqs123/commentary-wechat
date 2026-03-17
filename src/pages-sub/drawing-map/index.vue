<route lang="json5" type="page">
{
  layout: 'default',
  style: {
    navigationBarTitleText: '',
  },
}
</route>

<template>
  <view class="">
    <web-view
      :src="query.webUrl"
      v-if="query.webUrl"
      @message="onMessage"
      @onPostMessage="handlePostMessage"
      @load="handleLoad"
    ></web-view>
    <view class="mt-2" v-else>暂无内容</view>
  </view>
</template>

<script lang="ts" setup>
//
import { useUserStore } from '@/store'

const userStore = useUserStore()

const query = withDefaults(
  defineProps<{
    webUrl?: string
  }>(),
  {
    webUrl: `https://drawing-map.hitrips.cn/#/?token=${useUserStore()?.userInfo?.token}&skuId=1836689103647735912`,
  },
)
onMounted(() => {
  console.log(query.webUrl)
})

const onMessage = (params) => {
  console.log('sssssss')

  console.log('返回的', params)
}
const handlePostMessage = (params) => {
  console.log('handlePostMessage', params)
}
const handleLoad = (params) => {
  // console.log('handleLoad', params)
}

const autoRef = ref()
onShow(() => {
  // autoRef.value = uni.getBackgroundAudioManager()
  // // autoRef.value = null
  // autoRef.value.destory()
  // autoRef.value = null
  // alert(autoRef.value)
  // console.log('销毁', autoRef.value)
})

onShareAppMessage((res) => {
  // 此处的distSource为分享者的部分信息，需要传递给其他人
  return {
    title: '嗨行导游',
    // imageUrl: 'https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/crowdsource-wechat/logo.png',
    path: 'pages/index/index',
  }
})
</script>

<style lang="scss" scoped>
//
</style>
