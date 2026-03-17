<!-- 使用 type="home" 属性设置首页，其他页面不需要设置，默认为page；推荐使用json5，更强大，且允许注释 -->
<route lang="json5" type="home">
{
  layout: 'tabbar',
  style: {
    navigationStyle: 'custom',
    navigationBarTitleText: '首页',
  },
}
</route>
<template>
  <z-paging ref="paging" v-model="dataList" @query="queryList" safe-area-inset-bottom>
    <!-- z-paging默认铺满全屏，此时页面所有view都应放在z-paging标签内，否则会被盖住 -->
    <!-- 需要固定在页面顶部的view请通过slot="top"插入，包括自定义的导航栏 -->
    <template #top>
      <wd-navbar
        safeAreaInsetTop
        custom-class="custom-navbar pb-[34rpx]"
        custom-style="height:auto"
      >
        <template #title>
          <view class="overflow-hidden px-4 main-bg">
            <view class="flex items-center">
              <image
                src="https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/museum-wechat/logo-head2.png"
                mode="aspectFit"
                class="w-[169rpx] h-[58rpx]"
              />
            </view>
          </view>
        </template>
      </wd-navbar>
      <view class="bg-[#fff] py-[32rpx]">
        <view
          class="rounded-full h-[76rpx] mx-[32rpx] w-auto bg-[#F7F7F7] flex items-center pr-[40rpx]"
        >
          <view
            class="flex items-center text-[26rpx] h-[76rpx] pl-[40rpx]"
            @click="changeDestination"
          >
            {{ useSearchStore().cityInfo.cityName }}
            <wd-icon name="arrow-down" color="#333" size="22px" custom-class="ml-12rpx"></wd-icon>
          </view>
          <view class="w-[1rpx] h-36rpx bg-[#E3E5EB] mx-[20rpx]"></view>
          <view @click="goSearch" class="flex flex-auto items-center justify-start h-[76rpx]">
            <view class="search-box px-[32rpx] ml-[26rpx]">
              <wd-icon name="search" color="#ACACAC" size="32rpx"></wd-icon>

              <text class="color-[#99A89D] text-[22rpx] ml-[16rpx] font-500">
                {{ searchKey || '城市/景点/关键字' }}
              </text>
            </view>
          </view>
        </view>
      </view>
    </template>
    <view class="py-[32rpx]">
      <ProductItem
        v-for="productInfo in dataList"
        :key="productInfo.id"
        :productInfo="productInfo"
      ></ProductItem>
    </view>

    <template #empty>
      <view class="text-center">
        <image
          src="https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/museum-wechat/empty.png"
          mode="scaleToFill"
          class="w-[230rpx] h-[190rpx]"
        />
        <view class="text-[28rpx] text-[#999999] font-normal text-center mt-[24rpx]">暂无数据</view>
      </view>
    </template>
    <login-toolbar :isLogined="isLogined" />
    <MembersPopup></MembersPopup>
  </z-paging>
</template>

<script lang="ts" setup>
import { tabbarStore } from '@/components/fg-tabbar/tabbar'
import { useSearchStore, useUserStore, useSysStore } from '@/store'
import { GetScenicVoicePage } from '@/service/home/home'
import { ScenicVoicePageRes } from '@/service/home/home.d'
import { navigateTo } from '@/utils/navigateTo'
import ProductItem from '@/components/product-item/product-item.vue'
import MembersPopup from '@/components/members-popup/index.vue'

const isLogined = computed(() => useUserStore().isLogined ?? false)
const paging = ref(null)
const dataList = ref<ScenicVoicePageRes[]>([])
const searchKey = ref<string>('')

const goSearch = () => {
  navigateTo('/pages-sub/search-keywords/index')
}

// 修改目的地
const changeDestination = () => {
  navigateTo('/pages-sub/location-select/index')
}

// 测试 uni API 自动引入
onShow((e) => {
  tabbarStore.curIdx !== 0 && tabbarStore.setCurIdx(0)
  uni.removeStorageSync('keyword')

  if (useSearchStore().searchKeyword) {
    searchKey.value = useSearchStore().searchKeyword
    paging.value.reload()
  }
})

onMounted(() => {
  useSysStore().fetchUserLocation()
})

onShareAppMessage((res) => {
  // 此处的distSource为分享者的部分信息，需要传递给其他人
  return {
    title: '嗨行导游',
    // imageUrl: 'https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/crowdsource-wechat/logo.png',
    path: 'pages/index/index',
  }
})

watch(
  () => useSearchStore().cityInfo.cityId,
  () => {
    searchKey.value = ''
    useSearchStore().searchKeyword = ''
    paging.value.reload()
  },
)

const getData = (params) => {
  GetScenicVoicePage(params)
    .then((res) => {
      // 将请求结果通过complete传给z-paging处理，同时也代表请求结束，这一行必须调用
      if (res.rows?.length > 0) {
        paging.value.complete(res.rows)
      } else {
      }
    })
    .catch(() => {
      // 如果请求失败写paging.value.complete(false);
      // 注意，每次都需要在catch中写这句话很麻烦，z-paging提供了方案可以全局统一处理
      // 在底层的网络请求抛出异常时，写uni.$emit('z-paging-error-emit');即可
      paging.value.complete(false)
      uni.$emit('z-paging-error-emit')
    })
}

// @query所绑定的方法不要自己调用！！需要刷新列表数据时，只需要调用paging.value.reload()即可
const queryList = async (pageNum, pageSize) => {
  try {
    const res1 = await GetScenicVoicePage({
      pageNum,
      pageSize,
      cityId: useSearchStore()?.cityInfo?.cityId ?? null,
      name: searchKey.value,
      sourcePlatformCode: 'LVJIGUIDE',
    })

    // 将请求结果通过complete传给z-paging处理，同时也代表请求结束，这一行必须调用
    if (res1.rows?.length > 0) {
      paging.value.complete(res1.rows)
    } else {
      const res2 = await GetScenicVoicePage({
        pageNum,
        pageSize,
        countryId: useSearchStore()?.cityInfo?.countryId ?? null,
        name: searchKey.value,
        sourcePlatformCode: 'LVJIGUIDE',
      })

      if (res2.rows?.length > 0) {
        paging.value.complete(res2.rows)
      } else {
        const res3 = await GetScenicVoicePage({
          pageNum,
          pageSize,
          countryId: useSearchStore()?.cityInfo?.countryId ?? null,
          sourcePlatformCode: 'LVJIGUIDE',
        })
        paging.value.complete(res3.rows || [])
      }
    }
  } catch (error) {
    // 如果请求失败写paging.value.complete(false);
    // 注意，每次都需要在catch中写这句话很麻烦，z-paging提供了方案可以全局统一处理
    // 在底层的网络请求抛出异常时，写uni.$emit('z-paging-error-emit');即可
    paging.value.complete(false)
    uni.$emit('z-paging-error-emit')
  }
}
</script>

<style lang="scss" scoped>
.main-bg {
  .search-box {
    box-sizing: border-box;
    display: flex;
    align-items: center;
    justify-content: start;
  }
}
:deep(.custom-navbar) {
  box-sizing: border-box;
  background: linear-gradient(135deg, #87fff7 0%, #a8c7ff 81%, #ef8fc6 100%);
  .wd-navbar__title {
    max-width: 100%;
  }
}
</style>
