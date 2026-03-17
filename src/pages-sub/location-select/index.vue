<route lang="json5" type="page">
{
  style: { navigationBarTitleText: '目的地选择' },
}
</route>

<template>
  <wd-tabs v-model="tab">
    <block>
      <wd-tab title="国内(含港澳台)"></wd-tab>
    </block>
    <block>
      <wd-tab title="国际"></wd-tab>
    </block>
  </wd-tabs>
  <CitySelectIndexbar :type="tab">
    <template #top>
      <LocationCurrentCell v-show="tab === 0"></LocationCurrentCell>
      <HistoryCity></HistoryCity>
      <HotCity :type="tab"></HotCity>
    </template>
  </CitySelectIndexbar>
</template>

<script lang="ts" setup>
import { ref } from 'vue'
import LocationCurrentCell from '@/components/location-current-cell/location-current-cell.vue'
import HistoryCity from '@/components/history-city/history-city.vue'
import HotCity from '@/components/hot-city/hot-city.vue'
import CitySelectIndexbar from '@/components/city-select-indexbar/city-select-indexbar.vue'

const tab = ref<number>(0)
</script>

<style lang="scss" scoped>
//
</style>
