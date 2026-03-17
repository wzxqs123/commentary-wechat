<!-- 国外城市选择 -->
<route lang="json5" type="page">
{
  style: { navigationBarTitleText: '目的地选择' },
}
</route>

<template>
  <view class="wraper">
    <wd-index-bar sticky v-if="data.length">
      <view v-for="item in data" :key="item.key">
        <wd-index-anchor :index="item.key" />
        <wd-cell
          clickable
          v-for="city in item.list"
          :key="city.id"
          :title="city.cityName"
          @click="handleClick(city)"
        ></wd-cell>
      </view>
    </wd-index-bar>
  </view>
</template>

<script lang="ts" setup>
import { ref } from 'vue'
import { useSearchStore } from '@/store'
import { GetInCountryList } from '@/service/platform-city'
import { CountryRes, CountryList } from '@/service/platform-city/index.d'

const props = defineProps<{
  id: string
}>()
const data = ref<CountryRes[]>([])

onShow(() => {
  GetInCountryList({
    platformCode: 'LVJIGUIDE',
    countryId: props.id,
  }).then((res) => {
    data.value = res.rows || []
  })
})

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
}
:deep(.wd-index-bar__sidebar) {
  z-index: 200 !important;
}
</style>
