<route lang="json5" type="page">
{
  style: { navigationBarTitleText: '搜索' },
}
</route>

<template>
  <view class="w-full h-[100vh] bg-[#ffffff]">
    <z-paging ref="paging" safe-area-inset-bottom>
      <template #top>
        <wd-search
          v-model="searchKeyword"
          placeholder="城市/景点/关键字"
          custom-class="!px-[32rpx] !pt-[32rpx] !pb-[20rpx] pos-sticky top-0"
          cancel-txt="搜索"
          @change="onSearch"
        >
          <template #suffix>
            <view
              class="ml-[24rpx] px-[24rpx] h-[64rpx] lh-[64rpx] font-500 text-[28rpx] rounded-[36rpx] bg-[#5BB4E8] text-[#ffffff]"
              @click="handleSearch"
            >
              搜索
            </view>
          </template>
        </wd-search>
      </template>

      <view v-if="searchKeywordList?.length > 0 && !searchLoading && !isInitPage">
        <view class="flex justify-between items-center px-[32rpx] mb-[28rpx]">
          <text class="font-bold text-[#333333] text-[26rpx]">历史搜索</text>
          <image
            @click="handleRemoveHistory"
            class="w-[36rpx] h-[36rpx]"
            src="https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/museum-wechat/trash-can.svg"
            mode="scaleToFill"
          />
        </view>
        <view class="flex flex-wrap px-[32rpx] gap-x-[16rpx] gap-y-[16rpx]">
          <view
            v-for="(item, index) in searchKeywordList"
            :key="index"
            class="bg-[#f7f7f7] color-[#666666] text-[24rpx] line-height-[70rpx] px-[24rpx] rounded-[34rpx]"
            @click="
              () => {
                searchFun(item)
              }
            "
          >
            {{ item }}
          </view>
        </view>
      </view>

      <view class="text-center pt-[48rpx]" v-if="searchLoading">
        <wd-loading />
        <view class="text-[#999999] text-[24rpx] mt-[20rpx]">加载中...</view>
      </view>

      <view
        class="pt-[180rpx] text-center"
        v-if="searchResult.length === 0 && !searchLoading && isInitPage"
      >
        <image
          src="https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/museum-wechat/search-empty.svg"
          mode="scaleToFill"
          class="w-[230rpx] h-[190rpx]"
        />
        <view class="text-[28rpx] text-[#999999] font-normal text-center mt-[24rpx]">
          未查询到相关数据
        </view>
      </view>

      <view>
        <wd-cell-group border>
          <wd-cell
            clickable
            v-for="searchItem in searchResult"
            :key="searchItem.id"
            @click="goDetail(searchItem.id)"
          >
            <template #icon>
              <image
                src="https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/museum-wechat/search-ticket.png"
                class="w-[34rpx] h-[34rpx] mt-[6rpx] mr-[16rpx]"
                mode="scaleToFill"
              />
            </template>
            <template #title>
              <view class="text-[#5BB4E8] text-[26rpx]">{{ searchItem?.name }}</view>
            </template>
            <template #label>
              <view>
                <text class="text-[#999999] text-[22rpx]">{{ searchItem?.cityName }}</text>
              </view>
            </template>
            <template>
              <view class="text-[#999999] text-[22rpx]">免费</view>
            </template>
          </wd-cell>
        </wd-cell-group>
      </view>
    </z-paging>
  </view>
</template>

<script lang="ts" setup>
import { useMessage } from 'wot-design-uni'
import { SEARCH_KEYWORD_LIST } from '@/utils/common'
import { GetScenicVoicePage } from '@/service/home/home'
import { ScenicVoicePageRes } from '@/service/home/home.d'
import { GetInCountryList } from '@/service/platform-city'
import { useSearchStore, useUserStore } from '@/store'
import { useDebounce } from '@/utils/index'
import { navigateTo } from '@/utils/navigateTo'

const isLogined = computed(() => useUserStore().isLogined ?? false)

const message = useMessage()
const searchKeyword = ref('') // 搜索框v-model
const searchKeywordList = ref([])

const searchLoading = ref(false) // 搜索loading
const searchResult = ref<ScenicVoicePageRes[]>([]) // 搜索结果
const isInitPage = ref(false) // 是否初始化页面

onShow(() => {
  searchKeywordList.value = uni.getStorageSync(SEARCH_KEYWORD_LIST) ?? []
})

const handleSearch = (e) => {
  const trimKeyword = searchKeyword.value && searchKeyword.value.trim()
  if (!isInitPage.value) {
    isInitPage.value = true
  }
  GetInCountryList({
    platformCode: 'LVJIGUIDE',
    countryId: useSearchStore().cityInfo.countryId,
    cityName: trimKeyword,
  }).then((res) => {
    if (trimKeyword) {
      saveHistoryKeyword()
    }

    if (res.rows?.length > 0) {
      const currentCity = res.rows[0].list[0]
      const newItem = {
        cityId: currentCity.cityId,
        cityName: currentCity.cityName,
        address: currentCity.cityName,
        countryId: currentCity.countryId,
      }
      useSearchStore().cityInfo = newItem
      useSearchStore().updateHistory(newItem)
      uni.switchTab({ url: '/pages/index/index' })
    } else {
      useSearchStore().searchKeyword = trimKeyword
      uni.switchTab({ url: '/pages/index/index' })
    }
  })
}
// 节流搜索
const onSearch = useDebounce((e) => {
  searchResult.value = []
  if (!e.value) {
    return
  }
  searchFun()
}, 1000)

const searchFun = async (params?: string) => {
  searchLoading.value = true
  if (!isInitPage.value) {
    isInitPage.value = true
  }
  if (params) {
    searchKeyword.value = params
  }

  const queryText = params ?? searchKeyword.value
  const trimKeyword = queryText && queryText.trim()

  const { rows = [] } = await GetScenicVoicePage({
    cityId: useSearchStore()?.cityInfo?.cityId ?? null,
    pageNum: 1,
    pageSize: 20,
    name: trimKeyword,
    sourcePlatformCode: 'LVJIGUIDE',
  })

  if (trimKeyword) {
    saveHistoryKeyword()
  }

  if (rows.length > 0) {
    searchResult.value = rows
    searchLoading.value = false
  } else {
    const res = await GetScenicVoicePage({
      countryId: useSearchStore()?.cityInfo?.countryId ?? null,
      pageNum: 1,
      pageSize: 20,
      name: trimKeyword,
      sourcePlatformCode: 'LVJIGUIDE',
    })
    searchResult.value = res.rows || []
    searchLoading.value = false
  }
}

/**
 * 保存历史搜索记录
 */
function saveHistoryKeyword() {
  let curKeywordList = uni.getStorageSync(SEARCH_KEYWORD_LIST) || []
  const findKeywordIndex = Array.from(curKeywordList).findIndex(
    (item) => item === searchKeyword.value.trim(),
  )
  if (findKeywordIndex !== -1) {
    // 删除原有的记录
    curKeywordList.splice(findKeywordIndex, 1)
  }
  // 添加到第一个
  curKeywordList.unshift(searchKeyword.value.trim())
  curKeywordList = curKeywordList.slice(0, 10)
  console.log('保存的', curKeywordList)

  uni.setStorageSync(SEARCH_KEYWORD_LIST, curKeywordList)
}

const handleRemoveHistory = () => {
  message
    .confirm({
      msg: '确定清除历史记录？',
      title: '提示',
    })
    .then(() => {
      uni.removeStorageSync(SEARCH_KEYWORD_LIST)
      searchKeywordList.value = []
    })
}

const goDetail = (id: string) => {
  if (!isLogined.value) {
    uni.navigateTo({ url: '/pages/login/index' })
    return
  }
  navigateTo('/pages-sub/map/index', { id })
}
</script>

<style lang="scss" scoped>
.show-divider {
  position: relative;
  display: inline-block;
  padding-right: 16rpx;
  margin-right: 16rpx;
  font-size: 24rpx;
  color: #999999;
  &::after {
    position: absolute;
    top: 27%;
    right: 0;
    width: 1px;
    height: 46%;
    content: '';
    background: #999999;
  }
}

:deep(.wd-search__input) {
  height: 64rpx !important;
  border-radius: 36rpx !important;
}
:deep(.wd-search__cover) {
  height: 64rpx !important;
  border-radius: 36rpx !important;
}

:deep(.wd-cell__title) {
  width: 400rpx !important;
}
</style>
