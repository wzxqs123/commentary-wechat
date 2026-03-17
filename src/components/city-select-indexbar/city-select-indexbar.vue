<template>
  <view class="wraper">
    <wd-index-bar sticky v-if="data.length && props.type === 0">
      <slot name="top"></slot>
      <view v-for="item in data" :key="item.key">
        <wd-index-anchor :index="item.key" custom-class="!pl-[32rpx]" />
        <wd-cell
          custom-class="!pl-[32rpx]"
          clickable
          v-for="city in item.list"
          :key="city.id"
          :title="city.cityName"
          @click="handleClick(city)"
        ></wd-cell>
      </view>
    </wd-index-bar>
    <wd-index-bar sticky v-if="country.length && props.type === 1">
      <slot name="top"></slot>
      <view v-for="item in country" :key="item.key">
        <wd-index-anchor :index="item.key" custom-class="!pl-[32rpx]" />
        <wd-cell
          custom-class="!pl-[32rpx]"
          clickable
          v-for="city in item.list"
          :key="city.id"
          :title="city.countryName"
          @click="handleCountryClick(city.id)"
        ></wd-cell>
      </view>
    </wd-index-bar>
  </view>
</template>

<script lang="ts" setup>
import { ref } from 'vue'
import { navigateTo } from '@/utils/navigateTo'
import { useSearchStore } from '@/store'
import { GetInCountryList, GetOuterCountryList } from '@/service/platform-city'
import { CountryRes, CountryList, OuterCountryListRes } from '@/service/platform-city/index.d'

const data = ref<CountryRes[]>([])
const country = ref<OuterCountryListRes[]>([])
const props = defineProps<{
  type: number
}>()

watch(
  () => props.type,
  (value) => {
    data.value = []
    country.value = []
    if (value === 0) {
      // 国内
      GetInCountryList({
        platformCode: 'LVJIGUIDE',
        countryId: '0',
      }).then((res) => {
        data.value = res.rows || []
      })
    } else {
      // 国外国家
      GetOuterCountryList().then((res) => {
        country.value = res.rows || []
      })
    }
  },
  {
    immediate: true,
  },
)

const handleClick = (city: CountryList) => {
  const item = {
    cityId: city.cityId,
    cityName: city.cityName,
    address: city.cityName,
    countryId: city.countryId,
  }
  useSearchStore().cityInfo = item
  useSearchStore().updateHistory(item)
  uni.navigateBack()
}

const handleCountryClick = (id: string) => {
  navigateTo(
    '/pages-sub/outer-city-select/index',
    {
      id,
    },
    'redirectTo',
  )
}
</script>
<script lang="ts">
export default {
  options: {
    styleIsolation: 'shared',
  },
}
</script>
<style lang="scss" scoped>
.wraper {
  height: calc(100vh - var(--window-top));
  height: calc(100vh - var(--window-top) - constant(safe-area-inset-bottom));
  height: calc(100vh - var(--window-top) - env(safe-area-inset-bottom));
  background-color: #ffffff;
}
:deep(.wd-index-bar__sidebar) {
  z-index: 200 !important;
}
</style>
